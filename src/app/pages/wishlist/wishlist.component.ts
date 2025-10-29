import {
  Component,
  computed,
  effect,
  inject,
  OnInit,
  signal,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { NgOptimizedImage } from '@angular/common';
import { Book, BookVolumeInfo } from '../../core/models/book.models';
import { WishlistService } from '../../core/services/wishlist.service';

@Component({
  selector: 'app-wishlist',
  imports: [CommonModule, MatButtonModule, MatCardModule, MatPaginatorModule],
  templateUrl: './wishlist.component.html',
  styleUrl: './wishlist.component.css',
})
export class WishlistComponent{
  private wishlistService = inject(WishlistService);

  wishlist = this.wishlistService.wishlist;
  defaultThumbnail = 'default-book.png';

  removeBook(book: BookVolumeInfo) {
    this.wishlistService.remove(book);
  }
}
