using API.DTOs;
using AutoMapper;
using Core.Entities;
using Core.Entities.Communication;
using Core.Entities.Enum;
using Core.Entities.OrderAggregate;
using Core.Interfaces;
using Infrastructure.Services;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers;

// บังคับว่าต้องเป็น Role "Admin" เท่านั้นถึงเข้าได้
[Authorize(Roles = "Admin")]
public class AdminController(
    UserManager<AppUser> userManager,
    IUnitOfWork unit  ,
    IPaymentService paymentService) : BaseApiController
{

    // ==========================================
    // 1. ระบบจัดการสมาชิก (User Management)
    // ==========================================

    [HttpGet("users")]
    public async Task<ActionResult> GetUsers()
    {
        var users = await userManager.Users.ToListAsync();
        return Ok(users.Select(u => new
        {
            u.Id,
            u.FullName,
            u.Email,
            Status = u.Status.ToString() // ⭐️ โชว์สถานะ Active / Suspended
        }));
    }

    [HttpPost("users/{id}/toggle-status")]
    public async Task<ActionResult> ToggleUserStatus(string id)
    {
        var user = await userManager.FindByIdAsync(id);
        if (user == null) return NotFound("ไม่พบผู้ใช้งานนี้");

        user.Status = user.Status == UserStatus.Active
            ? UserStatus.Suspended
            : UserStatus.Active;

        await userManager.UpdateSecurityStampAsync(user);
        await userManager.UpdateAsync(user);

        if (user.Status == UserStatus.Suspended)
        {
            await CascadeSuspendUserActivities(user.Id, user.Email!);
        }
        else
        {
            // ==========================================
            // ⭐️ เพิ่ม else: ถ้าปลดแบน User ให้ปลดแบนร้านค้าให้ด้วย
            // ==========================================
            var allShops = await unit.Repository<Shop>().ListAllAsync();
            var userShop = allShops.FirstOrDefault(s => s.UserId == user.Id);

            if (userShop != null && userShop.Status == ShopStatus.Suspended)
            {
                userShop.Status = ShopStatus.Active;
                unit.Repository<Shop>().Update(userShop);
                await unit.Complete();
            }
        }

        return Ok(new { message = $"เปลี่ยนสถานะผู้ใช้เป็น {user.Status} เรียบร้อยแล้ว" });
    }

    // ==========================================
    // 2. ระบบจัดการร้านค้า (Shop Management)
    // ==========================================
    // ==========================================
    // ⭐️ เพิ่มระบบดึงข้อมูลรายละเอียดผู้ใช้รายคน (Admin)
    // ==========================================
    [HttpGet("users/{id}")]
    public async Task<ActionResult> GetUserById(string id)
    {
        // ค้นหาผู้ใช้พร้อมกับดึงข้อมูลที่อยู่ (Addresses) ออกมาด้วย
        var user = await userManager.Users
            .Include(u => u.Addresses)
            .FirstOrDefaultAsync(u => u.Id == id);

        if (user == null) return NotFound("ไม่พบข้อมูลผู้ใช้งานนี้ในระบบ");

        var roles = await userManager.GetRolesAsync(user);

        return Ok(new
        {
            user.Id,
            user.FullName,
            user.Email,
            user.PhoneNumber,
            user.ProfilePictureUrl,
            Status = user.Status.ToString(),
            Roles = roles,
            Addresses = user.Addresses?.Select(a => new {
                a.Id,
                a.ReceiverName,
                a.PhoneNumber,
                a.AddressLine,
                a.SubDistrict,
                a.District,
                a.Province,
                a.PostalCode,
                a.IsDefault
            }).ToList()
        });
    }
    [HttpGet("shops")]
    public async Task<ActionResult> GetShops()
    {
        var shops = await unit.Repository<Shop>().ListAllAsync();
        return Ok(shops.Select(s => new
        {
            s.Id,
            s.ShopName,
            s.UserId,
            Status = s.Status.ToString()
        }));
    }

    [HttpPost("shops/{id}/toggle-status")]
    public async Task<ActionResult> ToggleShopStatus(int id)
    {
        var shop = await unit.Repository<Shop>().GetByIdAsync(id);
        if (shop == null) return NotFound("ไม่พบร้านค้านี้");

        // ==========================================
        // ⭐️ แก้ไขบรรทัดนี้: เทียบ Enum ตรงๆ ได้เลยครับ
        // ==========================================
        shop.Status = shop.Status == ShopStatus.Active
            ? ShopStatus.Suspended
            : ShopStatus.Active;

        unit.Repository<Shop>().Update(shop);

        if (shop.Status == ShopStatus.Suspended)
        {
            await CascadeSuspendShopActivities(shop.Id);
        }

        if (await unit.Complete()) return Ok(new { message = $"เปลี่ยนสถานะร้านค้าเป็น {shop.Status} เรียบร้อยแล้ว" });

        return BadRequest("เกิดข้อผิดพลาดในการเปลี่ยนสถานะร้านค้า");
    }
    // ==========================================
    // 3. ระบบรายงานส่วนกลาง (Dashboard / Reports)
    // ==========================================

    [HttpGet("dashboard-stats")]
    public async Task<ActionResult> GetDashboardStats()
    {
        // สรุปยอดตามที่ผู้ใช้บริการต้องการ 
        var allOrders = await unit.Repository<Order>().ListAllAsync();
        var allExchanges = await unit.Repository<ExchangeRequest>().ListAllAsync();

        var totalSalesVolume = allOrders.Where(o => o.Status == OrderStatus.Completed).Sum(o => o.TotalAmount);
        var totalExchangesCompleted = allExchanges.Count(e => e.Status == ExchangeStatus.Completed);

        return Ok(new
        {
            TotalOrders = allOrders.Count,
            TotalSalesVolume = totalSalesVolume,
            TotalExchanges = allExchanges.Count,
            SuccessfulExchanges = totalExchangesCompleted
        });
    }

    // ==========================================
    // ⚙️ Helper Methods: ฟังก์ชันกวาดล้างธุรกรรม
    // ==========================================

    private async Task CascadeSuspendUserActivities(string userId, string userEmail)
    {
        // 1. ระงับร้านค้าของ User คนนี้ (ถ้ามี)
        var allShops = await unit.Repository<Shop>().ListAllAsync();
        var userShop = allShops.FirstOrDefault(s => s.UserId == userId);
        if (userShop != null)
        {
            userShop.Status = ShopStatus.Suspended;
            unit.Repository<Shop>().Update(userShop);
            await CascadeSuspendShopActivities(userShop.Id); // ยิง Chain ต่อไปที่ร้านค้า
        }

        // 2. ยกเลิกคำสั่งซื้อที่ User เป็นคนซื้อ (ที่ยังค้างอยู่)
        var allOrders = await unit.Repository<Order>().ListAllAsync();
        var pendingOrders = allOrders.Where(o => o.BuyerId == userId && (o.Status == OrderStatus.Pending || o.Status == OrderStatus.Processing));
        foreach (var order in pendingOrders)
        {
            order.Status = OrderStatus.Cancelled;
            unit.Repository<Order>().Update(order);
        }

        await unit.Complete();
    }

    private async Task CascadeSuspendShopActivities(int shopId)
    {
        // 1. ซ่อนสินค้าทั้งหมดของร้าน (Soft Delete สินค้า)
        var allProducts = await unit.Repository<Product>().ListAllAsync();
        var shopProducts = allProducts.Where(p => p.ShopId == shopId && p.Status == ProductStatus.Active);
        foreach (var product in shopProducts)
        {
            product.Status = ProductStatus.Inactive;
            product.Quantity = 0; // ป้องกันคนกดซื้อ
            unit.Repository<Product>().Update(product);
        }

        // 2. ยกเลิกข้อเสนอแลกเปลี่ยนที่ร้านนี้เกี่ยวข้อง (ที่ยังค้างอยู่)
        var allExchanges = await unit.Repository<ExchangeRequest>().ListAllAsync();
        var pendingExchanges = allExchanges.Where(e =>
            (e.OwnerProduct.ShopId == shopId || e.OfferedProduct.ShopId == shopId) &&
            e.Status == ExchangeStatus.Pending);

        foreach (var exchange in pendingExchanges)
        {
            exchange.Status = ExchangeStatus.Cancelled;
            unit.Repository<ExchangeRequest>().Update(exchange);
        }
        // =======================================================
        // ⭐️ 3. (ลอจิกใหม่) จัดการคำสั่งซื้อที่โอนเงินแล้ว แต่ร้านยังไม่ส่งของ
        // =======================================================
        var allOrders = await unit.Repository<Order>().ListAllAsync();

        // หาออเดอร์ของร้านนี้ ที่สถานะคือ PaymentReceived (จ่ายแล้ว) หรือ Processing (กำลังแพ็ค)
        var affectedOrders = allOrders.Where(o =>
            o.ShopId == shopId &&
            (o.Status == OrderStatus.PaymentReceived || o.Status == OrderStatus.Processing)
        );

        foreach (var order in affectedOrders)
        {
            // 3.1 สั่งคืนเงินผ่าน Payment Gateway (Stripe/จำลอง) ทันที
            if (!string.IsNullOrEmpty(order.PaymentIntentId))
            {
                try
                {
                    await paymentService.RefundPayment(order.PaymentIntentId);
                }
                catch (Exception ex)
                {
                    // ถ้า Refund พลาด (เช่น เงินยังไม่เข้า หรือ API พัง) ให้ log ไว้
                    Console.WriteLine($"แจ้งเตือน: ไม่สามารถคืนเงินออเดอร์ {order.Id} ได้ - {ex.Message}");
                }
            }

            // 3.2 เปลี่ยนสถานะออเดอร์เป็น "ยกเลิก" หรือ "คืนเงินแล้ว"
            order.Status = OrderStatus.Refunded;
            unit.Repository<Order>().Update(order);
        }
    }
}