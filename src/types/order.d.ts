// types/order.d.ts
import { AddressItem } from './api-types';
import { CartItem } from './api-types';

export const PaymentType = {
  ONLINE: "ONLINE",
  COD: "COD", 
  CARD: "CARD"
} as const;

export type PaymentTypeValue = typeof PaymentType[keyof typeof PaymentType];

export enum OrderStatus {
  PENDING = "pending",
  CONFIRMED = "confirmed",
  PROCESSING = "processing",
  SHIPPED = "shipped",
  DELIVERED = "delivered",
  CANCELLED = "cancelled",
  REFUNDED = "refunded"
}

export interface PaymentGateway {
  id: number;
  name: string;
  slug: string;
  image?: string;
  isActive: boolean;
  supportedCards?: string[];
  hasEmi?: boolean;
  emiOptions?: EmiOption[];
}

export interface EmiOption {
  id: number;
  gatewayId: number;
  tenor: number;
  interestRate: number;
  processingFee: number;
  minAmount: number;
  maxAmount: number;
}

export interface ShippingCharge {
  baseCharge: number;
  weightCharge: number;
  distanceCharge: number;
  totalCharge: number;
  freeShippingThreshold?: number;
  estimatedDelivery?: string;
}

export interface CouponDetails {
  id: number;
  code: string;
  type: 'percentage' | 'fixed' | 'free_shipping';
  value: number;
  minAmount: number;
  maxAmount?: number;
  description?: string;
  expiresAt?: string;
  usageCount?: number;
  usageLimit?: number;
}

export interface OrderItem {
  id: number;
  orderNumber: string;
  userId?: number;
  guestEmail?: string;
  status: OrderStatus;
  items: CartItem[];
  subtotal: number;
  shippingCharge: number;
  discount: number;
  couponDiscount: number;
  taxAmount: number;
  totalAmount: number;
  paymentType: PaymentType;
  paymentGatewayId?: number;
  paymentStatus: 'pending' | 'paid' | 'failed' | 'refunded';
  shippingAddress: AddressItem;
  billingAddress?: AddressItem;
  notes?: string;
  couponCode?: string;
  isPreOrder: boolean;
  preOrderAmount?: number;
  estimatedDelivery?: string;
  trackingNumber?: string;
  createdAt: string;
  updatedAt: string;
}

export interface CreateOrderRequest {
  items: {
    skuId: number;
    quantity: number;
    price: number;
    note?: string;
  }[];
  shippingAddressId: number;
  billingAddressId?: number;
  paymentType: PaymentType;
  paymentGatewayId?: number;
  couponCode?: string;
  notes?: string;
  isGuestOrder?: boolean;
  guestEmail?: string;
  emiTenor?: number;
}

export interface OrderCalculation {
  subtotal: number;
  shippingCharge: number;
  discount: number;
  couponDiscount: number;
  taxAmount: number;
  totalAmount: number;
  payableAmount: number;
  preOrderAmount?: number;
}

export interface ProceedData {
  note?: string;
  subtotal: number;
  shippingCharge: number;
  totalAmount: number;
  paymentType: PaymentType;
  addressId: number;
}

export interface OrderTrackingInfo {
  orderNumber: string;
  status: OrderStatus;
  trackingNumber?: string;
  courierPartner?: string;
  estimatedDelivery?: string;
  trackingUrl?: string;
  statusHistory: {
    status: OrderStatus;
    description: string;
    timestamp: string;
    location?: string;
  }[];
}

export interface OrderSummaryProps {
  items: CartItem[];
  subtotal: number;
  shippingCharge: number;
  discount?: number;
  couponCode?: string;
  couponDiscount?: number;
  taxAmount?: number;
  totalAmount: number;
  onApplyCoupon?: (code: string) => void;
  onRemoveCoupon?: () => void;
  showCouponInput?: boolean;
  isLoading?: boolean;
}

export interface CheckoutFormData {
  shippingAddressId: number;
  billingAddressId?: number;
  paymentType: PaymentType;
  paymentGatewayId?: number;
  couponCode?: string;
  notes?: string;
  agreeToTerms: boolean;
  subscribeNewsletter?: boolean;
}

export type OrderProceedHandler = (
  data?: ProceedData
) => Promise<OrderItem | undefined>;