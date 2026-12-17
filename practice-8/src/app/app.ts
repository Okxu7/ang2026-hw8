import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ProductFormComponent } from "./product-form/product-form.component";

@Component({
  selector: 'app-root',
  imports: [ProductFormComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Product Form');
}
