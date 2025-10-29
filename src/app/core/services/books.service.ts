import { HttpClient } from '@angular/common/http';
import { computed, inject, Injectable, signal } from '@angular/core';
import { environment } from '../../env';
import { BookApiRequest, BooksApiResponse } from '../models/book.models';
import {
  catchError,
  debounceTime,
  Observable,
  of,
  startWith,
  switchMap,
} from 'rxjs';
import { toSignal, toObservable } from '@angular/core/rxjs-interop';

@Injectable({
  providedIn: 'root',
})
export class BooksService {
  private http = inject(HttpClient);
  private BASE_URL = environment.googleBooksApi;
  private API_KEY = environment.googleBooksApiKey;

  inputValueSignal = signal<string>('');
  inputValue$ = toObservable(this.inputValueSignal).pipe(
    debounceTime(300),
    startWith(this.inputValueSignal())
  ); // pass to observable for debaunce

  // updates when ever a new input is typed:)
  private searchResults$: Observable<BooksApiResponse> = this.inputValue$.pipe(
    switchMap((query: string) => {
      const apiRequest: BookApiRequest = {
        searchInput: query,
        startIndex: 1,
      };

      return this.featchBooksFromApi(apiRequest).pipe(
        catchError(() => of({ totalItems: 0, kind: '' } as BooksApiResponse))
      );
    })
  );

  //signal for search result
  searchResultsSignal = toSignal(this.searchResults$);

  //takes only the items for the UI
  books = computed(() => {
    this.searchResultsSignal();
    return this.searchResultsSignal()?.items;
  });

  featchBooksFromApi(request: BookApiRequest): Observable<BooksApiResponse> {
    if (request.searchInput.length >= 1) {
      return this.http.get<BooksApiResponse>(
        `${this.BASE_URL}/volumes?q=${request.searchInput}&startIndex=${request.startIndex}&maxResults=20&key=${this.API_KEY}`
      );
    } else return of({ totalItems: 0, kind: '' } as BooksApiResponse);
  }
}
