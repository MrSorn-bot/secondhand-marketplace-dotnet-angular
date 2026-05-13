using Core.Entities; // 1. ต้องเพิ่มบรรทัดนี้
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore; // 1. ต้องเพิ่มบรรทัดนี้ เพื่อให้ใช้ .Include ได้
using System.Security.Authentication;
using System.Security.Claims;

namespace API.Extensions;

public static class ClaimsPrincipleExtensions
{
    public static async Task<AppUser> GetUserByEmail(this UserManager<AppUser> userManager, ClaimsPrincipal user)
    {
        var userToReturn = await userManager.Users.FirstOrDefaultAsync(x =>
            x.Email == user.GetEmail());

        if (userToReturn == null) throw new AuthenticationException("User not found");

        return userToReturn;
    }

    // 2. เติมคำว่า Async ต่อท้ายชื่อตรงนี้
    public static async Task<AppUser> GetUserByEmailWithAddress(this UserManager<AppUser> userManager, ClaimsPrincipal user)
    {
        var userToReturn = await userManager.Users
            .Include(x => x.Address) // 3. เปลี่ยนตรงนี้เป็น x.Address
            .FirstOrDefaultAsync(x => x.Email == user.GetEmail());

        if (userToReturn == null) throw new AuthenticationException("User not found");

        return userToReturn;
    }

    public static string GetEmail(this ClaimsPrincipal user)
    {
        var email = user.FindFirstValue(ClaimTypes.Email)
            ?? throw new AuthenticationException("Email claim not found");
        return email;
    }
}