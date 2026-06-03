import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../environments/environment';
import { Review } from '../../shared/models/Review';

@Injectable({
  providedIn: 'root'
})
export class ReviewService {
  private baseUrl = environment.baseUrl + 'reviews/';

  constructor(private http: HttpClient) { }

  // ==========================================
  // 1. [READ] ดึงรีวิวทั้งหมดของร้านค้า
  // ==========================================
  getReviewsForShop(shopId: number): Observable<Review[]> {
    return this.http.get<Review[]>(this.baseUrl + 'shop/' + shopId);
  }

  // ==========================================
  // 2. [READ] ดึงรีวิว 1 รายการ
  // ==========================================
  getReview(id: number): Observable<Review> {
    return this.http.get<Review>(this.baseUrl + id);
  }

  // ==========================================
  // 3. [CREATE] ฟังก์ชันใหม่ ยืดหยุ่นรองรับทั้งรีวิว "สินค้า" และ "ร้านค้า"
  // ==========================================
  addReview(data: any): Observable<Review> {
    const formData = new FormData();
    
    // ⭐️ เช็คว่าเป็นการรีวิวร้านค้า (มี shopId) หรือ รีวิวสินค้า (มี productId)
    if (data.shopId) {
      formData.append('shopId', data.shopId.toString());
    }
    if (data.productId) {
      formData.append('productId', data.productId.toString());
    }
    
    formData.append('rating', data.rating.toString());
    
    if (data.comment) {
      formData.append('comment', data.comment);
    }
    
    if (data.image) {
      formData.append('image', data.image, data.image.name);
    }

    return this.http.post<Review>(this.baseUrl, formData);
  }

  // ==========================================
  // (ฟังก์ชันเดิม เก็บไว้เผื่อหน้าอื่นในโปรเจกต์ยังเรียกใช้อยู่ครับ จะได้ไม่ Error)
  // ==========================================
  createReview(productId: number, rating: number, comment?: string, image?: File): Observable<Review> {
    const formData = new FormData();
    formData.append('productId', productId.toString());
    formData.append('rating', rating.toString());
    if (comment) formData.append('comment', comment);
    if (image) formData.append('image', image, image.name);

    return this.http.post<Review>(this.baseUrl, formData);
  }

  // ==========================================
  // 4. [UPDATE] แก้ไขรีวิว
  // ==========================================
  updateReview(id: number, rating: number, comment?: string, image?: File): Observable<Review> {
    const formData = new FormData();
    formData.append('rating', rating.toString());
    
    if (comment) formData.append('comment', comment);
    if (image) formData.append('image', image, image.name);

    return this.http.put<Review>(this.baseUrl + id, formData);
  }

  // ==========================================
  // 5. [DELETE] ลบรีวิว
  // ==========================================
  deleteReview(id: number): Observable<any> {
    return this.http.delete(this.baseUrl + id);
  }
}