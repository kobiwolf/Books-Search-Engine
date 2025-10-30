import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSnackBar } from '@angular/material/snack-bar';
import { BookVolumeInfo } from '../../core/models/book.models';
import { WishlistService } from '../../core/services/wishlist.service';
import { BOOK_REMOVED } from './wishlist-result.enum';

@Component({
  selector: 'app-wishlist',
  imports: [CommonModule, MatButtonModule, MatCardModule, MatPaginatorModule],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css',
})
export class WishlistComponent {
  private wishlistService = inject(WishlistService);
  private readonly _snackBar = inject(MatSnackBar);

  wishlist = this.wishlistService.wishlist;
  defaultThumbnail = 'default-book.png';

  openSnackBar(message: string) {
    this._snackBar.open(message, '', { duration: 3000 });
  }

  removeBook(book: BookVolumeInfo) {
    this.wishlistService.removeBookFromWishlist(book);
    this.openSnackBar(BOOK_REMOVED);
  }
}
