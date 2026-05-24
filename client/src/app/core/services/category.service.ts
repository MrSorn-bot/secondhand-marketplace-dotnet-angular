import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from '../../shared/models/Category'; 
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private http = inject(HttpClient);
  private baseUrl = environment.baseUrl;

  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(this.baseUrl + 'categories');
  }

  getCategoryById(id: number): Observable<Category> {
    return this.http.get<Category>(`${this.baseUrl}categories/${id}`);
  }

  createCategory(categoryData: any): Observable<Category> {
    return this.http.post<Category>(this.baseUrl + 'categories', categoryData);
  }

  updateCategory(id: number, categoryData: any): Observable<Category> {
    return this.http.put<Category>(`${this.baseUrl}categories/${id}`, categoryData);
  }

  deleteCategory(id: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}categories/${id}`);
  }
}