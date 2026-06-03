import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom, map } from 'rxjs';
import { Cart } from '../../shared/models/cart';
import { CartService } from './cart.service';

 import { AccountService } from './account.service'; 
import {
  ConfirmationToken,
  Stripe,
  StripeAddressElement,
  StripeAddressElementOptions,
  StripeElements,
  StripePaymentElement,
  loadStripe,
} from '@stripe/stripe-js';

@Injectable({
  providedIn: 'root',
})
export class StripeService {
  baseUrl = environment.baseUrl;
  private stripePromise: Promise<Stripe | null>;
  private cartService = inject(CartService);
  private accountService = inject(AccountService); 
  private http = inject(HttpClient);
  
  clientSecret?: string;
  private elements?: StripeElements;
  private addressElement?: StripeAddressElement;
  private paymentElement?: StripePaymentElement;

  constructor() {
    this.stripePromise = loadStripe(environment.stripePublicKey);
  }

  getStripeInstance(): Promise<Stripe | null> {
    return this.stripePromise;
  }

  async initializeElements() {
    if (!this.elements) {
      const stripe = await this.getStripeInstance();
      if (stripe) {
        const cart = await firstValueFrom(this.createOrUpdatePaymentIntent());
        this.elements = stripe.elements({
          clientSecret: cart.clientSecret,
          appearance: { labels: 'floating' },
        });
      } else {
        throw new Error('Stripe has not been loaded');
      }
    }
    return this.elements;
  }

  async createPaymentElement() {
    if (!this.paymentElement) {
      const elements = await this.initializeElements();
      if (elements) {
        this.paymentElement = elements.create('payment');
      } else {
        throw new Error('Elements instance has not been initialised');
      }
    }
    return this.paymentElement;
  }

  async createAddressElement() {
    if (!this.addressElement) {
      const elements = await this.initializeElements();
      if (elements) {
        // ⭐️ ถอดการดึง User ออกชั่วคราวเพื่อให้รันผ่านก่อน
        const options: StripeAddressElementOptions = {
          mode: 'shipping',
        };
        this.addressElement = elements.create('address', options);
      } else {
        throw new Error('Elements instance has not been loaded');
      }
    }
    return this.addressElement;
  }

  async createConfirmationToken() {
    const stripe = await this.getStripeInstance();
    const elements = await this.initializeElements();
    const result = await elements.submit();
    if (result.error) throw new Error(result.error.message);
    if (stripe) {
      const tokenResult = await stripe.createConfirmationToken({ elements });
      if (tokenResult.error) throw new Error(tokenResult.error.message);
      return tokenResult.confirmationToken as ConfirmationToken; 
    } else {
      throw new Error('Stripe not available');
    }
  }
  async confirmPayment() {
    const stripe = await this.getStripeInstance();
    const elements = this.elements; 
    
    if (!elements) {
      throw new Error('การเชื่อมต่อฟอร์มขาดหายไป กรุณากดรีเฟรชหน้าเว็บ (F5) 1 ครั้งครับ');
    }

    const result = await elements.submit();
    if (result.error) throw new Error(result.error.message);

    if (stripe) {  
      // ✅ 1. สร้าง URL แบบไดนามิกสำหรับ return_url
      // โดยดึง URL ปัจจุบัน (หน้า checkout) ตัด parameter ออก (ถ้ามี) แล้วต่อด้วย /success
      const currentUrl = window.location.href.split('?')[0].replace(/\/$/, '');
      const successUrl = `${currentUrl}/success`;

      return await stripe.confirmPayment({
        elements: elements, 
        confirmParams: {
          return_url: successUrl // ✅ ใช้ตัวแปร successUrl แทนการ fix เป็น localhost
        },
        redirect: 'always',
      });
    } else {
      throw new Error('ไม่สามารถโหลดระบบชำระเงินได้');
    }
  }
 createOrUpdatePaymentIntent() {
    
    return this.http.post<Cart>(`${this.baseUrl}payments/create-payment-intent`, {}).pipe(
      map((cart) => {
        this.cartService.cart.set(cart); 
        return cart;
      })
    );
  }

  disposeElements() {
    this.elements = undefined;
    this.addressElement = undefined;
    this.paymentElement = undefined;
  }
}