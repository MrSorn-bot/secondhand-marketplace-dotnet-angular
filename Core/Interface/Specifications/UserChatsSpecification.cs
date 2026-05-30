using Core.Entities.Communication;

namespace Core.Specifications
{
    public class UserChatsSpecification : BaseSpecification<Chat>
    {
        public UserChatsSpecification(string currentUserId)
            : base(c => c.User1Id == currentUserId || c.User2Id == currentUserId)
        {
            AddInclude(c => c.User1);
            AddInclude(c => c.User2);
            AddInclude(c => c.Product); // ⭐️ ดึงข้อมูลสินค้าที่ผูกกับแชทนี้มาด้วย
            AddInclude(c => c.Messages);
            AddInclude("Product.Shop");
        }
    }
}