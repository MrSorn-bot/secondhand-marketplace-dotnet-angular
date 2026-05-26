using Core.Entities.Enum;

namespace Core.Entities;

public class Product : BaseEntity
{
    public int ShopId { get; set; }
    public int CategoryId { get; set; }

    public string Name { get; set; }
    public string? Description { get; set; }

    // ราคาขายปัจจุบัน
    public decimal Price { get; set; }

    // ราคาตอนซื้อมือหนึ่ง (เพื่อให้ลูกค้าเปรียบเทียบว่าลดไปกี่บาท)
    public decimal? OriginalPrice { get; set; }

    // ❌ ลบ Condition ออกไปเลย เพราะแพลตฟอร์มนี้ไม่มีของมือหนึ่ง

    // ⭐️ เกรดสภาพสินค้า เช่น "สภาพนางฟ้า 99%", "ดี 80%", "พอใช้ มีรอยตก"
    public string ConditionGrade { get; set; }

    // ⭐️ รายละเอียดตำหนิ (ใส่ ? เผื่อกรณีของสภาพ 100% ไม่มีตำหนิ)
    public string? DefectDescription { get; set; }

    // ระยะเวลาที่ผ่านการใช้งานมา เช่น "ใช้มา 3 เดือน", "ซื้อมาเก็บ ไม่เคยแกะ"
    public string? UsageDuration { get; set; }

    // อุปกรณ์ครบกล่องหรือไม่
    public bool IsAccessoriesComplete { get; set; }

    // มีประกันเหลือหรือไม่ (ประกันศูนย์/ร้าน)
    public bool HasWarranty { get; set; }
    public DateTime? WarrantyExpiryDate { get; set; }

    // ยอมให้แลกเปลี่ยนสินค้ากันได้ไหม (ฟีเจอร์ที่คุณทำไว้)
    public bool ExchangeAvailable { get; set; }
    // ⭐️ [เพิ่มใหม่] สิ่งที่สนใจอยากแลก (เช่น "รับแลก iPad Gen 9", "หาการ์ดจอ หรือเสนอมาได้ครับ")
    // ใส่ ? ไว้ เพราะถ้า ExchangeAvailable เป็น false ฟิลด์นี้ก็ปล่อยว่าง (null) ได้ครับ
    public string? ExchangePreference { get; set; }

    public ProductStatus Status { get; set; } = ProductStatus.Active;

    // จำนวนสินค้า (ส่วนใหญ่มือสองจะมีแค่ 1 แต่อาจจะมีเหมาล็อตมาขาย)
    public int Quantity { get; set; }

    public string? ImageUrl { get; set; }

    public DateTime CreatedAt { get; set; } = DateTime.Now;

    public Shop Shop { get; set; }
    public Category Category { get; set; }
}