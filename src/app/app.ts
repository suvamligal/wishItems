import { Component, signal } from '@angular/core';
import { WishItems } from '../shared/models/wishItems';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  standalone: false,
  styleUrl: './app.css'
})
export class App {
  items : WishItems[] = [
    new WishItems('Teach Angular'),
    new WishItems('Get Coffee', true),
    new WishItems('Make Bread', true),
    new WishItems('Get Toast', true)
  ]
  protected readonly title = signal('wish-list');
}
