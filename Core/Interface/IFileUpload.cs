using System;
using System.Collections.Generic;
using System.Linq;
using Microsoft.AspNetCore.Http;
using System.Text;
using System.Threading.Tasks;

namespace Core.Interface
{
    public interface IFileUpload
    {
        Task<string> UploadFile(IFormFile file, string folderPath);
        bool DeleteFile(string filePath);
    }
}
