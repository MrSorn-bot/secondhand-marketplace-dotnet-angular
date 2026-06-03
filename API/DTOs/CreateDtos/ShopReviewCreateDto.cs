using Microsoft.AspNetCore.Http;

namespace API.DTOs.CreateDtos
{
    public class ShopReviewCreateDto
    {
        public int ShopId { get; set; }
        public int Rating { get; set; }
        public string? Comment { get; set; }
        public IFormFile? Image { get; set; }
    }
}