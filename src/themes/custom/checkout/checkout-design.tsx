"use client";

import {
	useState,
	useEffect,
	CartItem,
	AddressItem,
	PaymentType,
	PaymentGateway,
	CheckoutFormData,
	OrderItem,
	Image,
	AddAddressForm,
} from "../../imports";

export interface CheckoutDesignProps {
  cartItems: CartItem[];
  cartCount: number;
  subtotal: number;
  isEmpty: boolean;
  isBuyNowCheckout?: boolean;
  isLoadingBuyNowProduct?: boolean;
  buyNowLoading?: boolean;
  product?: any;
  addresses: AddressItem[];
  selectedAddress?: AddressItem;
  addressesLoading: boolean;
  addressError: string | null;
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
  isLoading: boolean;
  isCalculatingShipping: boolean;
  isApplyingCoupon: boolean;
  isCreatingOrder: boolean;
  error: string | null;
  canProceedToPayment: boolean;
  createdOrder?: OrderItem;
  onSetShippingAddress: (address: AddressItem) => void;
  onSetPaymentType: (type: PaymentType) => void;
  onSetPaymentGateway: (gateway: PaymentGateway) => void;
  onApplyCouponCode: (code: string) => Promise<{success: boolean; message?: string; error?: string}>;
  onRemoveCoupon: () => void;
  onSetNotes: (notes: string) => void;
  onCreateOrder: (formData: CheckoutFormData) => Promise<{success: boolean; data?: OrderItem; message?: string; error?: string}>;
  onClearError: () => void;
  onAddAddress: (addressData: any) => Promise<{success: boolean; data?: AddressItem; error?: string}>;
  onUpdateAddress: (id: number, addressData: any) => Promise<{success: boolean; data?: AddressItem; error?: string}>;
  onDeleteAddress: (id: number) => Promise<{success: boolean; error?: string}>;
  onSetDefaultAddress: (id: number) => Promise<{success: boolean; error?: string}>;
  onBackToCart: () => void;
}

