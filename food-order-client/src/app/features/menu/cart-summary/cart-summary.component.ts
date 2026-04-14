import { Component, EventEmitter, Input, Output } from '@angular/core';
import { CurrencyPipe } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import type { CartItem } from '../../../models/cart.models';

@Component({
  selector: 'app-cart-summary',
  standalone: true,
  imports: [CurrencyPipe, FormsModule, MatButtonModule, MatCardModule, MatFormFieldModule, MatInputModule],
  templateUrl: './cart-summary.component.html',
  styleUrl: './cart-summary.component.scss'
})
export class CartSummaryComponent {
  @Input() items: CartItem[] = [];
  @Input() placingOrder = false;

  @Output() remove = new EventEmitter<string>();
  @Output() placeOrder = new EventEmitter<string>();

  deliveryAddress = '';

  get grandTotal(): number {
    return this.items.reduce((sum, item) => sum + item.totalPrice, 0);
  }

  submitOrder() {
    if (!this.deliveryAddress.trim()) {
      return;
    }
    this.placeOrder.emit(this.deliveryAddress.trim());
  }
}
