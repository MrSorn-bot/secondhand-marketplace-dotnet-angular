 

namespace Core.Entities.Enum
{
    public enum ProductStatus
    {
        Active,    // 0: ยังวางขายอยู่
        Sold,      // 1: ขายออกไปแล้ว (สต๊อกเป็น 0 จากการขายจริง)
        Inactive   // 2: ⭐️ ถูกลบ/ซ่อนไปแล้ว (ลูกค้าและร้านค้าจะไม่เห็น)
    }


}
