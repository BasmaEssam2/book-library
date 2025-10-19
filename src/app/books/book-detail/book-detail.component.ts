import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { BookService } from '../../core/book.service';
import { Book } from '../../shared/book.model';

@Component({
  selector: 'app-book-detail',
  templateUrl: './book-detail.component.html',
  standalone: false
})
export class BookDetailComponent implements OnInit {
  book: Book | undefined;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private bookService: BookService
  ) { }

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get('id'));
    if (id) {
      this.bookService.getBookById(id).subscribe({
        next: book => (this.book = book),
        error: err => this.errorMessage = err.message
      });
    }
  }

  goBack(): void {
    this.router.navigate(['../'], { relativeTo: this.route });
  }
}