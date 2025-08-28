"use client";

// themes/default/checkout-page.tsx
import { useState } from "react";
import { CartItem } from "@/types/api-types";
import { PaymentType, PaymentGateway, CheckoutFormData } from "@/types/order";
import { AddressItem } from "@/types/api-types";
import Image from "next/image";

// Address Selection Component
const AddressSelection = ({
  addresses,
  selectedAddress,
  onSelectAddress,
  onAddNew,
  isLoading
}: {
  addresses: AddressItem[];
  selectedAddress?: AddressItem;
  onSelectAddress: (address: AddressItem) => void;
  onAddNew: () => void;
  isLoading: boolean;
}) => {
  return (
    <div className="address-selection">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">Delivery Address</h3>
        <button
          onClick={onAddNew}
          className="text-blue-600 hover:text-blue-700 text-sm font-medium"
        >
          + Add New Address
        </button>
      </div>

      {isLoading ? (
        <div className="space-y-3">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="animate-pulse p-4 border border-gray-200 rounded-lg">
              <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
              <div className="h-3 bg-gray-200 rounded w-1/2"></div>
            </div>
          ))}
        </div>
      ) : (
        <div className="space-y-3">
          {addresses.map((address) => (
            <div
              key={address.id}
              onClick={() => onSelectAddress(address)}
              className={`address-card p-4 border rounded-lg cursor-pointer transition-colors ${
                selectedAddress?.id === address.id
                  ? 'border-blue-500 bg-blue-50'
                  : 'border-gray-200 hover:border-gray-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-grow">
                  <div className="flex items-center gap-2">
                    <h4 className="font-medium text-gray-900">{address.name}</h4>
                    {address.isDefault && (
                      <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded-full">
                        Default
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-gray-600 mt-1">
                    {address.address}
                  </p>
                  <p className="text-sm text-gray-600">
                    {address.city?.name || 'City'}, {address.postalCode}
                  </p>
                  {address.phone && (
                    <p className="text-sm text-gray-600">Phone: {address.phone}</p>
                  )}
                </div>
                <div className="flex-shrink-0">
                  <div className={`w-4 h-4 rounded-full border-2 ${
                    selectedAddress?.id === address.id
                      ? 'border-blue-500 bg-blue-500'
                      : 'border-gray-300'
                  }`}>
                    {selectedAddress?.id === address.id && (
                      <div className="w-full h-full rounded-full bg-white scale-50"></div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ))}

          {addresses.length === 0 && (
            <div className="text-center py-8">
              <p className="text-gray-600 mb-4">No addresses found</p>
              <button
                onClick={onAddNew}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Add Your First Address
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

// Payment Method Selection Component
const PaymentMethodSelection = ({
  paymentType,
  paymentGateways,
  selectedGateway,
  onSelectPaymentType,
  onSelectGateway
}: {
  paymentType: PaymentType;
  paymentGateways: PaymentGateway[];
  selectedGateway?: PaymentGateway;
  onSelectPaymentType: (type: PaymentType) => void;
  onSelectGateway: (gateway: PaymentGateway) => void;
}) => {
  return (
    <div className="payment-method-selection">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Payment Method</h3>

      <div className="space-y-3">
        {/* Cash on Delivery */}
        <div
          onClick={() => onSelectPaymentType(PaymentType.COD)}
          className={`payment-option p-4 border rounded-lg cursor-pointer transition-colors ${
            paymentType === PaymentType.COD
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-4 h-4 rounded-full border-2 ${
                paymentType === PaymentType.COD
                  ? 'border-blue-500 bg-blue-500'
                  : 'border-gray-300'
              }`}>
                {paymentType === PaymentType.COD && (
                  <div className="w-full h-full rounded-full bg-white scale-50"></div>
                )}
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Cash on Delivery</h4>
                <p className="text-sm text-gray-600">Pay when you receive your order</p>
              </div>
            </div>
            <div className="text-2xl">💰</div>
          </div>
        </div>

        {/* Online Payment */}
        <div
          onClick={() => onSelectPaymentType(PaymentType.ONLINE)}
          className={`payment-option p-4 border rounded-lg cursor-pointer transition-colors ${
            paymentType === PaymentType.ONLINE
              ? 'border-blue-500 bg-blue-50'
              : 'border-gray-200 hover:border-gray-300'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-4 h-4 rounded-full border-2 ${
                paymentType === PaymentType.ONLINE
                  ? 'border-blue-500 bg-blue-500'
                  : 'border-gray-300'
              }`}>
                {paymentType === PaymentType.ONLINE && (
                  <div className="w-full h-full rounded-full bg-white scale-50"></div>
                )}
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Online Payment</h4>
                <p className="text-sm text-gray-600">Pay securely online</p>
              </div>
            </div>
            <div className="text-2xl">💳</div>
          </div>
        </div>

        {/* Payment Gateways */}
        {paymentType === PaymentType.ONLINE && paymentGateways.length > 0 && (
          <div className="gateway-selection ml-6 mt-3 space-y-2">
            <p className="text-sm font-medium text-gray-700">Select Payment Gateway:</p>
            {paymentGateways.map((gateway) => (
              <div
                key={gateway.id}
                onClick={() => onSelectGateway(gateway)}
                className={`gateway-option p-3 border rounded-md cursor-pointer transition-colors ${
                  selectedGateway?.id === gateway.id
                    ? 'border-blue-400 bg-blue-25'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full border ${
                    selectedGateway?.id === gateway.id
                      ? 'border-blue-400 bg-blue-400'
                      : 'border-gray-300'
                  }`}></div>
                  <span className="text-sm font-medium">{gateway.name}</span>
                  {gateway.image && (
                    <img src={gateway.image} alt={gateway.name} className="h-4 w-auto" />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

// Order Items Review Component
const OrderItemsReview = ({
  items,
  isCollapsed = false,
  onToggleCollapse
}: {
  items: CartItem[];
  isCollapsed?: boolean;
  onToggleCollapse?: () => void;
}) => {
  const itemsCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="order-items-review">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900">
          Order Items ({itemsCount})
        </h3>
        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className="text-blue-600 hover:text-blue-700 text-sm font-medium"
          >
            {isCollapsed ? "Show Items" : "Hide Items"}
          </button>
        )}
      </div>

      {!isCollapsed && (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="w-12 h-12 relative overflow-hidden rounded-md bg-gray-100">
                {item.product.thumbnail ? (
                  <Image
                    src={item.product.thumbnail}
                    alt={item.product.name}
                    fill
                    className="object-cover"
                    sizes="48px"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                    📦
                  </div>
                )}
              </div>
              
              <div className="flex-grow">
                <h4 className="font-medium text-gray-900 text-sm">{item.product.name}</h4>
                {item.sku.attributes && item.sku.attributes.length > 0 && (
                  <p className="text-xs text-gray-600">
                    {item.sku.attributes.map(attr => `${attr.key}: ${attr.value}`).join(", ")}
                  </p>
                )}
              </div>
              
              <div className="text-right">
                <p className="text-sm font-medium">Qty: {item.quantity}</p>
                <p className="text-sm font-semibold">
                  ${item.totalPrice.toFixed(2)}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// Coupon Input Component
const CouponInput = ({
  couponInputValue,
  setCouponInputValue,
  onApplyCoupon,
  onRemoveCoupon,
  hasCoupon,
  couponCode,
  isApplying,
  error,
  success
}: {
  couponInputValue: string;
  setCouponInputValue: (value: string) => void;
  onApplyCoupon: () => void;
  onRemoveCoupon: () => void;
  hasCoupon: boolean;
  couponCode?: string;
  isApplying: boolean;
  error?: string;
  success?: string;
}) => {
  return (
    <div className="coupon-input">
      {hasCoupon ? (
        <div className="flex items-center justify-between p-3 bg-green-50 border border-green-200 rounded-lg">
          <div className="flex items-center gap-2">
            <span className="text-green-600">✓</span>
            <span className="text-sm font-medium text-green-800">
              Coupon "{couponCode}" applied
            </span>
          </div>
          <button
            onClick={onRemoveCoupon}
            className="text-green-600 hover:text-green-700 text-sm font-medium"
          >
            Remove
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="flex gap-2">
            <input
              type="text"
              placeholder="Enter coupon code"
              value={couponInputValue}
              onChange={(e) => setCouponInputValue(e.target.value)}
              className="flex-grow px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            <button
              onClick={onApplyCoupon}
              disabled={!couponInputValue.trim() || isApplying}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isApplying ? "Applying..." : "Apply"}
            </button>
          </div>
          
          {error && (
            <p className="text-sm text-red-600">{error}</p>
          )}
          
          {success && (
            <p className="text-sm text-green-600">{success}</p>
          )}
        </div>
      )}
    </div>
  );
};

// Order Summary Component
const OrderSummary = ({
  subtotal,
  shippingCharge,
  discount,
  couponDiscount,
  taxAmount,
  totalAmount,
  couponInputValue,
  setCouponInputValue,
  onApplyCoupon,
  onRemoveCoupon,
  hasCoupon,
  couponCode,
  isApplyingCoupon,
  couponError,
  couponSuccess
}: {
  subtotal: number;
  shippingCharge: number;
  discount: number;
  couponDiscount: number;
  taxAmount: number;
  totalAmount: number;
  couponInputValue: string;
  setCouponInputValue: (value: string) => void;
  onApplyCoupon: () => void;
  onRemoveCoupon: () => void;
  hasCoupon: boolean;
  couponCode?: string;
  isApplyingCoupon: boolean;
  couponError?: string;
  couponSuccess?: string;
}) => {
  return (
    <div className="order-summary bg-white border border-gray-200 rounded-lg p-6 sticky top-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
      
      <div className="space-y-3 mb-4">
        <div className="flex justify-between">
          <span className="text-gray-600">Subtotal</span>
          <span className="font-medium">${subtotal.toFixed(2)}</span>
        </div>
        
        {shippingCharge > 0 && (
          <div className="flex justify-between">
            <span className="text-gray-600">Shipping</span>
            <span className="font-medium">${shippingCharge.toFixed(2)}</span>
          </div>
        )}
        
        {discount > 0 && (
          <div className="flex justify-between">
            <span className="text-green-600">Discount</span>
            <span className="font-medium text-green-600">-${discount.toFixed(2)}</span>
          </div>
        )}
        
        {couponDiscount > 0 && (
          <div className="flex justify-between">
            <span className="text-green-600">Coupon Discount</span>
            <span className="font-medium text-green-600">-${couponDiscount.toFixed(2)}</span>
          </div>
        )}
        
        {taxAmount > 0 && (
          <div className="flex justify-between">
            <span className="text-gray-600">Tax</span>
            <span className="font-medium">${taxAmount.toFixed(2)}</span>
          </div>
        )}
      </div>

      {/* Coupon Input */}
      <div className="mb-4">
        <CouponInput
          couponInputValue={couponInputValue}
          setCouponInputValue={setCouponInputValue}
          onApplyCoupon={onApplyCoupon}
          onRemoveCoupon={onRemoveCoupon}
          hasCoupon={hasCoupon}
          couponCode={couponCode}
          isApplying={isApplyingCoupon}
          error={couponError}
          success={couponSuccess}
        />
      </div>

      <hr className="border-gray-200 mb-4" />
      
      <div className="flex justify-between text-lg font-semibold mb-4">
        <span>Total</span>
        <span>${totalAmount.toFixed(2)}</span>
      </div>
    </div>
  );
};

// Main Checkout Page Component
const CheckoutPage = ({
  cartItems,
  subtotal,
  isEmpty,
  addresses,
  selectedAddress,
  addressesLoading,
  paymentType,
  paymentGateways,
  selectedGateway,
  couponCode,
  couponDiscount,
  shippingCharge,
  discount,
  taxAmount,
  totalAmount,
  notes,
  isCreatingOrder,
  canProceedToPayment,
  error,
  setShippingAddress,
  setPaymentType,
  setPaymentGateway,
  applyCouponCode,
  removeCoupon,
  setNotes,
  createOrder,
  onBackToCart,
  clearError
}: {
  cartItems: CartItem[];
  subtotal: number;
  isEmpty: boolean;
  addresses: AddressItem[];
  selectedAddress?: AddressItem;
  addressesLoading: boolean;
  paymentType: PaymentType;
  paymentGateways: PaymentGateway[];
  selectedGateway?: PaymentGateway;
  couponCode?: string;
  couponDiscount: number;
  shippingCharge: number;
  discount: number;
  taxAmount: number;
  totalAmount: number;
  notes?: string;
  isCreatingOrder: boolean;
  canProceedToPayment: boolean;
  error: string | null;
  setShippingAddress: (address: AddressItem) => void;
  setPaymentType: (type: PaymentType) => void;
  setPaymentGateway: (gateway: PaymentGateway) => void;
  applyCouponCode: (code: string) => Promise<any>;
  removeCoupon: () => void;
  setNotes: (notes: string) => void;
  createOrder: (formData: CheckoutFormData) => Promise<any>;
  onBackToCart: () => void;
  clearError: () => void;
}) => {
  const [showItemsCollapsed, setShowItemsCollapsed] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);
  const [couponInputValue, setCouponInputValue] = useState("");
  const [couponError, setCouponError] = useState<string>();
  const [couponSuccess, setCouponSuccess] = useState<string>();

  const handleApplyCoupon = async () => {
    setCouponError(undefined);
    setCouponSuccess(undefined);
    
    const result = await applyCouponCode(couponInputValue);
    if (result.success) {
      setCouponSuccess(result.message);
      setCouponInputValue("");
    } else {
      setCouponError(result.error);
    }
  };

  const handleCreateOrder = async () => {
    if (!agreeToTerms) {
      alert("Please agree to terms and conditions");
      return;
    }

    const formData: CheckoutFormData = {
      shippingAddressId: selectedAddress!.id,
      paymentType,
      paymentGatewayId: selectedGateway?.id,
      couponCode,
      notes,
      agreeToTerms
    };

    const result = await createOrder(formData);
    if (result.success) {
      // Handle success - redirect will be handled by container
    }
  };

  if (isEmpty) {
    return (
      <div className="checkout-empty text-center py-16">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-600 mb-6">Add some items to your cart before checking out.</p>
        <button
          onClick={onBackToCart}
          className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700"
        >
          Go to Cart
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="checkout-header mb-8">
        <div className="flex items-center gap-2 text-sm text-gray-600 mb-4">
          <button onClick={onBackToCart} className="hover:text-blue-600">Cart</button>
          <span>›</span>
          <span className="font-medium text-gray-900">Checkout</span>
        </div>
        <h1 className="text-3xl font-bold text-gray-900">Checkout</h1>
      </div>

      {error && (
        <div className="error-banner bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg mb-6">
          <div className="flex items-center justify-between">
            <span>{error}</span>
            <button onClick={clearError} className="text-red-500 hover:text-red-700">×</button>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Main Content */}
        <div className="lg:col-span-2 space-y-8">
          {/* Order Items */}
          <OrderItemsReview
            items={cartItems}
            isCollapsed={showItemsCollapsed}
            onToggleCollapse={() => setShowItemsCollapsed(!showItemsCollapsed)}
          />

          {/* Address Selection */}
          <AddressSelection
            addresses={addresses}
            selectedAddress={selectedAddress}
            onSelectAddress={setShippingAddress}
            onAddNew={() => {/* Handle add new address */}}
            isLoading={addressesLoading}
          />

          {/* Payment Method */}
          <PaymentMethodSelection
            paymentType={paymentType}
            paymentGateways={paymentGateways}
            selectedGateway={selectedGateway}
            onSelectPaymentType={setPaymentType}
            onSelectGateway={setPaymentGateway}
          />

          {/* Order Notes */}
          <div className="order-notes">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Notes (Optional)</h3>
            <textarea
              value={notes || ""}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Special instructions for your order..."
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Terms and Place Order */}
          <div className="place-order">
            <div className="flex items-center gap-2 mb-4">
              <input
                type="checkbox"
                id="terms"
                checked={agreeToTerms}
                onChange={(e) => setAgreeToTerms(e.target.checked)}
                className="w-4 h-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
              />
              <label htmlFor="terms" className="text-sm text-gray-600">
                I agree to the <a href="/terms" className="text-blue-600 hover:text-blue-700">Terms & Conditions</a>
              </label>
            </div>

            <button
              onClick={handleCreateOrder}
              disabled={!canProceedToPayment || !agreeToTerms || isCreatingOrder}
              className="w-full bg-blue-600 text-white py-4 px-6 rounded-lg font-semibold text-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isCreatingOrder ? "Placing Order..." : `Place Order - $${totalAmount.toFixed(2)}`}
            </button>
          </div>
        </div>

        {/* Order Summary */}
        <div className="lg:col-span-1">
          <OrderSummary
            subtotal={subtotal}
            shippingCharge={shippingCharge}
            discount={discount}
            couponDiscount={couponDiscount}
            taxAmount={taxAmount}
            totalAmount={totalAmount}
            couponInputValue={couponInputValue}
            setCouponInputValue={setCouponInputValue}
            onApplyCoupon={handleApplyCoupon}
            onRemoveCoupon={removeCoupon}
            hasCoupon={!!couponCode}
            couponCode={couponCode}
            isApplyingCoupon={false}
            couponError={couponError}
            couponSuccess={couponSuccess}
          />
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;