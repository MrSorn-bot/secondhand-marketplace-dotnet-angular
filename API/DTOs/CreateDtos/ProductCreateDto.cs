using System.ComponentModel.DataAnnotations;
using Microsoft.AspNetCore.Http; // อย่าลืม using ตัวนี้สำหรับ IFormFile

namespace API.DTOs.CreateDtos
{
    public class ProductCreateDto
    {
        [Required(ErrorMessage = "กรุณาระบุหมวดหมู่สินค้า")]
        public int CategoryId { get; set; }

        [Required(ErrorMessage = "กรุณาระบุชื่อสินค้า")]
        public string Name { get; set; }

        public string? Description { get; set; }

        [Required]
        [Range(0, double.MaxValue, ErrorMessage = "ราคาต้องไม่ติดลบ")]
        public decimal Price { get; set; }

        // ⭐️ ราคาตอนซื้อมือหนึ่ง (ไม่บังคับกรอก)
        [Range(0, double.MaxValue, ErrorMessage = "ราคาเต็มต้องไม่ติดลบ")]
        public decimal? OriginalPrice { get; set; }

        // ⭐️ เกรดสภาพสินค้า (บังคับกรอก เพราะเป็นหัวใจของของมือสอง)
        [Required(ErrorMessage = "กรุณาระบุสภาพสินค้า เช่น 95%, มีรอยขีดข่วน")]
        public string ConditionGrade { get; set; }

        // ⭐️ รายละเอียดตำหนิ ระยะเวลาใช้งาน
        public string? DefectDescription { get; set; }
        public string? UsageDuration { get; set; }

        // ⭐️ อุปกรณ์และประกัน
        public bool IsAccessoriesComplete { get; set; }
        public bool HasWarranty { get; set; }
        public DateTime? WarrantyExpiryDate { get; set; }

        public bool ExchangeAvailable { get; set; }

        // ⭐️ สิ่งที่สนใจอยากแลก (ถ้าเปิดรับแลก)
        public string? ExchangePreference { get; set; }

        public string Status { get; set; } = "Active";

        [Required]
        [Range(1, int.MaxValue, ErrorMessage = "จำนวนสินค้าต้องมากกว่า 0")]
        public int Quantity { get; set; }

        // รูปภาพอาจรับเป็น string URL หรือปรับเป็น IFormFile กรณีทำระบบอัปโหลด
        public List<IFormFile>? Files { get; set; }
    }
}