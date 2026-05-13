import { Routes } from '@angular/router';
import { LoginComponent } from './features/account/login/login.component';
import { RegisterComponent } from './features/account/register/register.component';

export const routes: Routes = [
  { path: '', redirectTo: '/account/login', pathMatch: 'full' },
  

  { path: 'account/login', component: LoginComponent },
  { path: 'account/register', component: RegisterComponent },

  
  { path: '**', redirectTo: '/account/login', pathMatch: 'full' }
];
