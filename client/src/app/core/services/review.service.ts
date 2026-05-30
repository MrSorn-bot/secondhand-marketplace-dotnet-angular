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
  // 2. [READ] ดึงรีวิว 1 รายการ (เผื่อเอาไว้โชว์ตอนจะกดแก้ไข)
  // ==========================================
  getReview(id: number): Observable<Review> {
    return this.http.get<Review>(this.baseUrl + id);
  }

  // ==========================================
  // 3. [CREATE] สร้างรีวิวใหม่ (ใช้ FormData เพราะมีอัปโหลดไฟล์)
  // ==========================================
  createReview(productId: number, rating: number, comment?: string, image?: File): Observable<Review> {
    const formData = new FormData();
    
    // ⭐️ ชื่อ Key ('productId', 'rating', 'image') ต้องตรงกับตัวแปรใน C# ReviewCreateDto เป๊ะๆ
    formData.append('productId', productId.toString());
    formData.append('rating', rating.toString());
    
    if (comment) {
      formData.append('comment', comment);
    }
    
    if (image) {
      formData.append('image', image, image.name);
    }

    // ยิง POST โดยส่ง formData ไปตรงๆ ไม่ต้องกำหนด Content-Type เดี๋ยว Angular จัดการให้เอง
    return this.http.post<Review>(this.baseUrl, formData);
  }

  // ==========================================
  // 4. [UPDATE] แก้ไขรีวิว
  // ==========================================
  updateReview(id: number, rating: number, comment?: string, image?: File): Observable<Review> {
    const formData = new FormData();
    
    // Update ไม่ต้องส่ง ProductId ไปแล้ว ส่งแค่สิ่งที่แก้
    formData.append('rating', rating.toString());
    
    if (comment) {
      formData.append('comment', comment);
    }
    
    if (image) {
      formData.append('image', image, image.name);
    }

    return this.http.put<Review>(this.baseUrl + id, formData);
  }

  // ==========================================
  // 5. [DELETE] ลบรีวิว
  // ==========================================
  deleteReview(id: number): Observable<any> {
    return this.http.delete(this.baseUrl + id);
  }
}