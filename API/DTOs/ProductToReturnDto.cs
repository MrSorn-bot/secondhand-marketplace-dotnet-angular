namespace API.DTOs;

public class ProductToReturnDto
{
    public int Id { get; set; }
    public string Name { get; set; } = string.Empty;
    public string? Description { get; set; }
    public decimal Price { get; set; }
    public string Condition { get; set; } = string.Empty;
    public bool ExchangeAvailable { get; set; }
    public string Status { get; set; } = string.Empty;
    public int Quantity { get; set; }
    public string? ImageUrl { get; set; }
    public DateTime CreatedAt { get; set; }

    // ข้อมูลความสัมพันธ์ (ดึงมาจากตารางอื่น)
    public int ShopId { get; set; }
    public string ShopName { get; set; } = string.Empty;

    public int CategoryId { get; set; }
    public string CategoryName { get; set; } = string.Empty;
}