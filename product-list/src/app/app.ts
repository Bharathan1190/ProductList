import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Productlist } from './productlist/productlist';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Productlist],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  protected readonly title = signal('product-list');
}
