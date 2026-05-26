namespace Core.Entities
{
    public class CartItem : BaseEntity
    {
        public int CartId { get; set; }

        // ⭐️ ชี้เป้าไปที่ตาราง Product ว่าหยิบชิ้นไหน
        public int ProductId { get; set; }

        public int Quantity { get; set; }

        public DateTime CreatedAt { get; set; } = DateTime.Now;

        // Navigation Properties
        public Cart Cart { get; set; }
        public Product Product { get; set; }
    }
}