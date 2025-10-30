import {
  Component,
  computed,
  effect,
  inject,
  signal,
  ViewChild,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Book } from '../../core/models/book.models';
import { BooksService } from '../../core/services/books.service';
import { BookDialogComponent } from '../../dialogs/book-dialog/book-dialog.component';
import { MatCardModule } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { MatPaginator } from '@angular/material/paginator';
import { PaginatorComponent } from '../paginator/paginator.component';
import { BookCardComponent } from '../book-card/book-card.component';

@Component({
  selector: 'app-book-list',
  imports: [MatCardModule, PaginatorComponent, BookCardComponent],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.css',
})
export class BookListComponent {
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  public booksService = inject(BooksService);
  books = this.booksService.books;
  isPaginatorHidden = signal(true);
  readonly totalBooks = computed(
    () => this.booksService.searchResultsSignal()?.totalItems ?? 0
  );
  constructor() {
    effect(() => {
      this.isPaginatorHidden.set(this.totalBooks() > 0);
    });
  }
}
