"use client";

// themes/default/checkout-page.tsx
import {
	useState,
	CartItem,
	PaymentType,
	PaymentGateway,
	CheckoutFormData,
	AddressItem,
	Image,
} from "../imports";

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
        <h3 className="text-lg text-[#191016]" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>Delivery Address</h3>
        <button
          onClick={onAddNew}
          className="text-[#d6006e] hover:text-[#ff5aa8] text-sm font-semibold"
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
              className={`address-card p-4 border-2 rounded-xl cursor-pointer transition-colors ${
                selectedAddress?.id === address.id
                  ? 'border-[#191016] bg-[#fdf2f8]'
                  : 'border-[#e0d5c8] hover:border-[#191016]'
              }`}
            >
              <div className="flex items-start justify-between">
                <div className="flex-grow">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-[#191016]">{address.name}</h4>
                    {address.isDefault && (
                      <span className="text-xs bg-[#fdf2f8] text-[#d6006e] font-semibold px-2 py-1 rounded-full">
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
                      ? 'border-[#d6006e] bg-[#d6006e]'
                      : 'border-[#c9bbac]'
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
              <p className="text-[#6f6259] mb-4">No addresses found</p>
              <button
                onClick={onAddNew}
                className="bg-[#d6006e] text-white px-4 py-2 rounded-full font-bold hover:bg-[#ff5aa8]"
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
      <h3 className="text-lg text-[#191016] mb-4" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>Payment Method</h3>

      <div className="space-y-3">
        {/* Cash on Delivery */}
        <div
          onClick={() => onSelectPaymentType(PaymentType.COD)}
          className={`payment-option p-4 border-2 rounded-xl cursor-pointer transition-colors ${
            paymentType === PaymentType.COD
              ? 'border-[#191016] bg-[#fdf2f8]'
              : 'border-[#e0d5c8] hover:border-[#191016]'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                paymentType === PaymentType.COD
                  ? 'border-[#d6006e]'
                  : 'border-[#c9bbac]'
              }`}>
                {paymentType === PaymentType.COD && (
                  <div className="w-2.5 h-2.5 rounded-full bg-[#d6006e]"></div>
                )}
              </div>
              <div>
                <h4 className="font-bold text-[#191016]">Cash on Delivery</h4>
                <p className="text-sm text-[#6f6259]">Pay when you receive your order</p>
              </div>
            </div>
            <span className="font-mono text-xs text-[#9a8c80]">COD</span>
          </div>
        </div>

        {/* Online Payment */}
        <div
          onClick={() => onSelectPaymentType(PaymentType.ONLINE)}
          className={`payment-option p-4 border-2 rounded-xl cursor-pointer transition-colors ${
            paymentType === PaymentType.ONLINE
              ? 'border-[#191016] bg-[#fdf2f8]'
              : 'border-[#e0d5c8] hover:border-[#191016]'
          }`}
        >
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                paymentType === PaymentType.ONLINE
                  ? 'border-[#d6006e]'
                  : 'border-[#c9bbac]'
              }`}>
                {paymentType === PaymentType.ONLINE && (
                  <div className="w-2.5 h-2.5 rounded-full bg-[#d6006e]"></div>
                )}
              </div>
              <div>
                <h4 className="font-bold text-[#191016]">Online Payment</h4>
                <p className="text-sm text-[#6f6259]">Pay securely online — bKash / cards</p>
              </div>
            </div>
            <span className="font-mono text-xs text-[#9a8c80]">bKash · Card</span>
          </div>
        </div>

        {/* Payment Gateways */}
        {paymentType === PaymentType.ONLINE && paymentGateways.length > 0 && (
          <div className="gateway-selection ml-6 mt-3 space-y-2">
            <p className="text-sm font-semibold text-[#191016]">Select Payment Gateway:</p>
            {paymentGateways.map((gateway) => (
              <div
                key={gateway.id}
                onClick={() => onSelectGateway(gateway)}
                className={`gateway-option p-3 border-2 rounded-xl cursor-pointer transition-colors ${
                  selectedGateway?.id === gateway.id
                    ? 'border-[#191016] bg-[#fdf2f8]'
                    : 'border-[#e0d5c8] hover:border-[#191016]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <div className={`w-3 h-3 rounded-full border-2 ${
                    selectedGateway?.id === gateway.id
                      ? 'border-[#d6006e] bg-[#d6006e]'
                      : 'border-[#c9bbac]'
                  }`}></div>
                  <span className="text-sm font-semibold">{gateway.name}</span>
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
        <h3 className="text-lg text-[#191016]" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>
          Order Items ({itemsCount})
        </h3>
        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className="text-[#d6006e] hover:text-[#ff5aa8] text-sm font-semibold"
          >
            {isCollapsed ? "Show Items" : "Hide Items"}
          </button>
        )}
      </div>

      {!isCollapsed && (
        <div className="space-y-3">
          {items.map((item) => (
            <div key={item.id} className="flex items-center gap-3 p-3 bg-[#faf6f1] border-2 border-[#191016] rounded-xl">
              <div className="w-12 h-14 relative overflow-hidden rounded-lg bg-[#efe6dc] rangeen-weave">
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
                <h4 className="font-semibold text-[#191016] text-sm">{item.product.name}</h4>
                {item.sku.attributes && item.sku.attributes.length > 0 && (
                  <p className="text-xs text-[#6f6259]">
                    {item.sku.attributes.map(attr => `${attr.key}: ${attr.value}`).join(", ")}
                  </p>
                )}
              </div>

              <div className="text-right">
                <p className="text-sm font-medium text-[#6f6259]">Qty: {item.quantity}</p>
                <p className="text-sm font-bold text-[#191016]">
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
        <div className="flex items-center justify-between p-3 bg-[#fdf2f8] border-2 border-[#191016] rounded-xl">
          <div className="flex items-center gap-2">
            <span className="text-[#d6006e]">✓</span>
            <span className="text-sm font-semibold text-[#191016]">
              Coupon "{couponCode}" applied
            </span>
          </div>
          <button
            onClick={onRemoveCoupon}
            className="text-[#d6006e] hover:text-[#ff5aa8] text-sm font-semibold"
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
              className="flex-grow px-4 py-2 border-2 border-[#e0d5c8] rounded-full focus:outline-none focus:border-[#191016]"
            />
            <button
              onClick={onApplyCoupon}
              disabled={!couponInputValue.trim() || isApplying}
              className="px-5 py-2 bg-[#191016] text-white rounded-full font-bold hover:bg-[#d6006e] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isApplying ? "Applying..." : "Apply"}
            </button>
          </div>

          {error && (
            <p className="text-sm text-[#d6006e]">{error}</p>
          )}

          {success && (
            <p className="text-sm text-[#1e3d34] font-semibold">{success}</p>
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
    <div className="order-summary bg-white border-2 border-[#191016] rounded-xl p-6 sticky top-6">
      <h3 className="text-lg text-[#191016] mb-4" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>Order Summary</h3>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between">
          <span className="text-[#6f6259]">Subtotal</span>
          <span className="font-semibold text-[#191016]">${subtotal.toFixed(2)}</span>
        </div>

        {shippingCharge > 0 && (
          <div className="flex justify-between">
            <span className="text-[#6f6259]">Shipping</span>
            <span className="font-semibold text-[#191016]">${shippingCharge.toFixed(2)}</span>
          </div>
        )}

        {discount > 0 && (
          <div className="flex justify-between">
            <span className="text-[#6f6259]">Discount</span>
            <span className="font-semibold text-[#d6006e]">-${discount.toFixed(2)}</span>
          </div>
        )}

        {couponDiscount > 0 && (
          <div className="flex justify-between">
            <span className="text-[#6f6259]">Coupon Discount</span>
            <span className="font-semibold text-[#d6006e]">-${couponDiscount.toFixed(2)}</span>
          </div>
        )}

        {taxAmount > 0 && (
          <div className="flex justify-between">
            <span className="text-[#6f6259]">Tax</span>
            <span className="font-semibold text-[#191016]">${taxAmount.toFixed(2)}</span>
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

      <div className="border-t-2 border-[#191016] mb-4"></div>

      <div className="flex justify-between items-baseline mb-4">
        <span className="text-[#191016]" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', fontSize: '20px' }}>Total</span>
        <span className="text-[#d6006e]" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', fontSize: '24px' }}>${totalAmount.toFixed(2)}</span>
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
      <div className="checkout-empty text-center py-16 bg-[#faf6f1]">
        <div className="text-6xl mb-4">🛒</div>
        <h2 className="text-2xl text-[#191016] mb-2" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>Your cart is empty</h2>
        <p className="text-[#6f6259] mb-6">Add some items to your cart before checking out.</p>
        <button
          onClick={onBackToCart}
          className="bg-[#d6006e] text-white px-6 py-3 rounded-full font-bold hover:bg-[#ff5aa8]"
        >
          Go to Cart
        </button>
      </div>
    );
  }

  return (
    <div className="checkout-page max-w-7xl mx-auto px-4 py-8 bg-[#faf6f1]">
      {/* Header */}
      <div className="checkout-header mb-8">
        <div className="flex items-center gap-2 text-sm text-[#6f6259] mb-4">
          <button onClick={onBackToCart} className="hover:text-[#d6006e]">Cart</button>
          <span>›</span>
          <span className="font-semibold text-[#191016]">Checkout</span>
        </div>
        <h1 className="text-4xl text-[#191016]" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', letterSpacing: '-0.02em' }}>Checkout</h1>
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
            <h3 className="text-lg text-[#191016] mb-4" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>Order Notes (Optional)</h3>
            <textarea
              value={notes || ""}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="Special instructions for your order..."
              rows={3}
              className="w-full px-4 py-3 border-2 border-[#e0d5c8] rounded-xl focus:outline-none focus:border-[#191016]"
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
                className="w-4 h-4 accent-[#d6006e] border-[#191016] rounded"
              />
              <label htmlFor="terms" className="text-sm text-[#6f6259]">
                I agree to the <a href="/terms" className="text-[#d6006e] hover:text-[#ff5aa8] font-semibold">Terms & Conditions</a>
              </label>
            </div>

            <button
              onClick={handleCreateOrder}
              disabled={!canProceedToPayment || !agreeToTerms || isCreatingOrder}
              className="w-full bg-[#d6006e] text-white py-4 px-6 rounded-full font-bold text-lg hover:bg-[#ff5aa8] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isCreatingOrder ? "Placing Order..." : `Place order - $${totalAmount.toFixed(2)}`}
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