using API.DTOs;
using API.DTOs.CreateDtos;
using AutoMapper;
using Core.Entities;
using Core.Entities.Communication;
using Core.Entities.OrderAggregate;

namespace API.Helpers;

public class MappingProfiles : Profile
{
    public MappingProfiles()
    {
        // 1. ตั้งค่าการแปลงจาก Entity -> DTO (ขาออก)
        CreateMap<Product, ProductToReturnDto>()
            .ForMember(d => d.ShopName, o => o.MapFrom(s => s.Shop.ShopName))
            .ForMember(d => d.CategoryName, o => o.MapFrom(s => s.Category.CategoryName));

        // 2. ตั้งค่าการแปลงจาก DTO -> Entity (ขาเข้า)
        CreateMap<ProductCreateDto, Product>()
    .ForMember(d => d.Status, o => o.Ignore());

        CreateMap<Category, CategoryDto>();
        CreateMap<CategoryCreateDto, Category>();

        // 3. ตั้งค่าการแปลงสำหรับระบบตะกร้าสินค้า
        CreateMap<Cart, CartDto>();

        CreateMap<CartItem, CartItemDto>()
            .ForMember(d => d.ProductName, o => o.MapFrom(s => s.Product.Name))
            .ForMember(d => d.Price, o => o.MapFrom(s => s.Product.Price))
            .ForMember(d => d.ConditionGrade, o => o.MapFrom(s => s.Product.ConditionGrade))
            // ⭐️ เพิ่มบรรทัดนี้: ดึงรายละเอียดตำหนิจาก Product มาใส่ในตะกร้า
            .ForMember(d => d.DefectDescription, o => o.MapFrom(s => s.Product.DefectDescription))
            .ForMember(d => d.QuantityInStock, o => o.MapFrom(s => s.Product.Quantity))
            .ForMember(d => d.ImageUrl, o => o.MapFrom(s =>
                string.IsNullOrEmpty(s.Product.ImageUrl) ? "" : s.Product.ImageUrl.Split(',', StringSplitOptions.None)[0]));

        // 4. แปลง Order -> OrderDto
        CreateMap<OrderShippingAddress, OrderShippingAddressDto>().ReverseMap();

        // อัปเดต Order -> OrderDto ให้ดึงจาก ShippingAddress ใหม่
        CreateMap<Order, OrderDto>()
            .ForMember(d => d.ShopName, o => o.MapFrom(s => s.Shop.ShopName))
            .ForMember(d => d.Status, o => o.MapFrom(s => s.Status.ToString()))
            .ForMember(d => d.ShippingAddress, o => o.MapFrom(s => s.ShippingAddress));

        // 5. แปลง OrderItem -> OrderItemDto
        CreateMap<OrderItem, OrderItemDto>()
            .ForMember(d => d.ProductName, o => o.MapFrom(s => s.ProductName)) // ดึงจาก Snapshot
            .ForMember(d => d.ProductImageUrl, o => o.MapFrom(s => s.ProductImageUrl));  


        CreateMap<Address, AddressDto>().ReverseMap();


       
        CreateMap<ExchangeRequest, ExchangeRequestDto>()
            .ForMember(d => d.OwnerProductName, o => o.MapFrom(s => s.OwnerProduct.Name))
            .ForMember(d => d.OwnerProductImage, o => o.MapFrom(s => s.OwnerProduct.ImageUrl))
            .ForMember(d => d.OfferedProductName, o => o.MapFrom(s => s.OfferedProduct.Name))
            .ForMember(d => d.OfferedProductImage, o => o.MapFrom(s => s.OfferedProduct.ImageUrl));
    }
}