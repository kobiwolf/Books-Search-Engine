import { Component, inject, OnInit } from '@angular/core';
import { UserService } from '../../core/services/user.service';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatListModule } from '@angular/material/list';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { FormControl, ReactiveFormsModule, Validators } from '@angular/forms';
import { BooksService } from '../../core/services/books.service';
import { BookDialogComponent } from '../../dialogs/book-dialog/book-dialog.component';
import { Book } from '../../core/models/book.models';
import { startWith } from 'rxjs';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';
import { MatIconModule } from '@angular/material/icon';
import { BookListComponent } from "../../components/book-list/book-list.component";

@Component({
  selector: 'app-search',
  imports: [
    CommonModule,
    MatInputModule,
    MatGridListModule,
    MatCardModule,
    MatGridListModule,
    MatFormFieldModule,
    MatListModule,
    MatButtonModule,
    MatDialogModule,
    ReactiveFormsModule,
    MatIconModule,
    BookListComponent
],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css',
})
export class SearchComponent implements OnInit {
  private userService = inject(UserService);
  private booksService = inject(BooksService);
  private dialog = inject(MatDialog);

  username = this.userService.username;
  searchControl = new FormControl('', {
    validators: [Validators.required, Validators.maxLength(20)],
    nonNullable: true,
  });

  // books = this.booksService.books;

  ngOnInit(): void {
    this.searchControl.valueChanges
      .pipe(startWith(this.searchControl.value))
      .subscribe((value) => this.booksService.inputValueSignal.set(value));
  }

  // openDialog(book: Book) {
  //   const bookId = book.id;
  //   this.dialog.open(BookDialogComponent, {
  //     data: {
  //       book: { ...book.volumeInfo, id: bookId },
  //     },
  //   });
  // }
}
