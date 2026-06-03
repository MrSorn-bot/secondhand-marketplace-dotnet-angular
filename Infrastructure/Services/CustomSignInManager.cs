using Core.Entities;
using Core.Entities.Enum;
using Microsoft.AspNetCore.Authentication;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Logging;
using Microsoft.Extensions.Options;

namespace API.Services; // ⭐️ เปลี่ยน namespace ให้ตรงกับโปรเจกต์คุณ

public class CustomSignInManager : SignInManager<AppUser>
{
    public CustomSignInManager(
        UserManager<AppUser> userManager,
        IHttpContextAccessor contextAccessor,
        IUserClaimsPrincipalFactory<AppUser> claimsFactory,
        IOptions<IdentityOptions> optionsAccessor,
        ILogger<SignInManager<AppUser>> logger,
        IAuthenticationSchemeProvider schemes,
        IUserConfirmation<AppUser> confirmation)
        : base(userManager, contextAccessor, claimsFactory, optionsAccessor, logger, schemes, confirmation)
    {
    }

    // ⭐️ ฟังก์ชันนี้จะถูก MapIdentityApi เรียกใช้ "ก่อน" ที่จะอนุญาตให้ล็อกอินเสมอ
    public override async Task<bool> CanSignInAsync(AppUser user)
    {
        // 1. ตรวจสอบสถานะว่าโดนระงับหรือไม่
        if (user.Status == UserStatus.Suspended)
        {
            return false; // ไม่อนุญาตให้ล็อกอิน (Identity จะคืนค่า 401 ทันที)
        }

        // 2. ถ้าไม่โดนระงับ ให้ทำงานตามปกติของ Identity
        return await base.CanSignInAsync(user);
    }
}