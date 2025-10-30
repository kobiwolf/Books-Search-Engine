import {
  ChangeDetectionStrategy,
  Component,
  inject,
  OnInit,
} from '@angular/core';
import {
  MAT_DIALOG_DATA,
  MatDialogContent,
  MatDialogRef,
} from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { BookVolumeInfo } from '../../core/models/book.models';
import { WishlistService } from '../../core/services/wishlist.service';
import {
  BOOK_ADDED,
  BOOK_EXIST,
  WishlistActionResult,
} from '../../pages/wishlist/wishlist-result.enum';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatIcon } from '@angular/material/icon';

@Component({
  selector: 'app-book-dialog',
  imports: [MatDialogContent, MatCardModule, MatButtonModule,MatIcon],
  templateUrl: './book-dialog.component.html',
  styleUrl: './book-dialog.component.css',

  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BookDialogComponent implements OnInit {
  private readonly wishlistService = inject(WishlistService);
  private readonly _snackBar = inject(MatSnackBar);
  private readonly dialogRef = inject(MatDialogRef<BookDialogComponent>);

  data: { book: BookVolumeInfo } = inject(MAT_DIALOG_DATA);

  bookData!: BookVolumeInfo;
  ngOnInit() {
    this.bookData = this.data.book;
  }

  openSnackBar(message: string) {
    this._snackBar.open(message, '', { duration: 3000 });
  }

  addBookToWishlist() {
    const actionResult = this.wishlistService.addBookToWishlist(this.data.book);

    const message =
      actionResult === WishlistActionResult.Added ? BOOK_ADDED : BOOK_EXIST;

    this.openSnackBar(message);
  }

  close() {
    this.dialogRef.close();
  }
}
