using Core.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Logging;
using System.IO; // ⭐️ อย่าลืม using System.IO;
using System.Reflection;
using System.Text.Json;

namespace Infrastructure.Data;

public class StoreContextSeed
{
    public static async Task SeedAsync(StoreContext context, UserManager<AppUser> userManager, ILoggerFactory loggerFactory)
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

        try
        {
            // เช็คก่อนว่ามีข้อมูลในตารางหรือยัง ถ้ายังไม่มีถึงจะทำงาน
            if (!context.ThaiAddresses.Any())
            {
                // 1. อ่านไฟล์ JSON (แก้ Path ให้ตรงกับโฟลเดอร์ที่คุณเอาไฟล์ไปวาง)
                var addressData = File.ReadAllText("../Infrastructure/Data/SeedData/raw_database.json");

                // 2. แปลง JSON เป็น Object (ใช้ Class ชั่วคราวรับค่า เพราะชื่อ key ไม่ตรงกัน)
                var rawAddresses = JsonSerializer.Deserialize<List<RawAddressDto>>(addressData);

                var thaiAddresses = new List<ThaiAddress>();

                // 3. วนลูปและจัดฟอร์แมตคำว่า เขต/แขวง
                foreach (var item in rawAddresses)
                {
                    var isBkk = item.province == "กรุงเทพมหานคร";

                    // จัดรูปแบบอำเภอ
                    var formattedDistrict = item.amphoe;
                    if (!formattedDistrict.StartsWith("เขต") && !formattedDistrict.StartsWith("อำเภอ") && !formattedDistrict.StartsWith("กิ่งอำเภอ"))
                    {
                        formattedDistrict = (isBkk ? "เขต" : "อำเภอ") + formattedDistrict;
                    }

                    // จัดรูปแบบตำบล
                    var formattedSubDistrict = item.district;
                    if (!formattedSubDistrict.StartsWith("แขวง") && !formattedSubDistrict.StartsWith("ตำบล"))
                    {
                        formattedSubDistrict = (isBkk ? "แขวง" : "ตำบล") + formattedSubDistrict;
                    }

                    thaiAddresses.Add(new ThaiAddress
                    {
                        Province = item.province,
                        District = formattedDistrict,
                        SubDistrict = formattedSubDistrict,
                        ZipCode = item.zipcode?.ToString() ?? ""
                    });
                }

                // 4. บันทึกลงฐานข้อมูลทีเดียว (Insert Batch)
                context.ThaiAddresses.AddRange(thaiAddresses);
                await context.SaveChangesAsync();
            }
        }
        catch (Exception ex)
        {
            var logger = loggerFactory.CreateLogger<StoreContextSeed>();
            logger.LogError(ex.Message);
        }
    }

    // คลาสชั่วคราวสำหรับรับค่าจาก JSON ต้นฉบับ
    private class RawAddressDto
    {
        public string province { get; set; }
        public string amphoe { get; set; }
        public string district { get; set; }
        public object zipcode { get; set; } // ใช้ object เพราะบางอันเป็น string บางอันเป็น int
    }
}



