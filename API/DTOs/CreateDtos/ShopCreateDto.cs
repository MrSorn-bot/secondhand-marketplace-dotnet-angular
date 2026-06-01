using Microsoft.AspNetCore.Http;
using System.ComponentModel.DataAnnotations;

namespace API.DTOs.CreateDtos
{
    public class ShopCreateDto
    {
        [Required(ErrorMessage = "กรุณาตั้งชื่อร้านค้า")]
        public string ShopName { get; set; }
        public string? Description { get; set; }
        public string? ShopPhoneNumber { get; set; }

        // ⭐️ 1. เพิ่มฟิลด์รับไฟล์รูปภาพ
        public IFormFile? LogoFile { get; set; }

        // รับข้อมูลที่อยู่มาพร้อมกับการสร้าง/อัปเดตร้านค้า
        public AddressDto? ShopAddress { get; set; }
    }
}