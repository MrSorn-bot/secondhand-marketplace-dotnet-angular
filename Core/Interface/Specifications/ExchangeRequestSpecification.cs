using Core.Entities.Communication;

namespace Core.Specifications
{
    public class ExchangeRequestSpecification : BaseSpecification<ExchangeRequest>
    {
        // 1. แบบแยก: ดึง "ที่ได้รับ (Received)" หรือ "ที่ส่งไป (Sent)"
        public ExchangeRequestSpecification(string userId, bool isReceived)
            : base(x => isReceived ? x.OwnerProduct.Shop.UserId == userId : x.RequesterId == userId)
        {
            AddInclude(x => x.OwnerProduct);
            AddInclude(x => x.OfferedProduct);
            AddInclude(x => x.Requester);
            AddOrderByDescending(x => x.CreatedAt);
        }

        // ⭐️ 2. แบบรวม: ดึงประวัติ "ทั้งหมด" ของฉัน (รับพารามิเตอร์เป็น string)
        // -> นี่คือตัวที่แก้ไข Error ให้ครับ!
        public ExchangeRequestSpecification(string userId)
            : base(x => x.RequesterId == userId || x.OwnerProduct.Shop.UserId == userId)
        {
            AddInclude(x => x.OwnerProduct);
            AddInclude(x => x.OfferedProduct);
            AddInclude(x => x.Requester);
            AddOrderByDescending(x => x.CreatedAt);
        }

        // ⭐️ 3. แบบเจาะจง: ดึงด้วย ID (รับพารามิเตอร์เป็น int)
        public ExchangeRequestSpecification(int id) : base(x => x.Id == id)
        {
            AddInclude(x => x.OwnerProduct);
            AddInclude(x => x.OwnerProduct.Shop); // ดึง Shop มาด้วยเพื่อเช็คสิทธิ์ใน Controller
            AddInclude(x => x.OfferedProduct);
            AddInclude(x => x.Requester);
        }

        // ⭐️ 4. แบบแอดมิน: ดึงทุกอย่างในระบบ (ไม่รับพารามิเตอร์)
        public ExchangeRequestSpecification() : base()
        {
            AddInclude(x => x.OwnerProduct);
            AddInclude(x => x.OfferedProduct);
            AddInclude(x => x.Requester);
            AddOrderByDescending(x => x.CreatedAt);
        }
    }
}