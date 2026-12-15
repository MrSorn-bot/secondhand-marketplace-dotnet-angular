using Core.Entities;
using Microsoft.AspNetCore.Identity;
using Microsoft.Extensions.Logging;
using System.IO; // ⭐️ อย่าลืม using System.IO;
using System.Reflection;
using System.Text;
using System.Text.Json;

namespace Infrastructure.Data;

public class StoreContextSeed
{
    public static async Task SeedAsync(StoreContext context, UserManager<AppUser> userManager, ILoggerFactory loggerFactory, string? adminPassword = null)
    {
        // 1. สร้างบัญชี Admin เริ่มต้น (ถ้ายังไม่มีในระบบ)
        // รหัสผ่าน admin มาจาก SeedAdmin:Password ใน appsettings.Secrets.json
        if (!string.IsNullOrWhiteSpace(adminPassword) && !userManager.Users.Any(x => x.UserName == "admin@email.com"))
        {
            var user = new AppUser
            {
                UserName = "admin@email.com",
                Email = "admin@email.com",
                FullName = "Admin SecondHand",
            };

            await userManager.CreateAsync(user, adminPassword);
            await userManager.AddToRoleAsync(user, "Admin");
        }

        try
        {
            if (!context.ThaiAddresses.Any())
            {
                // ⭐️ เปลี่ยนวิธีหา Path ใหม่ ให้มันหาจากโฟลเดอร์ที่แอปกำลังรันอยู่ ณ วินาทีนั้น (ใช้ได้ทั้ง Local และบนเซิร์ฟเวอร์)
                var basePath = AppContext.BaseDirectory;
                var path = Path.Combine(basePath, "Data", "SeedData", "raw_database.json");

                if (File.Exists(path))
                {
                    var addressData = await File.ReadAllTextAsync(path, Encoding.Unicode);

                    var options = new JsonSerializerOptions { PropertyNameCaseInsensitive = true };
                    var rawAddresses = JsonSerializer.Deserialize<List<RawAddressDto>>(addressData, options);

                    if (rawAddresses != null && rawAddresses.Count > 0)
                    {
                        var thaiAddresses = new List<ThaiAddress>();

                        foreach (var item in rawAddresses)
                        {
                            var isBkk = item.province == "กรุงเทพมหานคร";

                            var formattedDistrict = item.amphoe;
                            if (!string.IsNullOrEmpty(formattedDistrict) &&
                                !formattedDistrict.StartsWith("เขต") && !formattedDistrict.StartsWith("อำเภอ") && !formattedDistrict.StartsWith("กิ่งอำเภอ"))
                            {
                                formattedDistrict = (isBkk ? "เขต" : "อำเภอ") + formattedDistrict;
                            }

                            var formattedSubDistrict = item.district;
                            if (!string.IsNullOrEmpty(formattedSubDistrict) &&
                                !formattedSubDistrict.StartsWith("แขวง") && !formattedSubDistrict.StartsWith("ตำบล"))
                            {
                                formattedSubDistrict = (isBkk ? "แขวง" : "ตำบล") + formattedSubDistrict;
                            }

                            thaiAddresses.Add(new ThaiAddress
                            {
                                Province = item.province ?? "",
                                District = formattedDistrict ?? "",
                                SubDistrict = formattedSubDistrict ?? "",
                                ZipCode = item.zipcode.ToString()
                            });
                        }

                        context.ThaiAddresses.AddRange(thaiAddresses);
                        await context.SaveChangesAsync();
                    }
                }
                else
                {
                    // ⭐️ เพิ่ม Log ให้ชัดเจนขึ้น จะได้รู้ว่ามันไปหาไฟล์ที่ไหนแล้วไม่เจอ
                    var logger = loggerFactory.CreateLogger<StoreContextSeed>();
                    logger.LogWarning($"[Seed Error] หาไฟล์ JSON ไม่เจอ! ระบบพยายามค้นหาที่ Path: {path}");
                }
            }
        }
        catch (Exception ex)
        {
            var logger = loggerFactory.CreateLogger<StoreContextSeed>();
            logger.LogError(ex, "เกิดข้อผิดพลาดในการอ่านไฟล์หรือบันทึกลง Database");
        }
    }




    // คลาสที่เรารอรับค่าใน C#
    private class RawAddressDto
    {
        public string province { get; set; } // ตรงกับ "แม่ฮ่องสอน"
        public string amphoe { get; set; }   // ตรงกับ "แม่สะเรียง"
        public string district { get; set; } // ตรงกับ "แม่สะเรียง" / "แม่เหาะ"
        public int zipcode { get; set; }
    }
}



