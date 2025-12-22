import { Component, OnInit } from '@angular/core';
import { NotificationService } from './notification.service';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatTableModule } from '@angular/material/table';
import { MatBadgeModule } from '@angular/material/badge';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatTooltipModule } from '@angular/material/tooltip';
import { FormsModule } from '@angular/forms';
import { NotificationDialogComponent } from './notification-dialog.component';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-notification',
  standalone: true,
  imports: [
    CommonModule,
    MatCardModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatTableModule,
    MatBadgeModule,
    MatDialogModule,
    MatSnackBarModule,
    MatTooltipModule,
    FormsModule
  ],
  templateUrl: './notification.component.html',
  styleUrls: ['./notification.component.scss']
})
export class NotificationComponent implements OnInit {
  notifications: any[] = [];
  searchText = '';
  displayedColumns: string[] = ['status', 'message', 'date', 'actions'];

  constructor(
    private notificationService: NotificationService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit() {
    this.loadNotifications();
  }

  loadNotifications() {
    this.notificationService.getAll().subscribe({
      next: (data) => this.notifications = data,
      error: (error) => this.showError('Failed to load notifications')
    });
  }

  get filteredNotifications() {
    if (!this.notifications) return [];
    return this.notifications.filter(n =>
      (n.message || '').toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  openCreateDialog() {
    const dialogRef = this.dialog.open(NotificationDialogComponent, {
      width: '500px',
      data: null
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.createNotification(result);
      }
    });
  }

  openEditDialog(notification: any) {
    const dialogRef = this.dialog.open(NotificationDialogComponent, {
      width: '500px',
      data: { ...notification }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.updateNotification(notification.id, result);
      }
    });
  }

  createNotification(notificationData: any) {
    this.notificationService.create(notificationData).subscribe({
      next: (newNotification) => {
        this.notifications.push(newNotification);
        this.showSuccess('Notification created successfully');
      },
      error: (error) => this.showError('Failed to create notification')
    });
  }

  updateNotification(id: number, notificationData: any) {
    this.notificationService.update(id, notificationData).subscribe({
      next: (updatedNotification) => {
        const index = this.notifications.findIndex(n => n.id === id);
        if (index !== -1) {
          this.notifications[index] = updatedNotification;
        }
        this.showSuccess('Notification updated successfully');
      },
      error: (error) => this.showError('Failed to update notification')
    });
  }

  deleteNotification(notification: any) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Delete Notification',
        message: `Are you sure you want to delete this notification?`
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.notificationService.delete(notification.id).subscribe({
          next: () => {
            this.notifications = this.notifications.filter(n => n.id !== notification.id);
            this.showSuccess('Notification deleted successfully');
          },
          error: (error) => this.showError('Failed to delete notification')
        });
      }
    });
  }

  toggleReadStatus(notification: any) {
    const updatedData = { ...notification, read: !notification.read };
    this.notificationService.update(notification.id, updatedData).subscribe({
      next: (updatedNotification) => {
        const index = this.notifications.findIndex(n => n.id === notification.id);
        if (index !== -1) {
          this.notifications[index] = updatedNotification;
        }
        this.showSuccess(updatedNotification.read ? 'Marked as read' : 'Marked as unread');
      },
      error: (error) => this.showError('Failed to update notification status')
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
