import { Component, OnInit } from '@angular/core';
import { BookService } from '../../core/book.service';
import { Book } from '../../shared/book.model';

@Component({
  selector: 'app-book-list',
  templateUrl: './book-list.component.html',
  standalone: false
})
export class BookListComponent implements OnInit {
  books: Book[] = [];
  errorMessage = '';

  constructor(private bookService: BookService) { }

  ngOnInit(): void {
    this.loadBooks();
  }

  loadBooks(): void {
    this.bookService.getBooks().subscribe({
      next: books => {
        this.books = books;
      },
      error: err => {
        this.errorMessage = err.message;
      }
    });
  }

  deleteBook(id: number): void {
    this.bookService.deleteBook(id).subscribe({
      next: () => this.loadBooks(),
      error: err => this.errorMessage = err.message
    });
  }
}