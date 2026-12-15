using QuestPDF.Fluent;
using QuestPDF.Helpers;
using QuestPDF.Infrastructure;
using ZXing;
using ZXing.Common;
using ZXing.SkiaSharp;
using SkiaSharp;
using System.IO;
using Core.Entities.OrderAggregate;
using Microsoft.Extensions.Configuration;

public class PdfService(IConfiguration config)
{
    // URL สาธารณะของเว็บ (รวม path base) สำหรับ QR Code ตั้งใน appsettings: App:PublicBaseUrl
    private readonly string _publicBaseUrl = (config["App:PublicBaseUrl"] ?? "http://localhost:5001").TrimEnd('/');

    // ⭐️ เพิ่ม parameter width และ height เพื่อให้ควบคุมขนาด Barcode/QR ได้อิสระ
    private byte[] GenerateBarcodeImage(string content, BarcodeFormat format, int width, int height)
    {
        var writer = new BarcodeWriter
        {
            Format = format,
            Options = new EncodingOptions
            {
                Width = width,
                Height = height,
                Margin = 0 // เอาขอบขาวออก เพื่อให้เราจัด Padding ใน QuestPDF ได้สวยกว่า
            }
        };

        using var bitmap = writer.Write(content);
        using var image = SKImage.FromBitmap(bitmap);
        using var data = image.Encode(SKEncodedImageFormat.Png, 100);
        return data.ToArray();
    }

    public byte[] GenerateShippingLabel(Order order)
    {
        QuestPDF.Settings.License = LicenseType.Community;

        return Document.Create(container =>
        {
            container.Page(page =>
            {
                page.Size(PageSizes.A6); // ขนาด A6 มาตรฐานใบปะหน้า
                page.Margin(15);
                page.PageColor(Colors.White);

                page.Content().Column(column =>
                {
                    column.Spacing(10); // ระยะห่างระหว่างแต่ละส่วน

                    // ==========================================
                    // 1. ส่วนหัว (Header)
                    // ==========================================
                    column.Item().Row(row =>
                    {
                        row.RelativeItem().Column(c =>
                        {
                            c.Item().Text("SECONDHAND SHOP").FontSize(16).Bold().FontColor(Colors.Blue.Darken2);
                            c.Item().Text("ใบปะหน้าพัสดุ (Shipping Label)").FontSize(10).FontColor(Colors.Grey.Darken2);
                        });
                        row.ConstantItem(60).AlignRight().Text($"#{order.Id}").FontSize(16).Bold();
                    });

                    // เส้นคั่นบางๆ
                    column.Item().LineHorizontal(1).LineColor(Colors.Grey.Lighten2);

                    // ==========================================
                    // 2. ข้อมูลผู้รับ (กล่องเน้นสีเทาอ่อน)
                    // ==========================================
                    column.Item()
                        .Background(Colors.Grey.Lighten4) // พื้นหลังสีเทาอ่อน
                        .Border(1).BorderColor(Colors.Grey.Lighten2)
                        .Padding(10)
                        .Column(c =>
                        {
                            c.Item().Text("ส่งถึง (TO):").FontSize(10).FontColor(Colors.Grey.Darken2).SemiBold();
                            c.Item().Text(order.ShippingAddress.ReceiverName).FontSize(14).Bold();

                            c.Item().PaddingTop(2).Text($"{order.ShippingAddress.AddressLine} ต.{order.ShippingAddress.SubDistrict} อ.{order.ShippingAddress.District}").FontSize(11);
                            c.Item().Text($"จ.{order.ShippingAddress.Province} {order.ShippingAddress.PostalCode}").FontSize(12).Bold();

                            c.Item().PaddingTop(4).Text($"เบอร์โทร: {order.ShippingAddress.PhoneNumber}").FontSize(11).SemiBold();
                        });

                    // ==========================================
                    // 3. Barcode สำหรับสแกนรหัสพัสดุ
                    // ==========================================
                    column.Item().PaddingTop(5).AlignCenter().Column(c =>
                    {
                        // กว้าง 400, สูง 70 (บาร์โค้ดแท่งจะเตี้ยลงและสวยขึ้น)
                        var barcodeImage = GenerateBarcodeImage(order.TrackingNumber ?? "000000", BarcodeFormat.CODE_128, 400, 70);

                        c.Item().Height(60).AlignCenter().Image(barcodeImage);
                        c.Item().Text($"TRACKING: {order.TrackingNumber ?? "รอจัดส่ง"}").FontSize(12).Bold().AlignCenter().LetterSpacing(0.05f);
                    });

                    // เส้นประ (Dashed Line) คั่นก่อนถึงส่วนของพนักงาน
                    column.Item().PaddingVertical(5).LineHorizontal(1).LineColor(Colors.Grey.Medium);
                    // ==========================================
                    // 4. ส่วนสำหรับพนักงานขนส่ง (มี QR Code ใหญ่ๆ)
                    // ==========================================
                    column.Item().Row(row =>
                    {
                        var scanUrl = $"{_publicBaseUrl}/api/orders/qr-scan/{order.TrackingNumber ?? "000000"}";

                        // QR Code ขนาด 150x150 (ใหญ่และสแกนง่ายขึ้นมาก)
                        var qrImage = GenerateBarcodeImage(scanUrl, BarcodeFormat.QR_CODE, 150, 150);

                        row.ConstantItem(85).Image(qrImage); // เพิ่มพื้นที่ฝั่งซ้ายเป็น 85

                        row.RelativeItem().PaddingLeft(10).AlignMiddle().Column(c =>
                        {
                            c.Item().Text("วันที่สั่งซื้อ:").FontSize(9).FontColor(Colors.Grey.Darken2);
                            c.Item().Text($"{order.CreatedAt:dd/MM/yyyy HH:mm}").FontSize(10).Bold();

                            c.Item().PaddingTop(8).Text("สำหรับพนักงานขนส่ง:").FontSize(10).Bold().FontColor(Colors.Red.Medium);
                            c.Item().Text("สแกน QR โค้ดด้านซ้ายมือ").FontSize(9);
                            c.Item().Text("เพื่อเปลี่ยนสถานะเป็น 'จัดส่งแล้ว'").FontSize(9);
                        });
                    });

                });
            });
        }).GeneratePdf();
    }
}