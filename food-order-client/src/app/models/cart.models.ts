export interface CartItem {
  id: string;
  menuItemId: string;
  menuItemName: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
}

export interface AddToCartRequest {
  menuItemId: string;
  quantity: number;
}
