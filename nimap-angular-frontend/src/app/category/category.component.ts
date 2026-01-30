import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../services/api.service';

// Angular Material imports
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-category',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule
  ],
  templateUrl: './category.component.html',
  styleUrls: ['./category.component.css']
})
export class CategoryComponent {

  categoryName = '';
  categories: any[] = [];

  constructor(private api: ApiService) {
    this.loadCategories();
  }

  loadCategories() {
    this.api.getCategories().subscribe((res: any) => {
      this.categories = res;
    });
  }

  addCategory() {
    if (!this.categoryName.trim()) return;

    this.api.addCategory({ category_name: this.categoryName })
      .subscribe(() => {
        this.categoryName = '';
        this.loadCategories();
      });
  }

  deleteCategory(id: number) {
    this.api.deleteCategory(id).subscribe(() => {
      this.loadCategories();
    });
  }
}
