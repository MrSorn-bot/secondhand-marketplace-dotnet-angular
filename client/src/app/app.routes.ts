import { Routes } from '@angular/router';
import { LoginComponent } from './features/account/login/login.component';
import { RegisterComponent } from './features/account/register/register.component';
import { HomeComponent } from './features/home/home.component'; // ⭐️ import home
import { CreateShopComponent } from './features/shop/create-shop/create-shop.component';
import { SellerDashboardComponent } from './features/shop/seller-dashboard/seller-dashboard.component';
import { ManageProductComponent } from './features/shop/seller-dashboard/manage-product/manage-product.component';

export const routes: Routes = [
  // เปลี่ยนหน้าแรกให้มาที่ HomeComponent
  { path: '', component: HomeComponent },
  
  { path: 'account/login', component: LoginComponent },
  { path: 'account/register', component: RegisterComponent },
  { path: 'create-shop', component: CreateShopComponent },
  { path: 'seller-dashboard', component: SellerDashboardComponent },
  { path: 'seller-dashboard/products', component: ManageProductComponent },
  { path: '**', redirectTo: '', pathMatch: 'full' },
];