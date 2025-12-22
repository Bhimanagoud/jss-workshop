import { Component, OnInit } from '@angular/core';
import { AssignmentService } from './assignment.service';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { MatChipsModule } from '@angular/material/chips';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormsModule } from '@angular/forms';
import { AssignmentDialogComponent } from './assignment-dialog.component';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-assignment',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatTableModule,
    MatProgressBarModule,
    MatChipsModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTooltipModule,
    FormsModule
  ],
  templateUrl: './assignment.component.html',
  styleUrls: ['./assignment.component.scss']
})
export class AssignmentComponent implements OnInit {
  assignments: any[] = [];
  searchText = '';
  displayedColumns: string[] = ['title', 'studentName', 'dueDate', 'status', 'progress', 'actions'];

  constructor(
    private assignmentService: AssignmentService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit() {
    this.loadAssignments();
  }

  loadAssignments() {
    this.assignmentService.getAll().subscribe({
      next: (data) => this.assignments = data,
      error: (error) => this.showError('Failed to load assignments')
    });
  }

  get filteredAssignments() {
    if (!this.assignments) return [];
    return this.assignments.filter(a =>
      (a.title || '').toLowerCase().includes(this.searchText.toLowerCase()) ||
      (a.studentName || '').toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  getStatusColor(status: string): string {
    const colors: any = {
      'pending': 'accent',
      'in-progress': 'primary',
      'completed': 'success',
      'overdue': 'warn'
    };
    return colors[status] || 'accent';
  }

  openCreateDialog() {
    const dialogRef = this.dialog.open(AssignmentDialogComponent, {
      width: '500px',
      data: null
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.createAssignment(result);
      }
    });
  }

  openEditDialog(assignment: any) {
    const dialogRef = this.dialog.open(AssignmentDialogComponent, {
      width: '500px',
      data: { ...assignment }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.updateAssignment(assignment.id, result);
      }
    });
  }

  createAssignment(assignmentData: any) {
    this.assignmentService.create(assignmentData).subscribe({
      next: (newAssignment) => {
        this.assignments.push(newAssignment);
        this.showSuccess('Assignment created successfully');
      },
      error: (error) => this.showError('Failed to create assignment')
    });
  }

  updateAssignment(id: number, assignmentData: any) {
    this.assignmentService.update(id, assignmentData).subscribe({
      next: (updatedAssignment) => {
        const index = this.assignments.findIndex(a => a.id === id);
        if (index !== -1) {
          this.assignments[index] = updatedAssignment;
        }
        this.showSuccess('Assignment updated successfully');
      },
      error: (error) => this.showError('Failed to update assignment')
    });
  }

  deleteAssignment(assignment: any) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Delete Assignment',
        message: `Are you sure you want to delete "${assignment.title}"?`
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.assignmentService.delete(assignment.id).subscribe({
          next: () => {
            this.assignments = this.assignments.filter(a => a.id !== assignment.id);
            this.showSuccess('Assignment deleted successfully');
          },
          error: (error) => this.showError('Failed to delete assignment')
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
