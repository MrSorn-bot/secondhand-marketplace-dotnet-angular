namespace Core.Entities.OrderAggregate;

public class OrderShippingAddress
{
    public string ReceiverName { get; set; }
    public string PhoneNumber { get; set; }
    public string AddressLine { get; set; }
    public string SubDistrict { get; set; }
    public string District { get; set; }
    public string Province { get; set; }
    public string PostalCode { get; set; }
}