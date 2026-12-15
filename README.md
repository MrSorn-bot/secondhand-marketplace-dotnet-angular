# ตลาดซื้อขายสินค้ามือสอง (Angular + ASP.NET Core)

เว็บตลาดซื้อขายสินค้ามือสอง ผู้ใช้เปิดร้านของตัวเอง ลงขายสินค้า มีตะกร้าและชำระเงินผ่าน Stripe แชทเรียลไทม์ระหว่างผู้ซื้อและผู้ขาย แลกเปลี่ยนสินค้า และรีวิว

**เว็บที่ใช้งานจริง:** https://csprojects.kru.ac.th/cs67/angular/s16/SecondHandShop/ (ตั้ง path base, URL สาธารณะสำหรับ QR และ CORS ได้ใน `API/appsettings.json` หัวข้อ `App`)

| โฟลเดอร์ | ส่วน | เทคโนโลยี |
|---|---|---|
| [`client/`](client) | Frontend | Angular · TypeScript · Tailwind CSS |
| [`API/`](API) | Web API | ASP.NET Core 9 · SignalR · Stripe · QuestPDF |
| [`Core/`](Core) · [`Infrastructure/`](Infrastructure) | Domain และ Data | EF Core · SQL Server |

## ภาพหน้าจอ

| หน้าแรก | รวมสินค้า |
|---|---|
| ![หน้าแรก](docs/screenshots/01-home.png) | ![รวมสินค้า](docs/screenshots/02-products.png) |
| **รายละเอียดสินค้า** | **หน้าร้านค้า** |
| ![สินค้า](docs/screenshots/03-product-detail.png) | ![ร้านค้า](docs/screenshots/04-shop.png) |
| **แดชบอร์ดร้านค้า** | **จัดการสินค้าของร้าน** |
| ![แดชบอร์ดร้าน](docs/screenshots/05-seller-dashboard.png) | ![สินค้าของร้าน](docs/screenshots/06-seller-products.png) |
| **คำสั่งซื้อของร้าน** | **แดชบอร์ดผู้ดูแลระบบ** |
| ![คำสั่งซื้อ](docs/screenshots/07-seller-orders.png) | ![แอดมิน](docs/screenshots/08-admin-dashboard.png) |

<details>
<summary>ภาพเพิ่มเติม</summary>

| เข้าสู่ระบบ | จัดการร้านค้า (แอดมิน) | คำสั่งซื้อของผู้ซื้อ |
|---|---|---|
| ![เข้าสู่ระบบ](docs/screenshots/00-login.png) | ![ร้านค้า](docs/screenshots/09-admin-shops.png) | ![คำสั่งซื้อ](docs/screenshots/10-buyer-orders.png) |

</details>

> ภาพถ่ายจากการรันบนเครื่องด้วยข้อมูลตัวอย่าง (ร้านค้าและผู้ใช้สมมติ รูปสินค้าจาก [DummyJSON](https://dummyjson.com))

## วิธีใช้งาน

ผู้ใช้มี 3 บทบาท: **ผู้ซื้อ (Customer)**, **ผู้ขาย (Seller)** และ **ผู้ดูแลระบบ (Admin)**

**ผู้ซื้อ**
1. สมัครสมาชิกที่ **สมัครสมาชิกฟรี** แล้วเข้าสู่ระบบ
2. ค้นหาสินค้าจากหน้าแรกหรือ **สินค้าทั้งหมด** กรองตามหมวดหมู่ได้
3. เปิดดูสินค้าเพื่อเช็กสภาพ (%), ระยะเวลาใช้งาน, อุปกรณ์ครบกล่อง และราคาเทียบราคาเดิม
4. กด **เพิ่มลงตะกร้า** แล้วไปที่ตะกร้าเพื่อ **ชำระเงิน** ผ่าน Stripe (โหมดทดสอบ)
5. ติดตามสถานะได้ที่ **คำสั่งซื้อ** และรีวิวร้านหลังได้รับสินค้า
6. สินค้าที่ขึ้นป้าย **รับแลกเปลี่ยน** สามารถยื่นข้อเสนอแลกของได้ที่เมนู **แลกเปลี่ยน**
7. คุยกับผู้ขายแบบเรียลไทม์ได้จากไอคอนแชท

**ผู้ขาย**
1. เข้าสู่ระบบแล้วกด **เปิดร้าน** กรอกชื่อร้าน คำอธิบาย และที่อยู่ร้าน
2. ไปที่ **ร้านค้าของฉัน → จัดการสินค้า** เพื่อลงขายสินค้าพร้อมรูป สภาพสินค้า และเงื่อนไขการแลกเปลี่ยน
3. ดูยอดขายและสถานะคำสั่งซื้อที่ **แดชบอร์ดร้านค้า** พิมพ์รายงานเป็น PDF ได้
4. ที่ **จัดการคำสั่งซื้อ** อัปเดตสถานะการเตรียมพัสดุ ใส่เลขพัสดุ และพิมพ์ใบปะหน้า
5. ตอบรับหรือปฏิเสธข้อเสนอที่ **ข้อเสนอแลกเปลี่ยน**

**ผู้ดูแลระบบ**
1. บัญชี `admin@email.com` ถูกสร้างตอนเริ่มระบบ เมื่อกำหนด `SeedAdmin:Password` ใน `appsettings.Secrets.json`
2. ดูภาพรวมยอดขาย คำสั่งซื้อ และร้านใหม่ที่ **จัดการระบบ (Admin)** กรองตามช่วงวันที่ได้
3. ระงับหรือเปิดใช้งานผู้ใช้และร้านค้าที่ **จัดการผู้ใช้งาน** และ **จัดการร้านค้า**

## วิธีรัน

### 1. API (https://localhost:5000)

```bash
cd API
# คัดลอก appsettings.Secrets.example.json เป็น appsettings.Secrets.json
# แล้วใส่ connection string, Stripe keys และ SeedAdmin:Password
dotnet run --launch-profile https
```

ตอนเริ่มทำงาน API จะ migrate ฐานข้อมูลและสร้างบทบาท ข้อมูลที่อยู่ไทย และบัญชี admin ให้อัตโนมัติ

> ใช้ environment variable แทนไฟล์ได้ เช่น `ConnectionStrings__DefaultConnection="Server=.\SQLEXPRESS;Database=SecondHand-Hub;Trusted_Connection=True;TrustServerCertificate=True"`

### 2. Web (https://localhost:4200/cs67/angular/s16/SecondHandShop/)

```bash
cd client
npm install
npm start          # ng serve ใช้ HTTPS: สร้างใบรับรองไว้ที่ client/ssl/localhost.pem และ localhost-key.pem (เช่น mkcert localhost)
```

`npm run build` จะ build ลง `API/wwwroot/myshop` เพื่อให้ API เสิร์ฟหน้าเว็บ
