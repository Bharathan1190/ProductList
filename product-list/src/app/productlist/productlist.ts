import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-productlist',
  imports: [FormsModule, CommonModule],
  templateUrl: './productlist.html',
  styleUrl: './productlist.scss',
})
export class Productlist {

   selectedCategory: string = 'All';

  products = [
    { id: 1, name: 'Laptop', price: 60000, category: 'Electronics' },
    { id: 2, name: 'Mobile Phone', price: 30000, category: 'Electronics' },
    { id: 3, name: 'T-Shirt', price: 1200, category: 'Clothing' },
    { id: 4, name: 'Shoes', price: 2500, category: 'Clothing' },
    { id: 5, name: 'bike', price: 2500, category: 'bike' }
  ];

  get filteredProducts() {
    if (this.selectedCategory === 'All') {
      return this.products;
    }
    return this.products.filter(
      product => product.category === this.selectedCategory
    );
  }

  trackByProductId(index: number, product: any) {
    return product.id;
  }
}

