import { Injectable, signal } from '@angular/core';
import { BookVolumeInfo } from '../models/book.models';
import { WishlistActionResult } from '../../pages/wishlist/wishlist-result.enum';

@Injectable({ providedIn: 'root' })
export class WishlistService {
  wishlist = signal<BookVolumeInfo[]>([]);

  add(book: BookVolumeInfo) {
    if (this.isBookExist(book.id)) {
      return WishlistActionResult.Exist;
    } else {
      this.wishlist.update((curr) => [...curr, book]);
      console.log("wishlist: ",this.wishlist());
      
      return WishlistActionResult.Added;
    }
  }

  isBookExist(bookId: string): boolean {
    console.log("id: ", bookId);
    
    return this.wishlist().some((b) => b.id === bookId);
  }

  remove(book: BookVolumeInfo) {
    this.wishlist.update((wishlist) => wishlist.filter((b) => b.id != book.id));
  }
}
