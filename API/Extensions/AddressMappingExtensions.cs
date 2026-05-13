using API.DTOs;
using Core.Entities;

namespace API.Extensions;

public static class AddressMappingExtensions
{
    public static AddressDto? ToDto(this Address? address)
    {
        if (address == null) return null;

        return new AddressDto
        {
            ReceiverName = address.ReceiverName,
            PhoneNumber = address.PhoneNumber,
            AddressLine = address.AddressLine,
            SubDistrict = address.SubDistrict,
            District = address.District,
            Province = address.Province,
            PostalCode = address.PostalCode,
            IsDefault = address.IsDefault
        };
    }

    public static Address ToEntity(this AddressDto addressDto)
    {
        if (addressDto == null) throw new ArgumentNullException(nameof(addressDto));

        return new Address
        {
            ReceiverName = addressDto.ReceiverName,
            PhoneNumber = addressDto.PhoneNumber,
            AddressLine = addressDto.AddressLine,
            SubDistrict = addressDto.SubDistrict,
            District = addressDto.District,
            Province = addressDto.Province,
            PostalCode = addressDto.PostalCode,
            IsDefault = addressDto.IsDefault
            // UserId และ CreatedAt ไม่ต้องใส่ตรงนี้ ระบบจะจัดการให้ตอนบันทึกลง Database
        };
    }

    public static void UpdateFromDto(this Address address, AddressDto addressDto)
    {
        if (addressDto == null) throw new ArgumentNullException(nameof(addressDto));
        if (address == null) throw new ArgumentNullException(nameof(address));

        address.ReceiverName = addressDto.ReceiverName;
        address.PhoneNumber = addressDto.PhoneNumber;
        address.AddressLine = addressDto.AddressLine;
        address.SubDistrict = addressDto.SubDistrict;
        address.District = addressDto.District;
        address.Province = addressDto.Province;
        address.PostalCode = addressDto.PostalCode;
        address.IsDefault = addressDto.IsDefault;
    }
}