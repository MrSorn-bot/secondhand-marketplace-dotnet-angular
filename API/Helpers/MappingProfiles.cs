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
            .ForMember(d => d.CategoryName, o => o.MapFrom(s => s.Category.CategoryName))
            .ForMember(d => d.SellerId, o => o.MapFrom(s => s.Shop.UserId))
            .ForMember(d => d.ShopProvince, o => o.MapFrom(s => s.Shop.ShopAddress != null ? s.Shop.ShopAddress.Province : ""))
.ForMember(d => d.AverageRating, o => o.MapFrom(s =>
        s.Shop.Reviews != null && s.Shop.Reviews.Any()
        ? Math.Round(s.Shop.Reviews.Average(r => r.Rating), 1) : 0))

    .ForMember(d => d.TotalReviews, o => o.MapFrom(s =>
        s.Shop.Reviews != null ? s.Shop.Reviews.Count : 0))

    // ⭐️ รายการรีวิวทั้งหมด ก็ดึงมาจาก Shop ได้เลย
    .ForMember(d => d.Reviews, o => o.MapFrom(s => s.Shop.Reviews));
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
            .ForMember(d => d.ProductName, o => o.MapFrom(s => s.ProductName))
            .ForMember(d => d.ProductImageUrl, o => o.MapFrom(s => s.ProductImageUrl));

        CreateMap<Address, AddressDto>().ReverseMap();

        // ==========================================
        // 6. แปลง ExchangeRequest -> ExchangeRequestDto
        // ==========================================
        CreateMap<ExchangeRequest, ExchangeRequestDto>()
            // 🔹 ฝั่งร้านค้า (Owner)
            .ForMember(d => d.OwnerProductName, o => o.MapFrom(s => s.OwnerProduct.Name))
            .ForMember(d => d.OwnerProductImage, o => o.MapFrom(s => s.OwnerProduct.ImageUrl))
            .ForMember(d => d.OwnerProductPrice, o => o.MapFrom(s => s.OwnerProduct.Price))             // ⭐️ ราคาของร้าน
            .ForMember(d => d.OwnerProductCondition, o => o.MapFrom(s => s.OwnerProduct.ConditionGrade))// ⭐️ สภาพของร้าน
            .ForMember(d => d.OwnerId, o => o.MapFrom(s => s.OwnerProduct.Shop.UserId))
            .ForMember(d => d.OwnerShopName, o => o.MapFrom(s => s.OwnerProduct.Shop.ShopName))

            // 🔸 ฝั่งคนขอแลก (Offered)
            .ForMember(d => d.OfferedProductName, o => o.MapFrom(s => s.OfferedProduct.Name))
            .ForMember(d => d.OfferedProductImage, o => o.MapFrom(s => s.OfferedProduct.ImageUrl))
            .ForMember(d => d.OfferedProductPrice, o => o.MapFrom(s => s.OfferedProduct.Price))         // ⭐️ ราคาของคนขอแลก
            .ForMember(d => d.OfferedProductCondition, o => o.MapFrom(s => s.OfferedProduct.ConditionGrade)); // ⭐️ สภาพของคนขอแลก

        // ==========================================
        // 7. แปลง Chat -> ChatDto
        // ==========================================
        CreateMap<Chat, ChatDto>()
            .ForMember(d => d.LastMessage, o => o.MapFrom(s =>
                s.Messages.OrderByDescending(m => m.SentAt).FirstOrDefault().MessageText))
            .ForMember(d => d.LastMessageSentAt, o => o.MapFrom(s =>
                s.Messages.OrderByDescending(m => m.SentAt).FirstOrDefault().SentAt))
            .ForMember(d => d.UnreadCount, o => o.MapFrom(s =>
                s.Messages.Count(m => !m.IsRead)));

        CreateMap<Review, ReviewDto>()
            .ForMember(d => d.ReviewerName, o => o.MapFrom(s => s.User.FullName)) // ดึงชื่อจากตาราง User
        .ForMember(d => d.ReviewerAvatarUrl, o => o.MapFrom(s => s.User.ProfilePictureUrl));
    }
}