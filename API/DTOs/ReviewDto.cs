namespace API.DTOs
{
    public class ReviewDto
    {
        public int Id { get; set; }
        public int? ProductId { get; set; } // ⭐️ เพิ่ม ? ตรงนี้ครับ สำคัญมาก!
        public string ReviewerName { get; set; }
        public int Rating { get; set; }
        public string? ReviewerAvatarUrl { get; set; }
        public string? Comment { get; set; }
        public string? ImageUrl { get; set; }
        public DateTime CreatedAt { get; set; }
    }
}