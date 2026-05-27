import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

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
  
  // 🛒 โซนผู้ซื้อ (Buyer)
  { 
    path: 'orders', 
    // ⭐️ ปรับมาใช้ Lazy loading แบบเดียวกับเพื่อนๆ
    loadComponent: () => import('./features/orders/customer/order-list/order-list.component').then(m => m.OrderListComponent),
    title: 'ประวัติการสั่งซื้อ - SecondHand Shop',
    canActivate: [authGuard] // ⭐️ เพิ่ม Guard ป้องกันคนไม่ได้ล็อกอิน
  },

  // 🏪 โซนหลังบ้านผู้ขาย (Seller)
  { 
    path: 'create-shop', 
    loadComponent: () => import('./features/shop/create-shop/create-shop.component').then(m => m.CreateShopComponent),
    canActivate: [authGuard] 
  },
  { 
    path: 'seller-dashboard', 
    loadComponent: () => import('./features/shop/seller-dashboard/seller-dashboard.component').then(m => m.SellerDashboardComponent),
    canActivate: [authGuard] 
  },
  { 
    path: 'seller-dashboard/products', 
    loadComponent: () => import('./features/shop/seller-dashboard/manage-product/manage-product.component').then(m => m.ManageProductComponent),
    canActivate: [authGuard] 
  },
  { 
    path: 'seller-dashboard/orders', 
    loadComponent: () => import('./features/orders/seller/order-list/order-list.component').then(m => m.OrderListComponent),
    canActivate: [authGuard] 
  },
  { 
    path: 'seller-dashboard/scan', 
    loadComponent: () => import('./features/orders/seller/scan-shipment/scan-shipment.component').then(m => m.ScanShipmentComponent),
    canActivate: [authGuard] 
  },

  { 
    path: 'product/:id', 
    loadComponent: () => import('./features/product-detail/product-detail.component').then(m => m.ProductDetailComponent) 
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
    path: 'exchange/customer', 
    loadComponent: () => import('./features/exchange/customer/exchange-list/exchange-list.component').then(m => m.ExchangeListComponent),
    canActivate: [authGuard]
  },
  // 2. ฝั่งลูกค้า: หน้าดูรายละเอียดดีลที่ส่งไป
  { 
    path: 'exchange/customer/detail/:id', 
    loadComponent: () => import('./features/exchange/customer/exchange-detail/exchange-detail.component').then(m => m.ExchangeDetailComponent),
    canActivate: [authGuard]
  },
  
  // 3. ฝั่งร้านค้า: หน้าดูรายการที่มีคนส่งของมาขอแลก
  { 
    path: 'exchange/seller', 
    loadComponent: () => import('./features/exchange/seller/exchange-list/exchange-list.component').then(m => m.ExchangeListComponent),
    canActivate: [authGuard]
  },
  // 4. ฝั่งร้านค้า: หน้าดูรายละเอียดดีลที่มีคนเสนอมา
  { 
    path: 'exchange/seller/detail/:id', 
    loadComponent: () => import('./features/exchange/seller/exchange-detail/exchange-detail.component').then(m => m.ExchangeDetailComponent),
    canActivate: [authGuard]
  },
  
  // หน้า Error หรือหาไม่เจอ
  { path: '**', redirectTo: '', pathMatch: 'full' },
];