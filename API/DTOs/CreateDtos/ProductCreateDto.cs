using System.ComponentModel.DataAnnotations;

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

        [Required]
        public string Condition { get; set; }

        public bool ExchangeAvailable { get; set; }
        public string Status { get; set; } = "Active";

        [Required]
        [Range(1, int.MaxValue, ErrorMessage = "จำนวนสินค้าต้องมากกว่า 0")]
        public int Quantity { get; set; }

        // รูปภาพอาจรับเป็น string URL หรือปรับเป็น IFormFile กรณีทำระบบอัปโหลด
        [Required(ErrorMessage = "กรุณาแนบรูปภาพสินค้า")]
        public List<IFormFile>? Files { get; set; }
    }
}
