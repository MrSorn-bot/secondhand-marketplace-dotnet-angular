using Core.Entities; // ปรับ using ให้ตรงกับโปรเจกต์ของคุณศรรามนะครับ
using Core.Entities.Communication;
using Core.Entities.Enum;
using Core.Specifications;

namespace Core.Specifications
{
    public class PendingExchangeRequestSpec : BaseSpecification<ExchangeRequest>
    {
        public PendingExchangeRequestSpec(string requesterId, int ownerProductId)
            : base(x => x.RequesterId == requesterId
                     && x.OwnerProductId == ownerProductId
                    && x.Status == ExchangeStatus.Pending) // เช็คเฉพาะอันที่ยังรอพิจารณา
        {
        }
    }
}