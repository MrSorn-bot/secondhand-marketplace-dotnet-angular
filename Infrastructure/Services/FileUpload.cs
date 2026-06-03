using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Hosting;
using Core.Interface;
using System.IO;

namespace Infrastructure.Services
{
    public class FileUpload : IFileUpload
    {
        private readonly IWebHostEnvironment _webHostEnvironment;

        public FileUpload(IWebHostEnvironment webHostEnvironment)
        {
            _webHostEnvironment = webHostEnvironment;
        }

        public async Task<string> UploadFile(IFormFile file, string folderPath)
        {
            var fileExtension = Path.GetExtension(file.FileName);
            var fileName = Guid.NewGuid().ToString() + fileExtension;

            var webRootPath = _webHostEnvironment.WebRootPath;
            if (string.IsNullOrWhiteSpace(webRootPath))
            {
                webRootPath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot");
            }

            // ⭐️ 1. ดักจับปัญหา: ตัดเครื่องหมาย / หรือ \ ตัวหน้าสุดออกก่อนเสมอ
            // ป้องกัน Path.Combine มองว่าเป็น Absolute Path แล้วเตะ wwwroot ทิ้ง
            var safeFolderPath = folderPath.TrimStart('/', '\\');

            var folderDirectory = Path.Combine(webRootPath, safeFolderPath);

            if (!Directory.Exists(folderDirectory))
            {
                Directory.CreateDirectory(folderDirectory);
            }

            // บันทึกไฟล์ลงดิสก์
            var filePath = Path.Combine(folderDirectory, fileName);
            await using FileStream fs = new FileStream(filePath, FileMode.Create);
            await file.OpenReadStream().CopyToAsync(fs);

            // แปลง \ เป็น / สำหรับบันทึกลง Database
            var webPath = safeFolderPath.Replace(@"\", "/");

            // เติมเครื่องหมาย / ไว้ข้างหน้าสุด เพื่อให้เป็น Path รูปภาพที่สมบูรณ์
            var fullPath = $"/{webPath}/{fileName}";

            return fullPath;
        }

        public bool DeleteFile(string filePath)
        {
            var webRootPath = _webHostEnvironment.WebRootPath ?? Path.Combine(Directory.GetCurrentDirectory(), "wwwroot");

            // ⭐️ 2. ดักปัญหาตอนลบไฟล์เช่นเดียวกัน
            var localPath = filePath.Replace("/", @"\").TrimStart('\\', '/');

            var fullPath = Path.Combine(webRootPath, localPath);

            if (File.Exists(fullPath))
            {
                File.Delete(fullPath);
                return true;
            }
            return false;
        }
    }
}