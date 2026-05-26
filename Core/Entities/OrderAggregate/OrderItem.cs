namespace Core.Entities.OrderAggregate
{
    public class OrderItem : BaseEntity
    {
        public int OrderId { get; set; }

        // เก็บไว้เพื่อกดลิงก์กลับไปดูหน้าสินค้าได้ (ถ้ายังไม่ถูกลบ)
        public int? ProductId { get; set; }

        // ----------------------------------------------------
        // 📸 ส่วนที่เป็น Snapshot (ห้ามดึงจากตาราง Product เด็ดขาด!)
        // ----------------------------------------------------
        public string ProductName { get; set; }
        public decimal Price { get; set; }
        public int Quantity { get; set; }
        public string ProductImageUrl { get; set; }

        // ⭐️ [สำคัญสำหรับมือสอง] บันทึกหลักฐานสภาพสินค้า ณ วันที่ซื้อ
        public string ConditionGrade { get; set; }
        public string? DefectDescription { get; set; }

        // ----------------------------------------------------

        public Order Order { get; set; }
        public Product Product { get; set; }
    }
}