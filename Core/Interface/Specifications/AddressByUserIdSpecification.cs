using Core.Entities;

namespace Core.Specifications
{
    public class AddressByUserIdSpecification : BaseSpecification<Address>
    {
        public AddressByUserIdSpecification(string userId)
            : base(a => a.UserId == userId)
        {
        }
    }
}