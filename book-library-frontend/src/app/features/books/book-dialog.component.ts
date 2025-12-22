import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-book-dialog',
    standalone: true,
    imports: [
        CommonModule,
        ReactiveFormsModule,
        MatDialogModule,
        MatFormFieldModule,
        MatInputModule,
        MatButtonModule
    ],
    template: `
    <h2 mat-dialog-title>{{ data ? 'Edit Book' : 'Add Book' }}</h2>
    <mat-dialog-content>
      <form [formGroup]="bookForm">
        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 16px;">
          <mat-label>Title</mat-label>
          <input matInput formControlName="title" placeholder="Enter book title">
          <mat-error *ngIf="bookForm.get('title')?.hasError('required')">
            Title is required
          </mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 16px;">
          <mat-label>Author</mat-label>
          <input matInput formControlName="author" placeholder="Enter author name">
          <mat-error *ngIf="bookForm.get('author')?.hasError('required')">
            Author is required
          </mat-error>
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 16px;">
          <mat-label>ISBN</mat-label>
          <input matInput formControlName="isbn" placeholder="Enter ISBN">
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 16px;">
          <mat-label>Cover URL</mat-label>
          <input matInput formControlName="coverUrl" placeholder="Enter cover image URL">
        </mat-form-field>

        <mat-form-field appearance="outline" style="width: 100%; margin-bottom: 16px;">
          <mat-label>Description</mat-label>
          <textarea matInput formControlName="description" rows="4" placeholder="Enter book description"></textarea>
        </mat-form-field>
      </form>
    </mat-dialog-content>
    <mat-dialog-actions align="end">
      <button mat-button (click)="onCancel()">Cancel</button>
      <button mat-raised-button color="primary" (click)="onSave()" [disabled]="!bookForm.valid">Save</button>
    </mat-dialog-actions>
  `,
    styles: [`
    mat-dialog-content {
      min-width: 400px;
      padding: 20px 0;
    }
  `]
})
export class BookDialogComponent implements OnInit {
    bookForm: FormGroup;

    constructor(
        private fb: FormBuilder,
        public dialogRef: MatDialogRef<BookDialogComponent>,
        @Inject(MAT_DIALOG_DATA) public data: any
    ) {
        this.bookForm = this.fb.group({
            title: ['', Validators.required],
            author: ['', Validators.required],
            isbn: [''],
            coverUrl: [''],
            description: ['']
        });
    }

    ngOnInit(): void {
        if (this.data) {
            this.bookForm.patchValue(this.data);
        }
    }

    onSave(): void {
        if (this.bookForm.valid) {
            this.dialogRef.close(this.bookForm.value);
        }
    }

    onCancel(): void {
        this.dialogRef.close();
    }
}
