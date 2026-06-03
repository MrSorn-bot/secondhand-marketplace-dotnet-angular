namespace Core.Entities.Enum
{
    public enum ShopStatus
    {
        Active = 0,    // เปิดร้านปกติ
        Suspended = 1, // ⭐️ ร้านถูกระงับ
        Closed = 2     // เจ้าของปิดร้านเอง (ถ้ามี)
    }
}