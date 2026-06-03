// src/app/shared/helpers/image.helper.ts (หรือพาธที่คุณศรรามเก็บไฟล์นี้ไว้)
import { environment } from "../../../environments/environment";

export class ImageHelper {
  
  static getPrimaryImageUrl(imageUrl: string | null | undefined): string {
    // 1. ถ้าไม่มีรูป ให้โชว์รูป Default
    if (!imageUrl || imageUrl.trim() === '' || imageUrl === 'string') {
      return 'https://placehold.co/400x300/e2e8f0/64748b?text=No+Image';
    }

    // ⭐️ 1.5 ถ้าเป็นรูปพรีวิว Base64 (ตอนกดเลือกรูปใหม่) ให้แสดงผลได้เลย ไม่ต้องเติม Domain
    if (imageUrl.startsWith('data:image')) {
      return imageUrl;
    }

    // 2. หั่นข้อความด้วยคอมม่า และเลือกก้อนแรกสุด
    const firstImage = imageUrl.split(',')[0].trim();

    // 3. ถ้ารูปเป็น URL เต็มๆ อยู่แล้ว ให้ใช้งานได้เลย
    if (firstImage.startsWith('http')) {
      return firstImage;
    }

    // 4. ดึง Domain ฝั่ง API ออกมา
    const domain = environment.baseUrl.replace(/\/api\/?$/, '/');
    
    // ⭐️ แก้ปัญหาจาก C# ที่เซฟเป็น Backslash (\) ให้กลายเป็น (/)
    let cleanPath = firstImage.replace(/\\/g, '/');
    cleanPath = cleanPath.startsWith('/') ? cleanPath.substring(1) : cleanPath;

    // 5. โลจิกกันกระสุน: ถ้าไม่มีโฟลเดอร์เลย ให้เติมเป็น products (กรณีอัปโหลดเก่าๆ)
    if (!cleanPath.includes('/')) {
      cleanPath = 'images/products/' + cleanPath;
    }

    return domain + cleanPath;
  }
}