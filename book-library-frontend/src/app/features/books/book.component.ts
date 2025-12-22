import { Component, OnInit } from '@angular/core';
import { BookService } from './book.service';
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
import { BookDialogComponent } from './book-dialog.component';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';

@Component({
  selector: 'app-book',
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
  templateUrl: './book.component.html',
  styleUrls: ['./book.component.scss']
})
export class BookComponent implements OnInit {
  books: any[] = [];
  searchText = '';
  displayedColumns: string[] = ['cover', 'title', 'author', 'actions'];

  constructor(
    private bookService: BookService,
    private dialog: MatDialog,
    private snackBar: MatSnackBar
  ) { }

  ngOnInit() {
    this.loadBooks();
  }

  loadBooks() {
    this.bookService.getAll().subscribe({
      next: (data) => {
        // Temporary: Add mock data since backend only returns IDs
        this.books = data.map((book, index) => {
          // If backend returns full data, use it. Otherwise use mock data.
          if (book.title) {
            return book;
          }
          // Mock data for demonstration
          const mockBooks = [
            { id: 1, title: 'Existing Book', author: 'Unknown', isbn: '', coverUrl: 'https://via.placeholder.com/150x200?text=Book', description: 'Book from database' },
            { id: 2, title: 'Another Book', author: 'Unknown', isbn: '', coverUrl: 'https://via.placeholder.com/150x200?text=Book', description: 'Book from database' },
            { id: 3, title: 'Clean Code', author: 'Robert C. Martin', isbn: '978-0132350884', coverUrl: 'https://m.media-amazon.com/images/I/51E2055ZGUL._SY445_SX342_.jpg', description: 'A Handbook of Agile Software Craftsmanship' },
            { id: 4, title: 'Design Patterns', author: 'Gang of Four', isbn: '978-0201633610', coverUrl: 'https://m.media-amazon.com/images/I/51szD9HC9pL._SY445_SX342_.jpg', description: 'Elements of Reusable Object-Oriented Software' },
            { id: 5, title: 'The Pragmatic Programmer', author: 'Andrew Hunt, David Thomas', isbn: '978-0135957059', coverUrl: 'https://m.media-amazon.com/images/I/51cUVaBWZzL._SY445_SX342_.jpg', description: 'Your Journey to Mastery' },
            { id: 6, title: 'JavaScript: The Good Parts', author: 'Douglas Crockford', isbn: '978-0596517748', coverUrl: 'https://m.media-amazon.com/images/I/5131OWtQRaL._SY445_SX342_.jpg', description: 'Unearthing the Excellence in JavaScript' },
            { id: 7, title: 'You Don\'t Know JS', author: 'Kyle Simpson', isbn: '978-1491904244', coverUrl: 'https://m.media-amazon.com/images/I/41T5H8u7fUL._SY445_SX342_.jpg', description: 'Up & Going' }
          ];
          return mockBooks.find(m => m.id === book.id) || book;
        });
      },
      error: (error) => this.showError('Failed to load books')
    });
  }

  get filteredBooks() {
    if (!this.books) return [];
    return this.books.filter(b =>
      (b.title || '').toLowerCase().includes(this.searchText.toLowerCase()) ||
      (b.author || '').toLowerCase().includes(this.searchText.toLowerCase())
    );
  }

  openCreateDialog() {
    const dialogRef = this.dialog.open(BookDialogComponent, {
      width: '500px',
      data: null
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.createBook(result);
      }
    });
  }

  openEditDialog(book: any) {
    const dialogRef = this.dialog.open(BookDialogComponent, {
      width: '500px',
      data: { ...book }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.updateBook(book.id, result);
      }
    });
  }

  createBook(bookData: any) {
    this.bookService.create(bookData).subscribe({
      next: (newBook) => {
        this.books.push(newBook);
        this.showSuccess('Book created successfully');
      },
      error: (error) => this.showError('Failed to create book')
    });
  }

  updateBook(id: number, bookData: any) {
    this.bookService.update(id, bookData).subscribe({
      next: (updatedBook) => {
        const index = this.books.findIndex(b => b.id === id);
        if (index !== -1) {
          this.books[index] = updatedBook;
        }
        this.showSuccess('Book updated successfully');
      },
      error: (error) => this.showError('Failed to update book')
    });
  }

  deleteBook(book: any) {
    const dialogRef = this.dialog.open(ConfirmDialogComponent, {
      width: '400px',
      data: {
        title: 'Delete Book',
        message: `Are you sure you want to delete "${book.title}"?`
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.bookService.delete(book.id).subscribe({
          next: () => {
            this.books = this.books.filter(b => b.id !== book.id);
            this.showSuccess('Book deleted successfully');
          },
          error: (error) => this.showError('Failed to delete book')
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
