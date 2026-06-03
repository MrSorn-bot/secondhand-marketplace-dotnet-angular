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
    public static async Task SeedAsync(StoreContext context, UserManager<AppUser> userManager, ILoggerFactory loggerFactory)
    {
        // 1. สร้างบัญชี Admin เริ่มต้น (ถ้ายังไม่มีในระบบ)
        if (!userManager.Users.Any(x => x.UserName == "admin@email.com"))
        {
            var user = new AppUser
            {
                UserName = "admin@email.com",
                Email = "admin@email.com",
                FullName = "Admin SecondHand",
            };

            await userManager.CreateAsync(user, "<admin password>");
            await userManager.AddToRoleAsync(user, "Admin");
        }

        try
        {
            // ⭐️ 1. ดึง Path หลักด้วยวิธีของคุณศรราม
            var path = Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location);

          
            if (!context.ThaiAddresses.Any())
            {
                // ⭐️ อ่านไฟล์จาก Path เดียวกัน
                var addressData = await File.ReadAllTextAsync(path + @"/Data/SeedData/raw_database.json", Encoding.UTF8);

                // ใช้ Class ชั่วคราวรับค่า (รับค่าเสร็จค่อยแปลงลง DB)
                var rawAddresses = JsonSerializer.Deserialize<List<RawAddressDto>>(addressData);

                if (rawAddresses != null)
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
                    await context.SaveChangesAsync(); // เซฟ 7,000 กว่ารายการลง DB ทีเดียว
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



