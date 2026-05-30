import { Component, Input, OnInit } from '@angular/core';
import { Review } from '../../models/Review';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-review-list',
  imports: [CommonModule],
  templateUrl: './review-list.component.html',
  styleUrls: ['./review-list.component.scss']
})
export class ReviewListComponent implements OnInit {
  
  // ⭐️ รับค่ารีวิวที่ถูกดึงมาพร้อมกับ Product หรือ Shop
  @Input() reviews: Review[] = [];

  constructor() { }

  ngOnInit(): void {
  }

  // ฟังก์ชันตัวช่วยสำหรับโชว์ดาวเต็ม
  getFilledStars(rating: number): any[] {
    return new Array(rating);
  }

  // ฟังก์ชันตัวช่วยสำหรับโชว์ดาวที่ว่างเปล่า (5 - คะแนน)
  getEmptyStars(rating: number): any[] {
    return new Array(5 - rating);
  }
}