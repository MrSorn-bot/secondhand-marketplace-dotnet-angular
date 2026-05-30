using Core.Entities; // ปรับ using ให้ตรงโปรเจกต์
using Core.Entities.Communication;
using Core.Entities.Enum;
using Core.Specifications;

namespace Core.Specifications
{
    // Spec ตัวนี้จะหาคำขอทั้งหมดที่ "รอพิจารณา" สำหรับ "สินค้านี้"
    public class PendingExchangeRequestByProductSpec : BaseSpecification<ExchangeRequest>
    {
        public PendingExchangeRequestByProductSpec(int ownerProductId)
            : base(x => x.OwnerProductId == ownerProductId
                    && x.Status == ExchangeStatus.Pending)
        {
        }
    }
}