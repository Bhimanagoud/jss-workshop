import { Component, OnInit } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { DashboardService, DashboardStats } from './dashboard.service';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatIconModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  stats = [
    { label: 'Students', icon: 'school', value: 0 },
    { label: 'Books', icon: 'menu_book', value: 0 },
    { label: 'Assignments', icon: 'assignment', value: 0 },
    { label: 'Notifications', icon: 'notifications', value: 0 }
  ];

  recentActivity = [
    { type: 'student', text: 'New student registered: Alice' },
    { type: 'book', text: 'Book issued: "Angular for Beginners"' },
    { type: 'assignment', text: 'Assignment submitted by Bob' },
    { type: 'notification', text: 'Library will be closed on Friday' }
  ];

  constructor(private dashboardService: DashboardService) { }

  ngOnInit(): void {
    this.dashboardService.getStats().subscribe({
      next: (data: DashboardStats) => {
        this.stats = [
          { label: 'Students', icon: 'school', value: data.studentCount },
          { label: 'Books', icon: 'menu_book', value: data.bookCount },
          { label: 'Assignments', icon: 'assignment', value: data.assignmentCount },
          { label: 'Notifications', icon: 'notifications', value: data.notificationCount }
        ];
      },
      error: (error) => {
        console.error('Error fetching dashboard stats', error);
      }
    });
  }
}
// Trigger rebuild
