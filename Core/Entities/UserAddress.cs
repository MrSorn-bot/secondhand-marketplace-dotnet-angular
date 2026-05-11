namespace Core.Entities;

public class UserAddress : BaseEntity
{

    public string UserId { get; set; }

    public string ReceiverName { get; set; }

    public string PhoneNumber { get; set; }

    public string AddressLine { get; set; }

    public string SubDistrict { get; set; }

    public string District { get; set; }

    public string Province { get; set; }

    public string PostalCode { get; set; }

    public bool IsDefault { get; set; } = false;

    public DateTime CreatedAt { get; set; } = DateTime.Now;

    public AppUser User { get; set; }
}
