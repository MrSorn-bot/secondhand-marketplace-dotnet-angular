import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';
import { sellerGuard } from './core/guards/seller-guard';
import { adminGuard } from './core/guards/admin-guard';
// ⭐️ 1. อย่าลืม Import Guard ตัวใหม่เข้ามา (เช็ค path ให้ตรงกับโฟลเดอร์ของคุณนะครับ)

export const routes: Routes = [
  { 
    path: '', 
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent) 
  },
  
  // 🔐 ระบบสมาชิก
  { 
    path: 'account/login', 
    loadComponent: () => import('./features/account/login/login.component').then(m => m.LoginComponent) 
  },
  { 
    path: 'account/register', 
    loadComponent: () => import('./features/account/register/register.component').then(m => m.RegisterComponent) 
  },
  { 
    path: 'account/profile', 
    loadComponent: () => import('./features/account/user-profile/user-profile.component').then(m => m.UserProfileComponent),
    title: 'ตั้งค่าบัญชีส่วนตัว - SecondHand Shop',
    canActivate: [authGuard] 
  },
  
  // 🛒 โซนผู้ซื้อ (Buyer)
  { 
    path: 'orders', 
    loadComponent: () => import('./features/orders/customer/order-list/order-list.component').then(m => m.OrderListComponent),
    title: 'ประวัติการสั่งซื้อ - SecondHand Shop',
    canActivate: [authGuard]
  },

  // ==========================================
  // 🏪 โซนหลังบ้านผู้ขาย (Seller)
  // ==========================================
  { 
    path: 'create-shop', 
    loadComponent: () => import('./features/shop/create-shop/create-shop.component').then(m => m.CreateShopComponent),
    canActivate: [authGuard] // ⭐️ ปล่อยไว้แค่ auth เพราะ User ธรรมดาต้องเข้ามาสมัครได้
  },
  { 
    path: 'seller-dashboard', 
    loadComponent: () => import('./features/shop/seller-dashboard/seller-dashboard.component').then(m => m.SellerDashboardComponent),
    canActivate: [authGuard, sellerGuard] // ⭐️ ซ้อน Seller Guard
  },
  { 
    path: 'seller-dashboard/settings', 
    loadComponent: () => import('./features/shop/shop-settings/shop-settings.component').then(m => m.ShopSettingsComponent),
    title: 'ตั้งค่าร้านค้า - SecondHand Shop',
    canActivate: [authGuard, sellerGuard] // ⭐️ ซ้อน Seller Guard
  },
  { 
    path: 'seller-dashboard/products', 
    loadComponent: () => import('./features/shop/seller-dashboard/manage-product/manage-product.component').then(m => m.ManageProductComponent),
    canActivate: [authGuard, sellerGuard] // ⭐️ ซ้อน Seller Guard
  },
  { 
    path: 'seller-dashboard/orders', 
    loadComponent: () => import('./features/orders/seller/order-list/order-list.component').then(m => m.OrderListComponent),
    canActivate: [authGuard, sellerGuard] // ⭐️ ซ้อน Seller Guard
  },
  { 
    path: 'seller-dashboard/scan', 
    loadComponent: () => import('./features/orders/seller/scan-shipment/scan-shipment.component').then(m => m.ScanShipmentComponent),
    canActivate: [authGuard, sellerGuard] // ⭐️ ซ้อน Seller Guard
  },
  { 
    path: 'seller-dashboard/exchange/detail/:id', 
    loadComponent: () => import('./features/exchange/seller/exchange-detail/exchange-detail.component').then(m => m.ExchangeDetailComponent),
    canActivate: [authGuard, sellerGuard] // ⭐️ ซ้อน Seller Guard
  },
  // ==========================================

  // ⭐️ Route หน้าร้านค้า (Shop Profile)
  { 
    path: 'shop/:id', 
    loadComponent: () => import('./features/shop/shop-profile/shop-profile.component').then(m => m.ShopProfileComponent) 
  },

  { 
    path: 'product/:id', 
    loadComponent: () => import('./features/products/product-detail/product-detail.component').then(m => m.ProductDetailComponent) 
  },

  // 💳 โซนการสั่งซื้อ
  { 
    path: 'cart', 
    loadComponent: () => import('./features/cart/cart.component').then(m => m.CartComponent),
    canActivate: [authGuard] 
  },
  { 
    path: 'checkout', 
    loadComponent: () => import('./features/checkout/checkout.component').then(m => m.CheckoutComponent),
    canActivate: [authGuard] 
  },
  { 
    path: 'checkout/success', 
    loadComponent: () => import('./features/checkout/checkout-success/checkout-success.component').then(m => m.CheckoutSuccessComponent),
    canActivate: [authGuard] 
  },

  // 1. ฝั่งลูกค้า: หน้าดูรายการทั้งหมดที่เคยส่งขอแลก
  { 
    path: 'exchange', 
    loadComponent: () => import('./features/exchange/exchange-list/exchange-list.component').then(m => m.ExchangeListComponent),
    canActivate: [authGuard]
  },
  // 2. ฝั่งลูกค้า: หน้าดูรายละเอียดดีลที่ส่งไป
  { 
    path: 'exchange/customer/detail/:id', 
    loadComponent: () => import('./features/exchange/customer/exchange-detail/exchange-detail.component').then(m => m.ExchangeDetailComponent),
    canActivate: [authGuard]
  },
  
  // 💬 แชท
  { 
    path: 'chat', 
    loadComponent: () => import('./features/chatlist/chatlist.component').then(m => m.ChatlistComponent),
    canActivate: [authGuard] 
  },
  
  { 
    path: 'shops', 
    loadComponent: () => import('./features/shop/shop-list/shop-list.component').then(m => m.ShopListComponent),
    title: 'ร้านค้าทั้งหมด - SecondHand Shop'
  },
  { 
    path: 'products', 
    loadComponent: () => import('./features/products/product-list/product-list.component').then(m => m.ProductListComponent),
    title: 'สินค้าทั้งหมด - SecondHand Shop'
  },

  // ==========================================
  // 🛡️ โซนผู้ดูแลระบบ (Admin)
  // ==========================================
  { 
    path: 'admin', 
    loadComponent: () => import('./features/admin/admin-dashboard/admin-dashboard.component').then(m => m.AdminDashboardComponent),
    title: 'แผงควบคุมผู้ดูแลระบบ',
    canActivate: [authGuard, adminGuard] // ⭐️ ซ้อน Admin Guard
  },
  { 
    path: 'admin/users',
    loadComponent: () => import('./features/admin/admin-user-list/admin-user-list.component').then(m => m.AdminUserListComponent),
    title: 'จัดการผู้ใช้งาน - Admin',
    canActivate: [authGuard, adminGuard] // ⭐️ ซ้อน Admin Guard
  },
  // ⭐️ เพิ่มอันนี้เข้าไป
  { 
    path: 'admin/users/:id',
    loadComponent: () => import('./features/admin/admin-user-detail/admin-user-detail.component').then(m => m.AdminUserDetailComponent),
    title: 'รายละเอียดผู้ใช้งาน - Admin',
    canActivate: [authGuard, adminGuard]
  },
  { 
    path: 'admin/shops', 
    loadComponent: () => import('./features/admin/admin-shop-list/admin-shop-list.component').then(m => m.AdminShopListComponent),
    title: 'จัดการร้านค้า - Admin',
    canActivate: [authGuard, adminGuard] // ⭐️ ซ้อน Admin Guard
  },

  // ==========================================

  // หน้า Error หรือหาไม่เจอ
  { path: '**', redirectTo: '', pathMatch: 'full' },
];