using System.ComponentModel.DataAnnotations;

namespace API.DTOs.CreateDtos
{
    public class ExchangeRequestCreateDto
    {
        [Required]
        public int OwnerProductId { get; set; } // ID สินค้าของร้านที่เราอยากได้

        [Required]
        public int OfferedProductId { get; set; } // ID สินค้าของเราที่จะเอาไปแลก

        public string? Message { get; set; } // ข้อความที่อยากบอกเจ้าของร้าน
    }
}
