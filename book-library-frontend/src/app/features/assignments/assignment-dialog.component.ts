import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { MatSliderModule } from '@angular/material/slider';
import { MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-assignment-dialog',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatDatepickerModule,
        MatNativeDateModule,
        MatSliderModule,
        MatSelectModule
    ],
    template: `
    <h2 mat-dialog-title>{{ data ? 'Edit Assignment' : 'Add Assignment' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="assignmentForm">
        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 16px;">
          <mat-label>Title</mat-label>
          <input matInput formControlName="title" placeholder="Enter assignment title">
          <mat-error *ngIf="assignmentForm.get('title')?.hasError('required')">
            Title is required
          </mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 16px;">
          <mat-label>Description</mat-label>
          <textarea matInput formControlName="description" rows="3" placeholder="Enter description"></textarea>
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 16px;">
          <mat-label>Student Name</mat-label>
          <input matInput formControlName="studentName" placeholder="Enter student name">
          <mat-error *ngIf="assignmentForm.get('studentName')?.hasError('required')">
            Student name is required
          </mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 16px;">
          <mat-label>Due Date</mat-label>
          <input matInput [matDatepicker]="picker" formControlName="dueDate">
          <mat-datepicker-toggle matSuffix [for]="picker"></mat-datepicker-toggle>
          <mat-datepicker #picker></mat-datepicker>
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 16px;">
          <mat-label>Status</mat-label>
          <mat-select formControlName="status">
            <mat-option value="pending">Pending</mat-option>
            <mat-option value="in-progress">In Progress</mat-option>
            <mat-option value="completed">Completed</mat-option>
            <mat-option value="overdue">Overdue</mat-option>
          </mat-select>
        </mat-form-field>

        <div style="margin-bottom: 16px;">
          <label style="display: block; margin-bottom: 8px; font-size: 14px; color: rgba(0,0,0,0.6);">
            Progress: {{ assignmentForm.get('progress')?.value || 0 }}%
          </label>
          <mat-slider min="0" max="100" step="5" style="width: 100%;">
            <input matSliderThumb formControlName="progress">
          </mat-slider>
        </div>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancel</button>
      <button mat-raised-button color="primary" (click)="onSave()" [disabled]="!assignmentForm.valid">Save</button>
    </mat-dialog-actions>
  `,
    styles: [`
    mat-dialog-content {
      min-width: 400px;
      padding: 20px 0;
    }
  `]
})
export class AssignmentDialogComponent implements OnInit {
    assignmentForm: FormGroup;

    constructor(
        private fb: FormBuilder,
        public dialogRef: MatDialogRef<AssignmentDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any
    ) {
        this.assignmentForm = this.fb.group({
            title: ['', Validators.required],
            description: [''],
            studentName: ['', Validators.required],
            dueDate: [''],
            status: ['pending'],
            progress: [0]
        });
    }

    ngOnInit(): void {
        if (this.data) {
            this.assignmentForm.patchValue(this.data);
        }
    }

    onSave(): void {
        if (this.assignmentForm.valid) {
            this.dialogRef.close(this.assignmentForm.value);
        }
    }

    onCancel(): void {
        this.dialogRef.close();
    }
}
