"use client";

// themes/default/order-summary.tsx
import { CartItem } from "@/types/api-types";
import Image from "next/image";

// Order Summary Item Component
const OrderSummaryItem = ({ item }: { item: CartItem }) => {
  const itemTotal = item.totalPrice;

  return (
    <div className="order-summary-item flex items-center gap-3 py-3">
      <div className="relative">
        <div className="w-16 h-16 relative overflow-hidden rounded-md bg-gray-100">
          {item.product.thumbnail ? (
            <Image
              src={item.product.thumbnail}
              alt={item.product.name}
              fill
              className="object-cover"
              sizes="64px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
              📦
            </div>
          )}
        </div>
        {item.quantity > 1 && (
          <span className="absolute -top-2 -right-2 bg-gray-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
            {item.quantity}
          </span>
        )}
      </div>

      <div className="flex-grow">
        <h4 className="font-medium text-gray-900 text-sm leading-tight">
          {item.product.name}
        </h4>
        
        {item.sku.attributes && item.sku.attributes.length > 0 && (
          <p className="text-xs text-gray-600 mt-1">
            {item.sku.attributes.map(attr => `${attr.key}: ${attr.value}`).join(", ")}
          </p>
        )}
      </div>

      <div className="text-right">
        <p className="font-semibold text-gray-900">${itemTotal.toFixed(2)}</p>
        {item.sku.discountedPrice && item.sku.price > item.sku.discountedPrice && (
          <p className="text-xs text-gray-500 line-through">
            ${(item.sku.price * item.quantity).toFixed(2)}
          </p>
        )}
      </div>
    </div>
  );
};

// Discount/Coupon Row Component
const DiscountRow = ({ 
  label, 
  amount, 
  type = "discount",
  onRemove 
}: { 
  label: string; 
  amount: number; 
  type?: "discount" | "coupon";
  onRemove?: () => void;
}) => {
  if (amount <= 0) return null;

  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center gap-2">
        <span className="text-green-600">{label}</span>
        {onRemove && (
          <button
            onClick={onRemove}
            className="text-green-500 hover:text-green-700 text-xs"
            title="Remove"
          >
            ×
          </button>
        )}
      </div>
      <span className="font-medium text-green-600">-${amount.toFixed(2)}</span>
    </div>
  );
};

// Coupon Input Component
const CouponInput = ({
  couponInputValue,
  setCouponInputValue,
  onApplyCoupon,
  isApplying,
  error,
  success,
  clearMessages
}: {
  couponInputValue: string;
  setCouponInputValue: (value: string) => void;
  onApplyCoupon: () => void;
  isApplying: boolean;
  error?: string;
  success?: string;
  clearMessages: () => void;
}) => {
  return (
    <div className="coupon-input space-y-2">
      <div className="flex gap-2">
        <input
          type="text"
          placeholder="Enter coupon code"
          value={couponInputValue}
          onChange={(e) => {
            setCouponInputValue(e.target.value);
            clearMessages();
          }}
          className="flex-grow px-3 py-2 text-sm border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 focus:border-transparent"
          disabled={isApplying}
        />
        <button
          onClick={onApplyCoupon}
          disabled={!couponInputValue.trim() || isApplying}
          className="px-3 py-2 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isApplying ? "..." : "Apply"}
        </button>
      </div>
      
      {error && (
        <p className="text-xs text-red-600">{error}</p>
      )}
      
      {success && (
        <p className="text-xs text-green-600">{success}</p>
      )}
    </div>
  );
};

