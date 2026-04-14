import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import type { AddToCartRequest, CartItem } from '../../models/cart.models';

@Injectable({ providedIn: 'root' })
export class CartService {
  constructor(private readonly http: HttpClient) {}

  getCart() {
    return this.http.get<CartItem[]>(`${environment.apiUrl}/cart`);
  }

  addToCart(request: AddToCartRequest) {
    return this.http.post<void>(`${environment.apiUrl}/cart`, request);
  }

  remove(cartItemId: string) {
    return this.http.delete<void>(`${environment.apiUrl}/cart/${cartItemId}`);
  }

  clear() {
    return this.http.delete<void>(`${environment.apiUrl}/cart/clear`);
  }
}
