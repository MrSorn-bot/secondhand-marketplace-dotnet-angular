using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Hosting; // ⭐️ 1. เพิ่มตัวนี้ เพื่อแก้บัค IWebHostEnvironment
using Core.Interface;
using Core.Utility; // ⭐️ 2. เพิ่มตัวนี้ เพื่อดึงคลาส SD มาใช้งาน (ปรับ path ให้ตรงกับที่คุณสร้างนะ)
using System;
using System.IO; // ⭐️ เพิ่มตัวนี้สำหรับ Path และ File
using System.Threading.Tasks;

namespace Infrastructure.Services
{
    public class FileUpload : IFileUpload
    {
        private readonly IWebHostEnvironment _webHostEnvironment;

        public FileUpload(IWebHostEnvironment webHostEnvironment)
        {
            _webHostEnvironment = webHostEnvironment;
        }

        public async Task<string> UploadFile(IFormFile file)
        {
            //สร้างชื่อไฟล์
            var fileExtension = Path.GetExtension(file.FileName);
            var fileName = Guid.NewGuid().ToString() + fileExtension;

            //โฟลเดอร์จัดเก็บ
            var folderDirectory = $"{_webHostEnvironment.WebRootPath}{SD.ImgPath}";

            if (!Directory.Exists(folderDirectory))
            {
                Directory.CreateDirectory(folderDirectory);
            }

            //บันทึกไฟล์ลงดิสก์
            var filePath = Path.Combine(folderDirectory, fileName);
            await using FileStream fs = new FileStream(filePath, FileMode.Create);
            await file.OpenReadStream().CopyToAsync(fs);

            //ชื่อไฟล์สำหรับบันทึกลง Database (ใช้ / เพื่อให้เป็น URL ที่ถูกต้องบนเว็บ)
            // 💡 ทริค: แปลง \ เป็น / เผื่อเซิร์ฟเวอร์บางตัวมีปัญหากับ Path ของ Windows
            var webPath = SD.ImgPath.Replace(@"\", "/");
            var fullPath = $"{webPath}/{fileName}";

            return fullPath;
        }

        public bool DeleteFile(string filePath)
        {
            // แปลง URL กลับเป็น Path ของเครื่องคอมก่อนลบ
            var localPath = filePath.Replace("/", @"\");
            var fullPath = _webHostEnvironment.WebRootPath + localPath;

            if (File.Exists(fullPath))
            {
                File.Delete(fullPath);
                return true;
            }
            return false;
        }
    }
}