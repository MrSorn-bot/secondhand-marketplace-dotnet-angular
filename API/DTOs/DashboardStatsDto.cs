namespace API.DTOs
{
    public class DashboardStatsDto
    {
        public decimal TotalSalesVolume { get; set; }
        public int TotalOrders { get; set; }
        public int SuccessfulExchanges { get; set; }
        public int TotalExchanges { get; set; }

        // ข้อมูล 3 ตัวใหม่ที่ Frontend รอรับ
        public decimal TotalRefunds { get; set; }
        public int NewShops { get; set; }
        public int NewUsers { get; set; }
    }
}