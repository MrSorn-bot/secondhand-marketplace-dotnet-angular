using Core.Entities;
using Microsoft.AspNetCore.Identity;
using System.Reflection;
using System.Text.Json;
using System.IO; // ⭐️ อย่าลืม using System.IO;

namespace Infrastructure.Data;

public class StoreContextSeed
{
    public static async Task SeedAsync(StoreContext context, UserManager<AppUser> userManager)
    {
        // 1. สร้างบัญชี Admin เริ่มต้น (ถ้ายังไม่มีในระบบ)
        if (!userManager.Users.Any(x => x.UserName == "admin@email.com"))
        {
            var user = new AppUser
            {
                UserName = "admin@email.com",
                Email = "admin@email.com"
            };

            await userManager.CreateAsync(user, "<admin password>");
            await userManager.AddToRoleAsync(user, "Admin");
        }

        // โค้ดส่วนอื่นลบทิ้งหมดแล้ว คลีน 100% ครับ!
    }
}