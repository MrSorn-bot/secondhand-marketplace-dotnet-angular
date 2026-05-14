using API.DTOs;
using API.Extensions; // <--- ต้องเพิ่มบรรทัดนี้เพื่อให้หายแดง
using Core.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;

namespace API.Controllers;

public class AccountController(SignInManager<AppUser> signInManager) : BaseApiController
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

        // 1. สร้างบัญชีผู้ใช้
        var result = await signInManager.UserManager.CreateAsync(user, registerDto.Password);

        if (!result.Succeeded)
        {
            foreach (var error in result.Errors)
            {
                ModelState.AddModelError(error.Code, error.Description);
            }

            return ValidationProblem();
        }

        // ⭐️ 2. เพิ่มโค้ดส่วนนี้: มอบหมาย Role "Customer" ให้กับผู้ใช้ที่เพิ่งสร้างสำเร็จ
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
    [HttpPost("logout")]
    public async Task<ActionResult> Logout()
    {
        await signInManager.SignOutAsync();
        return NoContent();
    }

    [HttpGet("user-info")]
    public async Task<ActionResult> GetUserInfo()
    {
        if (User.Identity?.IsAuthenticated == false) return NoContent();

        var user = await signInManager.UserManager.GetUserByEmailWithAddress(User);

        if (user == null) return Unauthorized();

        // ⭐️ 1. เพิ่มบรรทัดนี้: ดึง Role "ทั้งหมด" ของ User จากฐานข้อมูล (จะได้เป็น Array)
        var roles = await signInManager.UserManager.GetRolesAsync(user);

        return Ok(new
        {
            user.FullName,
            user.Email,
            user.PhoneNumber,
            user.Status,
            Address = user.Address?.ToDto(),
            Roles = roles // ⭐️ 2. เปลี่ยนมาส่งตัวแปร roles ที่เป็น Array กลับไปแทน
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

        if (user.Address == null) // เปลี่ยนเป็น user.Address
        {
            user.Address = addressDto.ToEntity(); // เปลี่ยนเป็น user.Address
        }
        else
        {
            user.Address.UpdateFromDto(addressDto); // เปลี่ยนเป็น user.Address
        }

        var result = await signInManager.UserManager.UpdateAsync(user);

        if (!result.Succeeded) return BadRequest("เกิดข้อผิดพลาดในการอัปเดตที่อยู่");

        return Ok(user.Address.ToDto()); // เปลี่ยนเป็น user.Address
    }
}