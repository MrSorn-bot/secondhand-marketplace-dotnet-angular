using API.DTOs;
using AutoMapper;
using Core.Entities;
using Core.Entities.Communication;
using Core.Entities.Enum;
using Core.Entities.OrderAggregate;
using Core.Interfaces;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace API.Controllers;

// บังคับว่าต้องเป็น Role "Admin" เท่านั้นถึงเข้าได้
[Authorize(Roles = "Admin")]
public class AdminController(
    UserManager<AppUser> userManager,
    IUnitOfWork unit) : BaseApiController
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
            u.Status // ⭐️ โชว์สถานะ Active / Suspended
        }));
    }

    [HttpPost("users/{id}/toggle-status")]
    public async Task<ActionResult> ToggleUserStatus(string id)
    {
        var user = await userManager.FindByIdAsync(id);
        if (user == null) return NotFound("ไม่พบผู้ใช้งานนี้");

        // 1. สลับสถานะ (ถ้า Active ให้เป็น Suspended, ถ้า Suspended ให้กลับมา Active)
        user.Status = user.Status == UserStatus.Active
            ? UserStatus.Suspended
            : UserStatus.Active;

        // 2. ใน AdminController ตอนกดแบน (เตะออกทุกอุปกรณ์)
        await userManager.UpdateSecurityStampAsync(user);

        // ==========================================
        // ⭐️ 3. สิ่งที่ต้องเพิ่ม: บันทึกสถานะที่เปลี่ยนไปลง Database
        // ==========================================
        await userManager.UpdateAsync(user);

        // 4. กฎเหล็ก: ถ้าถูกระงับ ต้องกวาดล้างธุรกรรมที่เกี่ยวข้องทั้งหมด
        if (user.Status == UserStatus.Suspended)
        {
            await CascadeSuspendUserActivities(user.Id, user.Email!);
        }

        return Ok(new { message = $"เปลี่ยนสถานะผู้ใช้เป็น {user.Status} เรียบร้อยแล้ว" });
    }

    // ==========================================
    // 2. ระบบจัดการร้านค้า (Shop Management)
    // ==========================================

    [HttpGet("shops")]
    public async Task<ActionResult> GetShops()
    {
        var shops = await unit.Repository<Shop>().ListAllAsync();
        return Ok(shops.Select(s => new
        {
            s.Id,
            s.ShopName,
            s.UserId,
            s.Status
        }));
    }

    [HttpPost("shops/{id}/toggle-status")]
    public async Task<ActionResult> ToggleShopStatus(int id)
    {
        var shop = await unit.Repository<Shop>().GetByIdAsync(id);
        if (shop == null) return NotFound("ไม่พบร้านค้านี้");

        shop.Status = (string)(object)shop.Status == "Active" ? ShopStatus.Suspended : ShopStatus.Active;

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
    }
}