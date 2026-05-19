import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Category } from '../../shared/models/Category'; // ปรับ path ให้ตรงกับโปรเจกต์ของคุณ
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CategoryService {
  private http = inject(HttpClient);
  private baseUrl = environment.baseUrl;

  // 1. ดึงหมวดหมู่ทั้งหมด
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(this.baseUrl + 'categories');
  }

  // 2. ดึงหมวดหมู่ตาม ID
  getCategoryById(id: number): Observable<Category> {
    return this.http.get<Category>(`${this.baseUrl}categories/${id}`);
  }

  // 3. เพิ่มหมวดหมู่ใหม่ (ยิงข้ามได้ถ้าเป็นสิทธิ์ Admin)
  createCategory(categoryData: any): Observable<Category> {
    return this.http.post<Category>(this.baseUrl + 'categories', categoryData);
  }

  // 4. แก้ไขหมวดหมู่
  updateCategory(id: number, categoryData: any): Observable<Category> {
    return this.http.put<Category>(`${this.baseUrl}categories/${id}`, categoryData);
  }

  // 5. ลบหมวดหมู่
  deleteCategory(id: number): Observable<any> {
    return this.http.delete<any>(`${this.baseUrl}categories/${id}`);
  }
}