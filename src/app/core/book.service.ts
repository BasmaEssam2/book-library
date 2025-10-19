import { Injectable } from '@angular/core';
import { Observable, of, throwError } from 'rxjs';
import { Book } from '../shared/book.model';
import { delay, catchError, map } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class BookService {
  private books: Book[] = [
    { id: 1, title: ' Harry Potter', author: 'J.K. Rowling', year: 1997, coverUrl: 'assets/images/Harry-Potter.jpg' },
    { id: 2, title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', year: 1954, coverUrl: 'assets/images/Lord-of-Rings.jpg' }
  ];

  getBooks(): Observable<Book[]> {
    return of(this.books).pipe(
      delay(500), 
      catchError(err => {
        console.error('Error in getBooks', err);
        return throwError(() => new Error('Failed to fetch books'));
      })
    );
  }

  getBookById(id: number): Observable<Book | undefined> {
    return of(this.books.find(b => b.id === id)).pipe(delay(300));
  }

  createBook(book: Book): Observable<Book> {
    const newId = Math.max(...this.books.map(b => b.id)) + 1;
    const newBook = { ...book, id: newId };
    this.books.push(newBook);
    return of(newBook).pipe(delay(300));
  }

  updateBook(book: Book): Observable<Book> {
    const idx = this.books.findIndex(b => b.id === book.id);
    if (idx >= 0) {
      this.books[idx] = book;
      return of(book).pipe(delay(300));
    } else {
      return throwError(() => new Error('Book not found'));
    }
  }

  deleteBook(id: number): Observable<void> {
    this.books = this.books.filter(b => b.id !== id);
    return of(undefined).pipe(delay(300));
  }
}