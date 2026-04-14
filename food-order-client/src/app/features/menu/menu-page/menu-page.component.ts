import { Component, OnInit } from '@angular/core';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MenuService } from '../../../core/services/menu.service';
import { CartService } from '../../../core/services/cart.service';
import { OrderService } from '../../../core/services/order.service';
import type { MenuItem } from '../../../models/menu.models';
import type { CartItem } from '../../../models/cart.models';
import { MenuFilterComponent } from '../menu-filter/menu-filter.component';
import { MenuGridComponent } from '../menu-grid/menu-grid.component';
import { CartSummaryComponent } from '../cart-summary/cart-summary.component';
import { AuthService } from '../../../core/services/auth.service';
import { RouterLink } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-menu-page',
  standalone: true,
  imports: [
    RouterLink,
    MatButtonModule,
    MatSnackBarModule,
    MenuFilterComponent,
    MenuGridComponent,
    CartSummaryComponent
  ],
  templateUrl: './menu-page.component.html',
  styleUrl: './menu-page.component.scss'
})
export class MenuPageComponent implements OnInit {
  menuItems: MenuItem[] = [];
  cartItems: CartItem[] = [];
  placingOrder = false;

  constructor(
    private readonly menuService: MenuService,
    private readonly cartService: CartService,
    private readonly orderService: OrderService,
    private readonly authService: AuthService,
    private readonly snackBar: MatSnackBar
  ) {}

  get isLoggedIn(): boolean {
    return this.authService.isLoggedIn();
  }

  get isUser(): boolean {
    return this.authService.hasRole('User');
  }

  ngOnInit(): void {
    this.loadMenu();
    if (this.authService.isLoggedIn() && this.isUser) {
      this.loadCart();
    }
  }

  loadMenu() {
    this.menuService
      .getMenu({ pageNumber: 1, pageSize: 100, sortBy: 'createdAt', sortDirection: 'desc' })
      .subscribe((result) => (this.menuItems = result.items));
  }

  loadCart() {
    this.cartService.getCart().subscribe((items) => (this.cartItems = items));
  }

  addToCart(payload: { menuItemId: string; quantity: number }) {
    if (!this.authService.isLoggedIn()) {
      this.snackBar.open('Please login to add items to cart.', 'Close', { duration: 2500 });
      return;
    }

    if (!this.isUser) {
      this.snackBar.open('Admin accounts cannot place orders.', 'Close', { duration: 2500 });
      return;
    }

    this.cartService.addToCart({ menuItemId: payload.menuItemId, quantity: payload.quantity }).subscribe({
      next: () => {
        this.snackBar.open('Item added to cart.', 'Close', { duration: 2000 });
        this.loadCart();
      },
      error: (error) => this.snackBar.open(error.error?.message ?? 'Failed to add item.', 'Close', { duration: 2500 })
    });
  }

  removeCartItem(cartItemId: string) {
    this.cartService.remove(cartItemId).subscribe(() => this.loadCart());
  }

  placeOrder(deliveryAddress: string) {
    if (!this.isUser) {
      this.snackBar.open('Admin accounts cannot place orders.', 'Close', { duration: 2500 });
      return;
    }

    this.placingOrder = true;
    this.orderService.placeOrder({ deliveryAddress }).subscribe({
      next: () => {
        this.placingOrder = false;
        this.snackBar.open('Order placed successfully.', 'Close', { duration: 2000 });
        this.loadMenu();
        this.loadCart();
      },
      error: (error) => {
        this.placingOrder = false;
        this.snackBar.open(error.error?.message ?? 'Could not place order.', 'Close', { duration: 2500 });
      }
    });
  }
}
