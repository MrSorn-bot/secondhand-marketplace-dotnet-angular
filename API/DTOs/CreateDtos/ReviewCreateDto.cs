namespace API.DTOs.CreateDtos
{
    public class ReviewCreateDto
    {
        public int? ProductId { get; set; }
        public int? ShopId { get; set; }
        public int Rating { get; set; }
        public string? Comment { get; set; }
        public IFormFile? Image { get; set; } 
    }
}
