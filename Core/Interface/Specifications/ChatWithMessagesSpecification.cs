using Core.Entities.Communication;

namespace Core.Specifications
{
    public class ChatWithMessagesSpecification : BaseSpecification<Chat>
    {
        // รับค่า UserId ของทั้งสองฝั่ง และ ProductId มาหาห้องแชทที่ตรงกัน
        public ChatWithMessagesSpecification(string currentUserId, string partnerId, int? productId, int? exchangeRequestId = null)
            : base(c =>
                ((c.User1Id == currentUserId && c.User2Id == partnerId) ||
                 (c.User1Id == partnerId && c.User2Id == currentUserId)) &&
                c.ProductId == productId &&
            c.ExchangeRequestId == exchangeRequestId)
        {
            AddInclude(c => c.Messages);
            AddInclude("Messages.Sender"); // ⭐️ ใช้ String Include เพื่อเจาะทะลุตาราง (ThenInclude)
        }
    }
}