// ไฟล์: Core/Entities/ThaiAddress.cs
using System;

namespace Core.Entities
{
    public class ThaiAddress : BaseEntity
    {
        public string Province { get; set; }
        public string District { get; set; }     // อำเภอ/เขต
        public string SubDistrict { get; set; }  // ตำบล/แขวง
        public string ZipCode { get; set; }
    }
}