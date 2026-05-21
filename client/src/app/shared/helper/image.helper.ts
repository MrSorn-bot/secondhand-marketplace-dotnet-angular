import { environment } from "../../../environments/environment";

export class ImageHelper {
  
  static getPrimaryImageUrl(imageUrl: string | null | undefined): string {
    // 1. ถ้าไม่มีรูป หรือเป็นคำว่า 'string' (จาก Swagger) ให้โชว์รูป Default
    if (!imageUrl || imageUrl.trim() === '' || imageUrl === 'string') {
      return 'https://placehold.co/400x300/e2e8f0/64748b?text=No+Image';
    }

    // 2. หั่นข้อความด้วยคอมม่า และเลือกก้อนแรกสุด
    const firstImage = imageUrl.split(',')[0].trim();

    // 3. ถ้ารูปเป็น URL เต็มๆ อยู่แล้ว (เช่น http://...) ให้ใช้งานได้เลย
    if (firstImage.startsWith('http')) {
      return firstImage;
    }

    // 4. ดึง Domain ฝั่ง API ออกมา (แปลง https://localhost:5000/api/ เป็น https://localhost:5000/)
    const domain = environment.baseUrl.replace(/\/api\/?$/, '/');
    let cleanPath = firstImage.startsWith('/') ? firstImage.substring(1) : firstImage;

    // ⭐️ 5. โลจิกกันกระสุน: ถ้าใน DB เซฟมาแค่ชื่อไฟล์เพียวๆ (ไม่มีเครื่องหมาย /) ให้เติมโฟลเดอร์ให้มันอัตโนมัติ
    if (!cleanPath.includes('/')) {
      cleanPath = 'images/products/' + cleanPath;
    }

    return domain + cleanPath;
  }
}