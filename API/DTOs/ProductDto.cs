namespace API.DTOs
{
    public class ProductDto
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string? Description { get; set; }
        public decimal Price { get; set; }
        public string Condition { get; set; }
        public bool ExchangeAvailable { get; set; }
        public string Status { get; set; }
        public int Quantity { get; set; }
        public string? ImageUrl { get; set; }

        // ดึงมาแค่ชื่อ ไม่เอามาทั้ง Object Entity
        public string ShopName { get; set; }
        public string CategoryName { get; set; }
    }
}
