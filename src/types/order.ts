export interface CartItem {
  productId: string;
  variantId?: string;
  quantity: number;
}

export interface CustomerDetails {
  fullName: string;
  phone: string;
  altPhone?: string;
  city: string;
  address: string;
  notes?: string;
}

export interface OrderLine {
  name: string;
  variant?: string;
  quantity: number;
  unitPrice: number;
}

export interface OrderDraft {
  reference?: string;
  customer: CustomerDetails;
  lines: OrderLine[];
  subtotal: number;
  deliveryFee: number | null;
  total: number | null;
}
