namespace API.DTOs;

public class ShopDto
{
    public int Id { get; set; }
    public string ShopName { get; set; }
    public string? Description { get; set; }
    public string? Logo { get; set; }
    public string Status { get; set; }
    public string? ShopPhoneNumber { get; set; }
    public DateTime CreatedAt { get; set; }

    // ดึงที่อยู่มาเป็น Object ซ้อนกัน (Nested Object)
    public AddressDto? ShopAddress { get; set; }
}