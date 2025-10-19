import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../../core/book.service';
import { Book } from '../../shared/book.model';

@Component({
  selector: 'app-book-form',
  templateUrl: './book-form.component.html',
  standalone: false
})
export class BookFormComponent implements OnInit {
  book: Book = { id: 0, title: '', author: '' };
  isEditMode = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookService: BookService
  ) { }

  ngOnInit(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      // editing existing
      this.isEditMode = true;
      const id = Number(idParam);
      this.bookService.getBookById(id).subscribe({
        next: b => {
          if (b) {
            this.book = { ...b };
          } else {
            this.errorMessage = 'Book not found';
          }
        },
        error: err => this.errorMessage = err.message
      });
    }
  }

  save(): void {
    if (this.isEditMode) {
      this.bookService.updateBook(this.book).subscribe({
        next: () => this.router.navigate(['../'], { relativeTo: this.route }),
        error: err => this.errorMessage = err.message
      });
    } else {
      this.bookService.createBook(this.book).subscribe({
        next: () => this.router.navigate(['../'], { relativeTo: this.route }),
        error: err => this.errorMessage = err.message
      });
    }
  }

  cancel(): void {
    this.router.navigate(['../'], { relativeTo: this.route });
  }
}