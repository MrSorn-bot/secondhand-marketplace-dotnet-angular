using API.DTOs;
using API.Extensions;
using Core.Entities;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using System.Security.Claims;
using System.Linq; // ⭐️ เพิ่ม Linq สำหรับจัดการ List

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
    // ⭐️ เพิ่ม API สำหรับแก้ไขชื่อและเบอร์โทร (ใส่ไว้ใน AccountController)
    [Authorize]
    [HttpPut("profile")]
    public async Task<ActionResult> UpdateUserProfile([FromBody] RegisterDto updateDto)
    {
        var user = await signInManager.UserManager.FindByEmailAsync(User.FindFirstValue(ClaimTypes.Email));
        if (user == null) return Unauthorized();

        user.FullName = updateDto.FullName;
        user.PhoneNumber = updateDto.PhoneNumber;
        // หมายเหตุ: ใช้ RegisterDto มารับค่าชั่วคราวได้เลย จะได้ไม่ต้องสร้าง Dto ใหม่ให้วุ่นวาย

        var result = await signInManager.UserManager.UpdateAsync(user);
        if (result.Succeeded) return Ok(new { message = "อัปเดตข้อมูลส่วนตัวสำเร็จ" });

        return BadRequest("เกิดข้อผิดพลาดในการอัปเดตข้อมูล");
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

        var roles = await signInManager.UserManager.GetRolesAsync(user);

        return Ok(new
        {
            user.Id,
            user.FullName,
            user.Email,
            user.PhoneNumber,
            user.Status,
            // ⭐️ วนลูปแปลง Address แต่ละตัวใน List ให้เป็น Dto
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

        // 1. ถ้า User ยังไม่เคยมีที่อยู่เลย (List เป็น null) ให้สร้าง List เปล่ารอไว้ก่อน
        user.Addresses ??= new List<Address>();

        // 2. ค้นหาว่ามีที่อยู่นี้ในระบบหรือยัง (หาจาก Id ที่ส่งมา)
        var existingAddress = user.Addresses.FirstOrDefault(a => a.Id == addressDto.Id && addressDto.Id != 0);

        if (existingAddress == null)
        {
            // 3. กรณีไม่เจอ (หรือ Id เป็น 0) แปลว่า "สร้างที่อยู่ใหม่"
            var newAddress = addressDto.ToEntity();
            user.Addresses.Add(newAddress); // จับยัดลง List

            // ชี้ตัวแปรให้ตรงกัน เพื่อเตรียม Return ค่ากลับไป
            existingAddress = newAddress;
        }
        else
        {
            // 4. กรณีเจอ แปลว่า "อัปเดตที่อยู่เดิม"
            existingAddress.UpdateFromDto(addressDto);
        }

        var result = await signInManager.UserManager.UpdateAsync(user);

        if (!result.Succeeded) return BadRequest("เกิดข้อผิดพลาดในการบันทึกที่อยู่");

        // 5. ส่งเฉพาะที่อยู่ที่เพิ่งทำรายการเสร็จกลับไปให้หน้าบ้าน
        return Ok(existingAddress.ToDto());
    }
}