export const CheckoutDesign = ({
  cartItems,
  cartCount,
  subtotal,
  isEmpty,
  isBuyNowCheckout = false,
  isLoadingBuyNowProduct = false,
  buyNowLoading = false,
  product,
  addresses,
  selectedAddress,
  addressesLoading,
  addressError,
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
  isLoading,
  isCalculatingShipping,
  isApplyingCoupon,
  isCreatingOrder,
  error,
  canProceedToPayment,
  onSetShippingAddress,
  onSetPaymentType,
  onSetPaymentGateway,
  onApplyCouponCode,
  onRemoveCoupon,
  onSetNotes,
  onCreateOrder,
  onClearError,
  onAddAddress,
  onUpdateAddress,
  onDeleteAddress,
  onSetDefaultAddress,
  onBackToCart,
}: CheckoutDesignProps) => {
  const [couponInput, setCouponInput] = useState('');
  const [showAddressForm, setShowAddressForm] = useState(addresses.length === 0);
  const [addressExpanded, setAddressExpanded] = useState(false);
  const [loading, setLoading] = useState(false);
  const [orderNote, setOrderNote] = useState(notes || '');
  
  // Show address form when no addresses are available
  useEffect(() => {
    if (!addressesLoading && addresses.length === 0) {
      setShowAddressForm(true);
    }
  }, [addresses.length, addressesLoading]);
  
  // Payment types - only COD and Online as requested
  const paymentTypes = [
    { type: PaymentType.COD, label: "Cash on Delivery" },
    { type: PaymentType.ONLINE, label: "Online Payment" },
  ];
  
  // Calculate totals following reference pattern
  const { total: totalPrice, subtotal: subtotalPrice } = {
    total: subtotal + shippingCharge + taxAmount - discount - couponDiscount,
    subtotal: subtotal,
  };

  if (isEmpty) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-8 text-center">
            <h1 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h1>
            <p className="text-gray-600 mb-8">Add some items to proceed to checkout.</p>
            <button
              onClick={onBackToCart}
              className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  const handleApplyCoupon = async () => {
    if (couponInput.trim()) {
      const result = await onApplyCouponCode(couponInput.trim());
      if (result.success) {
        setCouponInput('');
      } else if (result.error) {
        alert(result.error);
      }
    }
  };


  const handleConfirmOrder = async () => {
    console.log('🔍 DEBUG: handleConfirmOrder called');
    console.log('🔍 DEBUG: canProceedToPayment:', canProceedToPayment);
    console.log('🔍 DEBUG: selectedAddress:', selectedAddress);
    console.log('🔍 DEBUG: selectedGateway:', selectedGateway);
    console.log('🔍 DEBUG: paymentType:', paymentType);
    console.log('🔍 DEBUG: cartItems:', cartItems);
    
    if (!canProceedToPayment) {
      console.log('❌ Cannot proceed to payment - validation failed');
      return;
    }
    
    setLoading(true);
    const formData: CheckoutFormData = {
      shippingAddressId: selectedAddress!.id,
      paymentType,
      paymentGatewayId: selectedGateway?.id,
      couponCode,
      notes: orderNote,
      agreeToTerms: true, // Always true since we removed the checkbox
    };
    
    console.log('🔍 DEBUG: Calling onCreateOrder with formData:', formData);
    
    try {
      const result = await onCreateOrder(formData);
      console.log('🔍 DEBUG: Order result:', result);
      
      if (result.success) {
        // Order created successfully - navigation will be handled by the container
        console.log('✅ Order created successfully:', result.data);
      } else if (result.error) {
        console.log('❌ Order creation failed:', result.error);
        alert(result.error);
      }
    } catch (error) {
      console.error('💥 Order creation failed with exception:', error);
      alert('Failed to create order. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  
  // Use the canProceedToPayment prop from container instead of local calculation
  const disabled = loading || !canProceedToPayment;
  
  // Debug logging
  console.log('🔍 BUTTON DEBUG: disabled:', disabled);
  console.log('🔍 BUTTON DEBUG: loading:', loading);
  console.log('🔍 BUTTON DEBUG: cartItems.length:', cartItems.length);
  console.log('🔍 BUTTON DEBUG: selectedAddress:', !!selectedAddress);
  console.log('🔍 BUTTON DEBUG: selectedGateway:', !!selectedGateway);
  console.log('🔍 BUTTON DEBUG: canProceedToPayment:', canProceedToPayment);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 mb-6">
        <nav className="flex" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <a href="/" className="text-gray-700 hover:text-gray-900 text-sm font-medium">
                Home
              </a>
            </li>
            <li className="inline-flex items-center">
              <svg className="w-6 h-6 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-gray-500 ml-1 md:ml-2 text-sm font-medium">Checkout</span>
            </li>
          </ol>
        </nav>
      </div>
      
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Left Column - Main Content */}
          <div className="lg:col-span-2 space-y-8">

            {/* Error Display */}
            {error && (
              <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                <div className="flex justify-between items-center">
                  <p className="text-red-800">{error}</p>
                  <button
                    onClick={onClearError}
                    className="text-red-600 hover:text-red-800"
                  >
                    ×
                  </button>
                </div>
              </div>
            )}
            {/* Shipping Details Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-semibold text-gray-900">Shipping Details</h3>
                {!showAddressForm && addresses.length > 0 && (
                  <button
                    className="text-blue-600 hover:text-blue-700 text-sm font-medium flex items-center gap-1"
                    onClick={() => setShowAddressForm(true)}
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                    </svg>
                    Add new address
                  </button>
                )}
              </div>

              {addressesLoading ? (
                <div className="text-center py-4">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto"></div>
                </div>
              ) : (
                <div className="space-y-3">
                  
                  {addresses.map((address, index) => {
                    if (!addressExpanded && index > 2) return null;
                    if (!addressExpanded && index === 2 && addresses.length > 3) {
                      return (
                        <button
                          key={index}
                          className="w-full p-4 border border-gray-200 rounded-lg text-center text-blue-600 hover:bg-blue-50"
                          onClick={() => setAddressExpanded(true)}
                        >
                          View {addresses.length - 2} more addresses
                        </button>
                      );
                    }
                    
                    const isSelected = selectedAddress?.id === address.id;
                    
                    return (
                      <button
                        key={address.id}
                        className={`w-full p-4 border rounded-lg text-left transition-colors ${
                          isSelected
                            ? 'border-blue-500 bg-blue-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                        onClick={() => onSetShippingAddress(address)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-grow">
                            <h4 className="font-medium text-gray-900">{address.name}</h4>
                            <p className="text-sm text-gray-600 mt-1">{address.address}</p>
                            <p className="text-sm text-gray-600">{address.phone}</p>
                            {address.isDefault && (
                              <span className="inline-block mt-1 px-2 py-1 text-xs bg-green-100 text-green-800 rounded">
                                Default
                              </span>
                            )}
                          </div>
                          <div className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                            isSelected ? 'border-blue-500' : 'border-gray-300'
                          }`}>
                            {isSelected && <div className="w-2 h-2 bg-blue-500 rounded-full"></div>}
                          </div>
                        </div>
                      </button>
                    );
                  })}
                  
                  {!addressesLoading && addresses.length === 0 && !showAddressForm && (
                    <div className="text-center py-8">
                      <p className="text-gray-500 font-medium">Please add your shipping address</p>
                    </div>
                  )}
                </div>
              )}

              {/* Add Address Form */}
              {showAddressForm && (
                <div className={`mt-4 p-4 ${addresses.length === 0 ? 'bg-white' : 'bg-gray-50 border-2 border-dashed border-gray-300'} rounded-lg`}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-base font-medium text-gray-900">
                      {addresses.length === 0 ? 'Shipping Address' : 'Add New Address'}
                    </h4>
                    {addresses.length > 0 && (
                      <button
                        onClick={() => setShowAddressForm(false)}
                        className="text-gray-400 hover:text-gray-600 text-lg"
                      >
                        ×
                      </button>
                    )}
                  </div>
                  
                  <AddAddressForm
                    onSubmit={async (formData) => {
                      try {
                        await onAddAddress(formData);
                        if (addresses.length > 0) {
                          setShowAddressForm(false);
                        }
                      } catch (error) {
                        console.error('Failed to add address:', error);
                      }
                    }}
                    onCancel={addresses.length > 0 ? (() => setShowAddressForm(false)) : undefined}
                    isGuestCheckout={addresses.length === 0 && !addressesLoading}
                    showSaveOption={true}
                  />
                </div>
              )}

            </div>

            {/* Order Products Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Products</h3>

              <div className="space-y-4">
                {cartItems.map((cartItem, index) => {
                  const sku = cartItem?.sku;
                  const product = cartItem?.product;
                  const price = sku?.discountedPrice || sku?.price || cartItem.price || 0;

                  return (
                    <div key={index} className="flex items-start gap-4 p-3 hover:bg-gray-50 rounded-lg">
                      <div className="w-16 h-16 relative overflow-hidden rounded-md bg-gray-100 flex-shrink-0">
                        {product?.thumbnail ? (
                          <Image
                            src={product.thumbnail}
                            alt={product?.name}
                            fill
                            className="object-cover"
                            sizes="64px"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                            No Image
                          </div>
                        )}
                      </div>

                      <div className="flex-grow">
                        <h4 className="font-medium text-gray-900 mb-1">
                          {product?.name}
                        </h4>
                        
                        {sku?.attributes && sku.attributes.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-2">
                            {sku.attributes.map((attr: any, attrIndex: number) => (
                              <span key={attrIndex} className="text-sm bg-gray-100 text-gray-600 px-2 py-1 rounded">
                                {attr.value}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          <p className="text-lg font-semibold text-gray-900">
                            ${(price * cartItem.quantity).toFixed(2)}
                          </p>
                          <span className="text-sm text-gray-600">
                            Quantity: <span className="font-semibold">{cartItem.quantity}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Payment Method Section */}
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Payment</h3>

              {/* Payment Type Selection */}
              <div className="flex gap-4 flex-wrap mb-6">
                {paymentTypes.map((item, index) => {
                  // Hide certain payment types based on conditions
                  if (item.type === PaymentType.ONLINE && paymentGateways.length === 0) return null;
                  if (item.type === PaymentType.COD && totalPrice > 10000) return null; // Example COD limit

                  return (
                    <button
                      key={index}
                      className="flex items-center gap-2"
                      onClick={() => {
                        onSetPaymentType(item.type);
                        // Auto-select appropriate gateway based on payment type
                        if (item.type === PaymentType.COD) {
                          const codGateway = paymentGateways.find((g: any) => g.slug === "cod");
                          if (codGateway) onSetPaymentGateway(codGateway);
                        } else if (item.type === PaymentType.ONLINE) {
                          const onlineGateway = paymentGateways.find((g: any) => g.slug === "online");
                          if (onlineGateway) onSetPaymentGateway(onlineGateway);
                        }
                      }}
                    >
                      <div className="w-4 h-4 border border-gray-300 rounded-full flex items-center justify-center">
                        <div className={`w-2 h-2 bg-blue-600 rounded-full transition-transform ${
                          paymentType === item.type ? 'scale-100' : 'scale-0'
                        }`}></div>
                      </div>
                      <p className="text-sm font-medium text-gray-700">{item.label}</p>
                    </button>
                  );
                })}
              </div>

              {/* Payment Gateway Selection */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {paymentGateways.map((gateway: any, index: number) => {
                  const isActive = gateway.id === selectedGateway?.id;

                  return (
                    <button
                      key={index}
                      className={`p-4 border rounded-lg transition-colors ${
                        isActive
                          ? 'border-blue-500 bg-blue-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                      onClick={() => onSetPaymentGateway(gateway)}
                    >
                      <div className="aspect-[2/1] relative">
                        {gateway.image ? (
                          <Image
                            src={gateway.image}
                            alt={gateway.name}
                            fill
                            className="object-contain"
                            sizes="(max-width: 640px) 50vw, 33vw"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center bg-gray-100 rounded">
                            <span className="text-sm font-medium text-gray-600">{gateway.name}</span>
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>

              {paymentGateways.length === 0 && (
                <div className="text-center py-8">
                  <p className="text-gray-500">No payment methods available</p>
                </div>
              )}

              {/* Order Notes */}
              <div className="mt-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Order Notes (Optional)
                </label>
                <textarea
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  rows={3}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Any special instructions for your order..."
                />
              </div>

            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 sticky top-8">
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>

              {/* Products in Summary */}
              <div className="space-y-4 mb-6">
                {cartItems.map((cartItem, index) => {
                  const sku = cartItem?.sku;
                  const product = cartItem?.product;
                  const price = sku?.discountedPrice || sku?.price || cartItem.price || 0;

                  return (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-12 h-12 relative overflow-hidden rounded-md bg-gray-100 flex-shrink-0">
                        {product?.thumbnail ? (
                          <Image
                            src={product.thumbnail}
                            alt={product?.name}
                            fill
                            className="object-cover"
                            sizes="48px"
                          />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                            No Image
                          </div>
                        )}
                      </div>

                      <div className="flex-grow min-w-0">
                        <h4 className="font-medium text-gray-900 text-sm mb-1 truncate">
                          {product?.name}
                        </h4>
                        
                        {sku?.attributes && sku.attributes.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-1">
                            {sku.attributes.map((attr: any, attrIndex: number) => (
                              <span key={attrIndex} className="text-xs bg-gray-100 text-gray-600 px-1 py-0.5 rounded">
                                {attr.value}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          {cartItem.quantity > 1 && (
                            <span className="text-sm text-gray-600 font-medium">
                              x{cartItem.quantity}
                            </span>
                          )}
                          <p className="text-sm font-semibold text-gray-900">
                            ${(price * cartItem.quantity).toFixed(2)}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Pricing Breakdown */}
              <div className="space-y-2 mb-4">
                <div className="flex justify-between">
                  <p className="text-gray-600">Subtotal</p>
                  <p className="font-medium text-gray-900">${subtotalPrice.toFixed(2)}</p>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-gray-600">Discount</span>
                    <span className="text-green-600">-${discount.toFixed(2)}</span>
                  </div>
                )}

                {couponDiscount > 0 && (
                  <div className="flex justify-between items-center">
                    <div className="flex items-center justify-between">
                      <p className="text-gray-600">Discount</p>
                      <button
                        className="text-sm text-red-600 font-medium underline ml-2"
                        onClick={onRemoveCoupon}
                      >
                        Remove
                      </button>
                    </div>
                    <p className="font-medium text-green-600">
                      -${couponDiscount.toFixed(2)}
                    </p>
                  </div>
                )}

                <div className="flex justify-between">
                  <p className="text-gray-600">Shipping</p>
                  <p className="font-medium text-gray-900">
                    {shippingCharge === 0 
                      ? "FREE" 
                      : `$${shippingCharge.toFixed(2)}`
                    }
                  </p>
                </div>

                {taxAmount > 0 && (
                  <div className="flex justify-between">
                    <p className="text-gray-600">Tax</p>
                    <p className="font-medium text-gray-900">${taxAmount.toFixed(2)}</p>
                  </div>
                )}

                <div className="border-t border-gray-200 pt-2">
                  <div className="flex justify-between">
                    <p className="text-lg font-semibold text-gray-900">TOTAL</p>
                    <p className="text-lg font-bold text-gray-900">${totalPrice.toFixed(2)}</p>
                  </div>
                </div>
              </div>

              {/* Coupon Section */}
              {!couponCode && (
                <div className="border border-gray-200 rounded-lg p-4 mb-4">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleApplyCoupon();
                    }}
                  >
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Gift Card / Discount code
                    </label>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                        placeholder="Enter your code"
                        required
                        value={couponInput}
                        onChange={(e) => setCouponInput(e.target.value)}
                      />

                      <button
                        type="submit"
                        className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 disabled:opacity-50 text-sm font-medium"
                        disabled={isApplyingCoupon || !couponInput.trim()}
                      >
                        Apply
                      </button>
                    </div>
                  </form>
                </div>
              )}


              {/* Confirm Order Button */}
              <button
                className="w-full px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-medium relative"
                disabled={disabled}
                onClick={handleConfirmOrder}
              >
                {loading && (
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  </div>
                )}
                <span className={loading ? "opacity-0" : ""}>
                  Confirm Order
                </span>
              </button>
            </div>
          </div>

          {/* Buy Now Loading Overlay */}
          {buyNowLoading && (
            <div className="fixed inset-0 bg-black/20 flex items-center justify-center z-50">
              <div className="bg-white rounded-lg p-8 text-center max-w-sm mx-4">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Loading Product...</h3>
                <p className="text-gray-600">Please wait while we prepare your checkout.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};