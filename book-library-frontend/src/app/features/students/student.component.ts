import { Component, OnInit } from '@angular/core';
import { StudentService } from './student.service';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormsModule } from '@angular/forms';
import { StudentDialogComponent } from './student-dialog.component';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-student',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatTableModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTooltipModule,
    FormsModule
  ],
  templateUrl: './student.component.html',
  styleUrls: ['./student.component.scss']
})
export class StudentComponent implements OnInit {
  students: any[] = [];
  searchText = '';
  displayedColumns: string[] = ['avatar', 'name', 'email', 'actions'];

  constructor(
    private studentService: StudentService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit() {
    this.loadStudents();
  }

  loadStudents() {
    this.studentService.getAll().subscribe({
      next: (data) => this.students = data,
      error: (error) => this.showError('Failed to load students')
    });
  }

  get filteredStudents() {
    if (!this.students) return [];
    return this.students.filter(s =>
      (s.name || '').toLowerCase().includes(this.searchText.toLowerCase()) ||
      (s.email || '').toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  openCreateDialog() {
    const dialogRef = this.dialog.open(StudentDialogComponent, {
      width: '500px',
      data: null
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.createStudent(result);
      }
    });
  }

  openEditDialog(student: any) {
    const dialogRef = this.dialog.open(StudentDialogComponent, {
      width: '500px',
      data: { ...student }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.updateStudent(student.id, result);
      }
    });
  }

  createStudent(studentData: any) {
    this.studentService.create(studentData).subscribe({
      next: (newStudent) => {
        this.students.push(newStudent);
        this.showSuccess('Student created successfully');
      },
      error: (error) => this.showError('Failed to create student')
    });
  }

  updateStudent(id: number, studentData: any) {
    this.studentService.update(id, studentData).subscribe({
      next: (updatedStudent) => {
        const index = this.students.findIndex(s => s.id === id);
        if (index !== -1) {
          this.students[index] = updatedStudent;
        }
        this.showSuccess('Student updated successfully');
      },
      error: (error) => this.showError('Failed to update student')
    });
  }

  deleteStudent(student: any) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Delete Student',
        message: `Are you sure you want to delete "${student.name}"?`
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.studentService.delete(student.id).subscribe({
          next: () => {
            this.students = this.students.filter(s => s.id !== student.id);
            this.showSuccess('Student deleted successfully');
          },
          error: (error) => this.showError('Failed to delete student')
        });
      }
    });
  }

  private showSuccess(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: ['success-snackbar']
    });
  }

  private showError(message: string) {
    this.snackBar.open(message, 'Close', {
      duration: 3000,
      horizontalPosition: 'end',
      verticalPosition: 'top',
      panelClass: ['error-snackbar']
    });
  }
}
