import { Injectable, signal } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  username = signal<string>('');

  // setUsername(name: string): void {
  //   this.username.set(name);
  // }
}
