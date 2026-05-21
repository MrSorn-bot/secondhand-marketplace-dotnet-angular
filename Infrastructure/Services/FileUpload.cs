using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Hosting;
using Core.Interface;

namespace Infrastructure.Services
{
    public class FileUpload : IFileUpload
    {
        private readonly IWebHostEnvironment _webHostEnvironment;

        public FileUpload(IWebHostEnvironment webHostEnvironment)
        {
            _webHostEnvironment = webHostEnvironment;
        }

        // ⭐️ 1. รับ folderPath เข้ามาเป็นพารามิเตอร์
        public async Task<string> UploadFile(IFormFile file, string folderPath)
        {
            // สร้างชื่อไฟล์
            var fileExtension = Path.GetExtension(file.FileName);
            var fileName = Guid.NewGuid().ToString() + fileExtension;

            // ⭐️ 2. ใช้ folderPath ที่ส่งเข้ามาแทน SD.ImgPath
            var folderDirectory = $"{_webHostEnvironment.WebRootPath}{folderPath}";

            if (!Directory.Exists(folderDirectory))
            {
                Directory.CreateDirectory(folderDirectory);
            }

            // บันทึกไฟล์ลงดิสก์
            var filePath = Path.Combine(folderDirectory, fileName);
            await using FileStream fs = new FileStream(filePath, FileMode.Create);
            await file.OpenReadStream().CopyToAsync(fs);

            // ⭐️ 3. แปลง \ เป็น / สำหรับบันทึกลง Database
            var webPath = folderPath.Replace(@"\", "/");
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