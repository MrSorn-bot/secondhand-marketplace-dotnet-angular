using API.DTOs;
using Core.Entities;

namespace API.Extensions;

public static class ShopMappingExtensions
{
    public static ShopDto ToDto(this Shop shop)
    {
        return new ShopDto
        {
            Id = shop.Id,
            ShopName = shop.ShopName,
            Description = shop.Description,
            Logo = shop.Logo,
            Status = shop.Status.ToString(),
            ShopPhoneNumber = shop.ShopPhoneNumber,
            CreatedAt = shop.CreatedAt,
            // ถ้ามีที่อยู่ ให้แปลง Address เป็น AddressDto ด้วย
            ShopAddress = shop.ShopAddress != null ? new AddressDto
            {
                ReceiverName = shop.ShopAddress.ReceiverName,
                PhoneNumber = shop.ShopAddress.PhoneNumber,
                AddressLine = shop.ShopAddress.AddressLine,
                SubDistrict = shop.ShopAddress.SubDistrict,
                District = shop.ShopAddress.District,
                Province = shop.ShopAddress.Province,
                PostalCode = shop.ShopAddress.PostalCode,
                IsDefault = shop.ShopAddress.IsDefault
            } : null
        };
    }
}