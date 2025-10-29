import { Component, inject, input } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { Book } from '../../core/models/book.models';
import { BooksService } from '../../core/services/books.service';
import { BookDialogComponent } from '../../dialogs/book-dialog/book-dialog.component';
import { MatCardModule } from '@angular/material/card';
import { MatIcon } from '@angular/material/icon';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-book-list',
  imports: [MatCardModule, MatIcon, DatePipe],
  templateUrl: './book-list.component.html',
  styleUrl: './book-list.component.css',
})
export class BookListComponent {
  private booksService = inject(BooksService);
  private dialog = inject(MatDialog);
  books = this.booksService.books;

  openDialog(book: Book) {
    const bookId = book.id;
    this.dialog.open(BookDialogComponent, {
      data: {
        book: { ...book.volumeInfo, id: bookId },
      },
    });
  }
}
