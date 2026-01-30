import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class ApiService {

  baseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  // CATEGORY APIs
  getCategories() {
    return this.http.get(`${this.baseUrl}/categories`);
  }

addCategory(data: any) {
  return this.http.post(
    `${this.baseUrl}/categories`,
    data,
    { responseType: 'json' }
  );
}


  deleteCategory(id: number) {
    return this.http.delete(`${this.baseUrl}/categories/${id}`);
  }

  // PRODUCT APIs
  getProducts(page: number, limit: number) {
    return this.http.get(
      `${this.baseUrl}/products?page=${page}&limit=${limit}`
    );
  }

  addProduct(data: any) {
    return this.http.post(`${this.baseUrl}/products`, data);
  }
}
