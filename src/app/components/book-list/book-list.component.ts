import {
  AfterViewInit,
  Component,
  computed,
  inject,
  ViewChild,
} from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Book } from '../../core/models/book.models';
import { BooksService } from '../../core/services/books.service';
import { BookDialogComponent } from '../../dialogs/book-dialog/book-dialog.component';
import { MatCardModule } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import {
  MatPaginator,
  MatPaginatorModule,
  PageEvent,
} from '@angular/material/paginator';

@Component({
  selector: 'app-book-list',
  imports: [MatCardModule, MatIcon, MatPaginatorModule],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.css',
})
export class BookListComponent{
  @ViewChild(MatPaginator) paginator!: MatPaginator;
  public booksService = inject(BooksService);
  private dialog = inject(MatDialog);

  books = this.booksService.books;
  totalBooks = computed(
    () => this.booksService.searchResultsSignal()?.totalItems ?? 0
  );
  pageSizeOptions = [5, 10, 20];

  onChangePage(event: PageEvent) {
    this.booksService.pageSize.set(event.pageSize);
    this.booksService.pageIndex.set(event.pageIndex + 1);
  }

  openDialog(book: Book) {
    const bookId = book.id;
    this.dialog.open(BookDialogComponent, {
      data: {
        book: { ...book.volumeInfo, id: bookId },
      },
    });
  }
}
