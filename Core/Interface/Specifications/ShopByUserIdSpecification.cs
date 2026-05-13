using Core.Entities;

namespace Core.Specifications;

public class ShopByUserIdSpecification : BaseSpecification<Shop>
{
    public ShopByUserIdSpecification(string userId) : base(x => x.UserId == userId)
    {
        // ดึงข้อมูลที่อยู่ของร้านค้ามาด้วย (จอยน์ตาราง Address)
        AddInclude(x => x.ShopAddress);
    }
}