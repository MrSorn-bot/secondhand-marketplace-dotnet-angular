using System.ComponentModel.DataAnnotations;

namespace API.DTOs
{
    public class ShopCreateDto
    {
        [Required(ErrorMessage = "กรุณาตั้งชื่อร้านค้า")]
        public string ShopName { get; set; }
        public string? Description { get; set; }
        public string? Logo { get; set; }
    }
}
