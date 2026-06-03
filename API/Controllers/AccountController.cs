using API.DTOs;
using API.Extensions;
using Core.Entities;
using Core.Interface;
using Core.Interfaces; // ⭐️ อย่าลืม using IFileUpload
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using System.Linq;
using System.Security.Claims;

namespace API.Controllers;

// ⭐️ 1. ฉีด IFileUpload เข้ามาใน Constructor
public class AccountController(SignInManager<AppUser> signInManager, IFileUpload fileUpload) : BaseApiController
{
    [HttpPost("register")]
    public async Task<ActionResult> Register(RegisterDto registerDto)
    {
        var user = new AppUser
        {
            FullName = registerDto.FullName,
            UserName = registerDto.Email,
            Email = registerDto.Email,
            PhoneNumber = registerDto.PhoneNumber
        };

        var result = await signInManager.UserManager.CreateAsync(user, registerDto.Password);

        if (!result.Succeeded)
        {
            foreach (var error in result.Errors)
            {
                ModelState.AddModelError(error.Code, error.Description);
            }
            return ValidationProblem();
        }

        var roleResult = await signInManager.UserManager.AddToRoleAsync(user, "Customer");

        if (!roleResult.Succeeded)
        {
            foreach (var error in roleResult.Errors)
            {
                ModelState.AddModelError(error.Code, error.Description);
            }
            return ValidationProblem();
        }

        return Ok();
    }

    [Authorize]
    [HttpPut("profile")]
    // ⭐️ 2. เปลี่ยนมารับค่าด้วย [FromForm] และใช้ UserProfileUpdateDto
    public async Task<ActionResult> UpdateUserProfile([FromForm] UserProfileUpdateDto updateDto)
    {
        var user = await signInManager.UserManager.FindByEmailAsync(User.FindFirstValue(ClaimTypes.Email));
        if (user == null) return Unauthorized();

        user.FullName = updateDto.FullName;
        user.PhoneNumber = updateDto.PhoneNumber;

        // ⭐️ 3. เช็คและอัปโหลดรูปลงโฟลเดอร์ images/users
        if (updateDto.ProfilePicture != null && updateDto.ProfilePicture.Length > 0)
        {
            user.ProfilePictureUrl = await fileUpload.UploadFile(updateDto.ProfilePicture, @"images\users");
        }

        var result = await signInManager.UserManager.UpdateAsync(user);
        if (result.Succeeded)
        {
            // ส่ง URL รูปกลับไปให้หน้าบ้านอัปเดต UI ได้ทันที
            return Ok(new
            {
                message = "อัปเดตข้อมูลส่วนตัวสำเร็จ",
                profilePictureUrl = user.ProfilePictureUrl
            });
        }

        return BadRequest("เกิดข้อผิดพลาดในการอัปเดตข้อมูล");
    }

    [Authorize]
    [HttpPost("logout")]
    public async Task<ActionResult> Logout()
    {
        await signInManager.SignOutAsync();
        return NoContent();
    }
    // ⭐️ เพิ่มฟังก์ชันนี้ลงใน AccountController
   
    [HttpGet("user-info")]
    public async Task<ActionResult> GetUserInfo()
    {
        if (User.Identity?.IsAuthenticated == false) return NoContent();

        var user = await signInManager.UserManager.GetUserByEmailWithAddress(User);
        if (user == null) return Unauthorized();

        var roles = await signInManager.UserManager.GetRolesAsync(user);

        return Ok(new
        {
            user.Id,
            user.FullName,
            user.Email,
            user.PhoneNumber,

            // ⭐️ แก้ตรงนี้: แปลงเป็น String จะได้ส่งคำว่า "Active" หรือ "Suspended" กลับไป
            Status = user.Status.ToString(),

            user.ProfilePictureUrl,
            Addresses = user.Addresses?.Select(a => a.ToDto()).ToList(),
            Roles = roles
        });
    }

    [HttpGet("auth-status")]
    public ActionResult GetAuthState()
    {
        return Ok(new
        {
            IsAuthenticated = User.Identity?.IsAuthenticated ?? false
        });
    }

    [Authorize]
    [HttpPost("address")]
    public async Task<ActionResult<AddressDto>> CreateOrUpdateAddress(AddressDto addressDto)
    {
        var user = await signInManager.UserManager.GetUserByEmailWithAddress(User);
        if (user == null) return Unauthorized();

        user.Addresses ??= new List<Address>();
        var existingAddress = user.Addresses.FirstOrDefault(a => a.Id == addressDto.Id && addressDto.Id != 0);

        if (existingAddress == null)
        {
            var newAddress = addressDto.ToEntity();
            user.Addresses.Add(newAddress);
            existingAddress = newAddress;
        }
        else
        {
            existingAddress.UpdateFromDto(addressDto);
        }

        var result = await signInManager.UserManager.UpdateAsync(user);

        if (!result.Succeeded) return BadRequest("เกิดข้อผิดพลาดในการบันทึกที่อยู่");

        return Ok(existingAddress.ToDto());
    }
}