// Main Order Summary Component
const OrderSummary = ({
  items,
  subtotal,
  shippingCharge,
  discount,
  couponCode,
  couponDiscount,
  taxAmount,
  totalAmount,
  couponInputValue,
  showCouponInput,
  isApplyingCoupon,
  couponError,
  couponSuccess,
  setCouponInputValue,
  handleApplyCoupon,
  handleRemoveCoupon,
  toggleCouponInput,
  clearCouponMessages,
  hasCoupon,
  finalAmount,
  itemsCount
}: {
  items: CartItem[];
  subtotal: number;
  shippingCharge: number;
  discount: number;
  couponCode?: string;
  couponDiscount: number;
  taxAmount: number;
  totalAmount: number;
  couponInputValue: string;
  showCouponInput: boolean;
  isApplyingCoupon: boolean;
  couponError?: string;
  couponSuccess?: string;
  setCouponInputValue: (value: string) => void;
  handleApplyCoupon: () => Promise<void>;
  handleRemoveCoupon: () => void;
  toggleCouponInput: () => void;
  clearCouponMessages: () => void;
  hasCoupon: boolean;
  finalAmount: number;
  itemsCount: number;
}) => {
  return (
    <div className="order-summary">
      {/* Items List */}
      <div className="order-items mb-6">
        <div className="divide-y divide-gray-100">
          {items.map((item) => (
            <OrderSummaryItem key={item.id} item={item} />
          ))}
        </div>
      </div>

      {/* Pricing Breakdown */}
      <div className="pricing-breakdown space-y-3 mb-6">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal ({itemsCount} items)</span>
          <span className="font-medium">${subtotal.toFixed(2)}</span>
        </div>

        {shippingCharge > 0 && (
          <div className="flex justify-between">
            <span className="text-gray-600">Shipping</span>
            <span className="font-medium">${shippingCharge.toFixed(2)}</span>
          </div>
        )}

        {shippingCharge === 0 && subtotal > 0 && (
          <div className="flex justify-between">
            <span className="text-green-600">Shipping</span>
            <span className="font-medium text-green-600">FREE</span>
          </div>
        )}

        <DiscountRow 
          label="Discount"
          amount={discount}
        />

        <DiscountRow 
          label={`Coupon${couponCode ? ` (${couponCode})` : ""}`}
          amount={couponDiscount}
          type="coupon"
          onRemove={hasCoupon ? handleRemoveCoupon : undefined}
        />

        {taxAmount > 0 && (
          <div className="flex justify-between">
            <span className="text-gray-600">Tax</span>
            <span className="font-medium">${taxAmount.toFixed(2)}</span>
          </div>
        )}
      </div>

      {/* Coupon Section */}
      <div className="coupon-section mb-6 pb-6 border-b border-gray-200">
        {hasCoupon ? (
          <div className="bg-green-50 border border-green-200 rounded p-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="text-green-600">✓</span>
                <span className="text-sm font-medium text-green-800">
                  Coupon "{couponCode}" applied
                </span>
              </div>
              <button
                onClick={handleRemoveCoupon}
                className="text-green-600 hover:text-green-700 text-sm font-medium"
              >
                Remove
              </button>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {!showCouponInput ? (
              <button
                onClick={toggleCouponInput}
                className="text-blue-600 hover:text-blue-700 text-sm font-medium"
              >
                + Add coupon code
              </button>
            ) : (
              <div className="space-y-2">
                <CouponInput
                  couponInputValue={couponInputValue}
                  setCouponInputValue={setCouponInputValue}
                  onApplyCoupon={handleApplyCoupon}
                  isApplying={isApplyingCoupon}
                  error={couponError}
                  success={couponSuccess}
                  clearMessages={clearCouponMessages}
                />
                <button
                  onClick={toggleCouponInput}
                  className="text-gray-500 hover:text-gray-700 text-xs"
                >
                  Cancel
                </button>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Total */}
      <div className="total-section">
        <div className="flex justify-between items-center text-lg font-bold">
          <span>Total</span>
          <span>${finalAmount.toFixed(2)}</span>
        </div>
        
        {finalAmount !== totalAmount && (
          <p className="text-xs text-gray-500 mt-1">
            Final amount may vary based on taxes and fees
          </p>
        )}
      </div>

      {/* Security Info */}
      <div className="security-info mt-6 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          <span>Secure & encrypted checkout</span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;