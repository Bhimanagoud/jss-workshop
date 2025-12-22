import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { HelpComponent } from './features/help/help.component';
import { FeedbackComponent } from './features/feedback/feedback.component';
import { StudentComponent } from './features/students/student.component';
import { BookComponent } from './features/books/book.component';
import { AssignmentComponent } from './features/assignments/assignment.component';
import { NotificationComponent } from './features/notifications/notification.component';
import { EventsComponent } from './features/events/events.component';

export const routes: Routes = [
  { path: 'dashboard', component: DashboardComponent },
  { path: 'student', component: StudentComponent },
  { path: 'book', component: BookComponent },
  { path: 'assignment', component: AssignmentComponent },
  { path: 'notification', component: NotificationComponent },
  { path: 'help', component: HelpComponent },
  { path: 'feedback', component: FeedbackComponent },
  { path: 'events', component: EventsComponent },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
];
