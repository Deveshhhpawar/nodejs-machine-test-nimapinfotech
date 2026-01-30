import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';
import {  ChangeDetectorRef } from '@angular/core';

// Angular Material
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-product',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatTableModule
  ],
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.css']
})
export class ProductComponent implements OnInit {

  productName = '';
  categoryId!: number;

  categories: any[] = [];
  products: any[] = [];

  page = 1;
  limit = 10;

constructor(
  private api: ApiService,
  private cdr: ChangeDetectorRef
) {}

  ngOnInit(): void {
    this.loadCategories();
    this.loadProducts();
  }

loadCategories() {
  this.api.getCategories().subscribe((res: any) => {
    this.categories = res;

    this.cdr.detectChanges();
  });
}


  loadProducts() {
    this.api.getProducts(this.page, this.limit)
      .subscribe((res: any) => {
        this.products = res;
      });
  }

addProduct(form: any) {
  if (form.invalid) return;

  this.api.addProduct({
    product_name: this.productName,
    category_id: this.categoryId
  }).subscribe(() => {
    form.resetForm();   // ✅ SAFE reset
    this.loadProducts();
  });
}

  next() {
    this.page++;
    this.loadProducts();
  }

  prev() {
    if (this.page > 1) {
      this.page--;
      this.loadProducts();
    }
  }
}
