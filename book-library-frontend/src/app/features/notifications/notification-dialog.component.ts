import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-notification-dialog',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule,
        MatSelectModule,
        MatCheckboxModule
    ],
    template: `
    <h2 mat-dialog-title>{{ data ? 'Edit Notification' : 'Add Notification' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="notificationForm">
        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 16px;">
          <mat-label>Message</mat-label>
          <textarea matInput formControlName="message" rows="4" placeholder="Enter notification message"></textarea>
          <mat-error *ngIf="notificationForm.get('message')?.hasError('required')">
            Message is required
          </mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 16px;">
          <mat-label>Type</mat-label>
          <mat-select formControlName="type">
            <mat-option value="info">Info</mat-option>
            <mat-option value="warning">Warning</mat-option>
            <mat-option value="success">Success</mat-option>
            <mat-option value="error">Error</mat-option>
          </mat-select>
        </mat-form-field>

        <div style="margin-bottom: 16px;">
          <mat-checkbox formControlName="read">Mark as read</mat-checkbox>
        </div>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancel</button>
      <button mat-raised-button color="primary" (click)="onSave()" [disabled]="!notificationForm.valid">Save</button>
    </mat-dialog-actions>
  `,
    styles: [`
    mat-dialog-content {
      min-width: 400px;
      padding: 20px 0;
    }
  `]
})
export class NotificationDialogComponent implements OnInit {
    notificationForm: FormGroup;

    constructor(
        private fb: FormBuilder,
        public dialogRef: MatDialogRef<NotificationDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any
    ) {
        this.notificationForm = this.fb.group({
            message: ['', Validators.required],
            type: ['info'],
            read: [false]
        });
    }

    ngOnInit(): void {
        if (this.data) {
            this.notificationForm.patchValue(this.data);
        }
    }

    onSave(): void {
        if (this.notificationForm.valid) {
            const formValue = this.notificationForm.value;
            // Add date if creating new notification
            if (!this.data) {
                formValue.date = new Date().toISOString();
            }
            this.dialogRef.close(formValue);
        }
    }

    onCancel(): void {
        this.dialogRef.close();
    }
}
