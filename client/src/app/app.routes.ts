import { Routes } from '@angular/router';
import { authGuard } from './core/guards/auth-guard';

export const routes: Routes = [
  // 🏠 หน้าแรก (ลูกค้าทั่วไปดูได้ ไม่ต้องติด Guard)
  { 
    path: '', 
    loadComponent: () => import('./features/home/home.component').then(m => m.HomeComponent) 
  },
  
  // 🔐 ระบบสมาชิก (ไม่ต้องติด Guard เพราะต้องให้คนยังไม่ Login เข้ามาใช้)
  { 
    path: 'account/login', 
    loadComponent: () => import('./features/account/login/login.component').then(m => m.LoginComponent) 
  },
  { 
    path: 'account/register', 
    loadComponent: () => import('./features/account/register/register.component').then(m => m.RegisterComponent) 
  },
  
  // 🏪 โซนหลังบ้านผู้ขาย (⭐️ ใส่ canActivate: [authGuard] เพื่อล็อกความปลอดภัย)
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
  { path: 'product/:id', loadComponent: () => import('./features/product-detail/product-detail.component').then(m => m.ProductDetailComponent) },

{ path: 'cart', loadComponent: () => import('./features/cart/cart.component').then(m => m.CartComponent) },
{ path: 'checkout', loadComponent: () => import('./features/checkout/checkout.component').then(m => m.CheckoutComponent) },
{ path: 'checkout/success', loadComponent: () => import('./features/checkout/checkout-success/checkout-success.component').then(m => m.CheckoutSuccessComponent) },

  // 🔄 ถ้าไม่ตรงกับอะไรเลย ให้กลับหน้าแรก
  { path: '**', redirectTo: '', pathMatch: 'full' },
];