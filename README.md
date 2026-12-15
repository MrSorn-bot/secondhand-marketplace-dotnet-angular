# ตลาดซื้อขายสินค้ามือสอง (Angular + ASP.NET Core)

เว็บตลาดซื้อขายสินค้ามือสอง ผู้ใช้เปิดร้านของตัวเอง ลงขายสินค้า มีตะกร้าและชำระเงินผ่าน Stripe แชทเรียลไทม์ระหว่างผู้ซื้อและผู้ขาย แลกเปลี่ยนสินค้า และรีวิว

| โฟลเดอร์ | ส่วน | เทคโนโลยี |
|---|---|---|
| [`client/`](client) | Frontend | Angular · TypeScript · Tailwind CSS |
| [`API/`](API) | Web API | ASP.NET Core 9 · SignalR · Stripe · QuestPDF |
| [`Core/`](Core) · [`Infrastructure/`](Infrastructure) | Domain และ Data | EF Core · SQL Server |

## วิธีรัน

### API

```bash
cd API
# คัดลอก appsettings.Secrets.example.json เป็น appsettings.Secrets.json แล้วใส่ connection string และ Stripe keys
dotnet ef database update -p ../Infrastructure -s .
dotnet run
```

### Web

```bash
cd client
npm install
npm start          # ng serve ใช้ HTTPS: สร้างใบรับรองไว้ที่ client/ssl/localhost.pem และ localhost-key.pem (เช่น mkcert localhost)
```

`npm run build` จะ build ลง `API/wwwroot/myshop` เพื่อให้ API เสิร์ฟหน้าเว็บ
