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
	getS3ImageUrl,
} from "../../imports";
import type { DeliveryChargeItem, DeliveryChargeSettings } from "../../imports";
import CheckoutCustomFields from "@/components/checkout/checkout-custom-fields";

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
  /**
   * Live form data as the shopper types.
   *
   * AddAddressForm has NO submit button — it publishes through `onChange`.
   * Wire this or a GUEST CAN NEVER ORDER: nothing reads the address they
   * typed, so name/phone/street stay empty, canProceedToPayment keeps
   * refusing, and Place Order sits disabled with nothing explaining why.
   */
  onAddressFormChange?: (formData: Partial<any>) => void;
  /**
   * The shop's delivery types.
   *
   * The picker is the THEME's to render — the container only reads the choice
   * back off `selectedAddress.deliveryType`. Ship no picker and, on any shop
   * that configures delivery charges, the shopper has nothing to select: the
   * container refuses the order because no delivery type was ever set. A theme
   * reached a live store like this and could not take a single order.
   */
  deliveryBaseCharges?: DeliveryChargeItem[];
  onAddAddress: (addressData: any) => Promise<{success: boolean; data?: AddressItem; error?: string}>;
  onUpdateAddress: (id: number, addressData: any) => Promise<{success: boolean; data?: AddressItem; error?: string}>;
  onDeleteAddress: (id: number) => Promise<{success: boolean; error?: string}>;
  onSetDefaultAddress: (id: number) => Promise<{success: boolean; error?: string}>;
  onBackToCart: () => void;
  // On-page "Order Form (Checkout)" landing widget support. Optional so the
  // normal store checkout — which never passes them — is unaffected.
  isLandingPage?: boolean;
  showAdditionalDetails?: boolean;
  onUpdateQuantity?: (skuId: number, quantity: number) => void;
  onRemoveFromLandingCart?: (skuId: number) => void;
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
  onAddressFormChange,
  deliveryBaseCharges = [],
  onUpdateAddress,
  onDeleteAddress,
  onSetDefaultAddress,
  onBackToCart,
  isLandingPage = false,
  showAdditionalDetails = true,
  onUpdateQuantity,
  onRemoveFromLandingCart,
}: CheckoutDesignProps) => {
  const [couponInput, setCouponInput] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);
  const [showAddressForm, setShowAddressForm] = useState(addresses.length === 0);

  // ---- Delivery options -----------------------------------------------------
  // The shop's delivery types arrive as `deliveryBaseCharges`; picking one sets
  // `deliveryType` + `deliveryChargeId` on the shipping address, which is what
  // the container reads to price shipping and to let the order through. Delete
  // this section and the theme cannot take an order on any shop that defines
  // delivery charges.

  /** Fall back to a readable label when the merchant left `name` empty. */
  const deliveryLabel = (name: string | null, type: string): string => {
    if (name && name.trim()) return name;
    const known: Record<string, string> = {
      inside_dhaka: "Inside Dhaka",
      outside_dhaka: "Outside Dhaka",
      express_delivery: "Express Delivery",
      store_pickup: "Store Pickup",
      same_day: "Same Day Delivery",
      next_day: "Next Day Delivery",
      standard: "Standard Delivery",
      priority: "Priority Delivery",
    };
    return (
      known[type] ||
      type
        .split("_")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ")
    );
  };

  /** Per-type extras (delivery note, COD availability) live in a JSON blob. */
  const deliverySettings = (settings?: string): DeliveryChargeSettings => {
    if (!settings) return {};
    try {
      return JSON.parse(settings);
    } catch {
      return {};
    }
  };

  // The address stores whichever of name/type it was set from, so match on all.
  const isDeliverySelected = (dc: DeliveryChargeItem) =>
    selectedAddress?.deliveryType === deliveryLabel(dc.name, dc.type) ||
    selectedAddress?.deliveryType === dc.name ||
    selectedAddress?.deliveryType === dc.type;

  /**
   * Whether Cash on Delivery may be offered, per the MERCHANT's setting on the
   * delivery option the shopper actually picked.
   *
   * This used to be `totalPrice > 10000` — a hardcoded ceiling with an "Example
   * COD limit" comment, which every theme scaffolded from this kit inherited and
   * shipped. It is not platform behaviour (app-03's own `general` theme has no
   * such rule), it is invisible to the merchant, and on a COD-first storefront it
   * silently contradicts the shop's own promise: past the threshold the COD
   * option simply vanished mid-checkout with no explanation, which reads to a
   * shopper as the payment toggle being broken.
   *
   * `disableCOD` is the real, merchant-facing switch — the delivery-option cards
   * below already surface it. Gate on that instead, and say so when COD is off
   * rather than removing the control.
   */
  const codDisabledByDelivery = deliveryBaseCharges.some(
    (dc) => isDeliverySelected(dc) && deliverySettings(dc.settings).disableCOD
  );

  const chooseDelivery = (dc: DeliveryChargeItem) => {
    // Before the form is filled there is no address to hang the choice on, so
    // carry it on a shell one. Validation still holds the order back until the
    // shopper fills name/phone/address — this only makes the choice visible.
    const base =
      selectedAddress ??
      ({
        id: 999,
        name: "",
        phone: "",
        email: "",
        address: "",
        countryId: 1,
        cityId: 1,
        postalCode: "",
        isDefault: false,
        createdAt: new Date(),
        updatedAt: new Date(),
      } as unknown as AddressItem);
    onSetShippingAddress({
      ...base,
      deliveryType: dc.type,
      deliveryChargeId: dc.id,
    } as AddressItem);
  };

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
      <div className="min-h-screen bg-[#faf6f1] py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-xl border-2 border-[#191016] p-8 text-center">
            <h1 className="text-2xl text-[#191016] mb-4" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>Your cart is empty</h1>
            <p className="text-[#6f6259] mb-8">Add some items to proceed to checkout.</p>
            <button
              onClick={onBackToCart}
              className="px-6 py-3 bg-[#d6006e] text-white rounded-full font-bold hover:bg-[#ff5aa8] transition-colors"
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
      setCouponError(null);
      const result = await onApplyCouponCode(couponInput.trim());
      if (result.success) {
        setCouponInput('');
      } else {
        // Inline, never alert(): a browser dialog interrupts checkout and, once
        // dismissed, leaves no record of why the coupon was refused. Restyle
        // this <p> to your theme — do not remove it.
        setCouponError(result.error || 'Could not apply this coupon');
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
    <div className="min-h-screen bg-[#faf6f1] py-8">
      {/* Breadcrumb — hidden on the on-page landing checkout (no store nav) */}
      {!isLandingPage && (
      <div className="container mx-auto px-4 mb-6">
        <nav className="flex" aria-label="Breadcrumb">
          <ol className="inline-flex items-center space-x-1 md:space-x-3">
            <li className="inline-flex items-center">
              <a href="/" className="text-[#191016] hover:text-[#d6006e] text-sm font-semibold">
                Home
              </a>
            </li>
            <li className="inline-flex items-center">
              <svg className="w-6 h-6 text-[#c9bbac]" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
              <span className="text-[#6f6259] ml-1 md:ml-2 text-sm font-semibold">Checkout</span>
            </li>
          </ol>
        </nav>
      </div>
      )}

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
            <div className="bg-white rounded-xl border-2 border-[#191016] p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg text-[#191016]" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>Shipping Details</h3>
                {!showAddressForm && addresses.length > 0 && (
                  <button
                    className="text-[#d6006e] hover:text-[#ff5aa8] text-sm font-semibold flex items-center gap-1"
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
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#d6006e] mx-auto"></div>
                </div>
              ) : (
                <div className="space-y-3">
                  
                  {addresses.map((address, index) => {
                    if (!addressExpanded && index > 2) return null;
                    if (!addressExpanded && index === 2 && addresses.length > 3) {
                      return (
                        <button
                          key={index}
                          className="w-full p-4 border-2 border-[#e0d5c8] rounded-xl text-center text-[#d6006e] font-semibold hover:bg-[#fdf2f8]"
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
                        className={`w-full p-4 border-2 rounded-xl text-left transition-colors ${
                          isSelected
                            ? 'border-[#191016] bg-[#fdf2f8]'
                            : 'border-[#e0d5c8] hover:border-[#191016]'
                        }`}
                        onClick={() => onSetShippingAddress(address)}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-grow">
                            <h4 className="font-semibold text-[#191016]">{address.name}</h4>
                            <p className="text-sm text-[#6f6259] mt-1">{address.address}</p>
                            <p className="text-sm text-[#6f6259]">{address.phone}</p>
                            {address.isDefault && (
                              <span className="inline-block mt-1 px-2 py-1 text-xs bg-[#fdf2f8] text-[#d6006e] font-semibold rounded-full">
                                Default
                              </span>
                            )}
                          </div>
                          <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center ${
                            isSelected ? 'border-[#d6006e]' : 'border-[#c9bbac]'
                          }`}>
                            {isSelected && <div className="w-2.5 h-2.5 bg-[#d6006e] rounded-full"></div>}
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
                <div className={`mt-4 p-4 ${addresses.length === 0 ? 'bg-white' : 'bg-[#faf6f1] border-2 border-dashed border-[#191016]'} rounded-xl`}>
                  <div className="flex items-center justify-between mb-3">
                    <h4 className="text-base font-bold text-[#191016]">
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
                    onChange={onAddressFormChange}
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

              {/* Delivery option — hidden when the shop defines none. */}
              {deliveryBaseCharges.length > 0 && (
                <div className="mt-6 border-t border-gray-200 pt-6">
                  <h4 className="mb-3 text-sm font-semibold text-gray-900">
                    Delivery option
                  </h4>

                  <div className="flex flex-col gap-2.5">
                    {deliveryBaseCharges.map((dc) => {
                      const active = isDeliverySelected(dc);
                      const dcSettings = deliverySettings(dc.settings);

                      return (
                        <button
                          key={dc.id}
                          type="button"
                          onClick={() => chooseDelivery(dc)}
                          className={`flex w-full items-start gap-3 rounded-lg border p-3.5 text-left transition-colors ${
                            active
                              ? "border-gray-900 bg-gray-50"
                              : "border-gray-200 bg-white hover:border-gray-300"
                          }`}
                        >
                          <span
                            className={`mt-0.5 h-[18px] w-[18px] flex-none rounded-full border-[5px] ${
                              active ? "border-gray-900" : "border-gray-300"
                            } bg-white`}
                          />
                          <span className="min-w-0 flex-1">
                            <span className="flex items-center justify-between gap-3">
                              <span className="text-sm text-gray-900">
                                {deliveryLabel(dc.name, dc.type)}
                              </span>
                              <span className="flex-none text-sm font-semibold text-gray-900">
                                {dc.charge}
                              </span>
                            </span>
                            {dcSettings.deliveryText && (
                              <span className="mt-1 block text-xs text-gray-500">
                                {dcSettings.deliveryText}
                              </span>
                            )}
                            {dcSettings.disableCOD && (
                              <span className="mt-1 block text-xs text-amber-700">
                                Cash on delivery unavailable for this option
                              </span>
                            )}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

            </div>

            {/* Additional details (custom checkout fields). On the landing
                order form, shown right after Shipping Details when enabled;
                self-hides when the shop has no active fields. On the normal
                checkout the container appends it below instead (unchanged). */}
            {isLandingPage && showAdditionalDetails && (
              <CheckoutCustomFields />
            )}

            {/* Order Products Section — hidden on landing (the Order Summary
                already lists items). */}
            {!isLandingPage && (
            <div className="bg-white rounded-xl border-2 border-[#191016] p-6">
              <h3 className="text-lg text-[#191016] mb-4" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>Order Products</h3>

              <div className="space-y-4">
                {cartItems.map((cartItem, index) => {
                  const sku = cartItem?.sku;
                  const product = cartItem?.product;
                  const price = sku?.discountedPrice || sku?.price || cartItem.price || 0;

                  return (
                    <div key={index} className="flex items-start gap-4 p-3 hover:bg-[#faf6f1] rounded-xl">
                      <div className="w-16 h-20 relative overflow-hidden rounded-lg bg-[#efe6dc] rangeen-weave flex-shrink-0">
                        {product?.thumbnail ? (
                          <Image
                            src={getS3ImageUrl(product.thumbnail)}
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
                        <h4 className="font-semibold text-[#191016] mb-1">
                          {product?.name}
                        </h4>

                        {sku?.attributes && sku.attributes.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-2">
                            {sku.attributes.map((attr: any, attrIndex: number) => (
                              <span key={attrIndex} className="text-sm bg-[#faf6f1] border border-[#e0d5c8] text-[#6f6259] px-2 py-1 rounded-full">
                                {attr.value}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          <p className="text-lg font-bold text-[#191016]">
                            ${(price * cartItem.quantity).toFixed(2)}
                          </p>
                          <span className="text-sm text-[#6f6259]">
                            Quantity: <span className="font-semibold text-[#191016]">{cartItem.quantity}</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
            )}

            {/* Payment Method Section */}
            <div className="bg-white rounded-xl border-2 border-[#191016] p-6">
              <h3 className="text-lg text-[#191016] mb-4" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>Select Payment</h3>

              {/* Payment Type Selection */}
              <div className="flex gap-4 flex-wrap mb-6">
                {paymentTypes.map((item, index) => {
                  // A shop with no gateways genuinely cannot take an online
                  // payment, so that one is hidden. COD is NOT hidden on a total
                  // — see `codDisabledByDelivery` above; it is disabled with a
                  // reason so the shopper can see why and switch delivery option.
                  if (item.type === PaymentType.ONLINE && paymentGateways.length === 0) return null;
                  const codBlocked =
                    item.type === PaymentType.COD && codDisabledByDelivery;

                  return (
                    <button
                      key={index}
                      type="button"
                      disabled={codBlocked}
                      title={
                        codBlocked
                          ? "Cash on delivery is not available for the selected delivery option"
                          : undefined
                      }
                      className={`flex items-center gap-2 ${
                        codBlocked ? "cursor-not-allowed opacity-50" : ""
                      }`}
                      onClick={() => {
                        if (codBlocked) return;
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
                      <div className="w-5 h-5 border-2 border-[#c9bbac] rounded-full flex items-center justify-center">
                        <div className={`w-2.5 h-2.5 bg-[#d6006e] rounded-full transition-transform ${
                          paymentType === item.type ? 'scale-100' : 'scale-0'
                        }`}></div>
                      </div>
                      <p className="text-sm font-semibold text-[#191016]">{item.label}</p>
                    </button>
                  );
                })}
              </div>

              {/* Say why, instead of letting the option quietly disappear. */}
              {codDisabledByDelivery && (
                <p className="-mt-3 mb-6 text-xs text-[#a4491f]">
                  Cash on delivery is not available for the selected delivery
                  option. Choose another delivery option to pay on delivery.
                </p>
              )}

              {/* Payment Gateway Selection */}
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {paymentGateways.map((gateway: any, index: number) => {
                  const isActive = gateway.id === selectedGateway?.id;

                  return (
                    <button
                      key={index}
                      className={`p-4 border-2 rounded-xl transition-colors ${
                        isActive
                          ? 'border-[#191016] bg-[#fdf2f8]'
                          : 'border-[#e0d5c8] hover:border-[#191016]'
                      }`}
                      onClick={() => onSetPaymentGateway(gateway)}
                    >
                      <div className="aspect-[2/1] relative">
                        {gateway.image ? (
                          <Image
                            src={getS3ImageUrl(gateway.image)}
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
                <label className="block text-sm font-semibold text-[#191016] mb-2">
                  Order Notes (Optional)
                </label>
                <textarea
                  value={orderNote}
                  onChange={(e) => setOrderNote(e.target.value)}
                  rows={3}
                  className="w-full px-4 py-3 border-2 border-[#e0d5c8] rounded-xl focus:outline-none focus:border-[#191016]"
                  placeholder="Any special instructions for your order..."
                />
              </div>

            </div>
          </div>

          {/* Right Column - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border-2 border-[#191016] p-6 sticky top-8">
              <h3 className="text-lg text-[#191016] mb-4" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>Order Summary</h3>

              {/* Products in Summary */}
              <div className="space-y-4 mb-6">
                {cartItems.map((cartItem, index) => {
                  const sku = cartItem?.sku;
                  const product = cartItem?.product;
                  const price = sku?.discountedPrice || sku?.price || cartItem.price || 0;

                  return (
                    <div key={index} className="flex items-start gap-3">
                      <div className="w-12 h-14 relative overflow-hidden rounded-lg bg-[#efe6dc] rangeen-weave flex-shrink-0">
                        {product?.thumbnail ? (
                          <Image
                            src={getS3ImageUrl(product.thumbnail)}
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
                        <h4 className="font-semibold text-[#191016] text-sm mb-1 truncate">
                          {product?.name}
                        </h4>

                        {sku?.attributes && sku.attributes.length > 0 && (
                          <div className="flex flex-wrap gap-1 mb-1">
                            {sku.attributes.map((attr: any, attrIndex: number) => (
                              <span key={attrIndex} className="text-xs bg-[#faf6f1] border border-[#e0d5c8] text-[#6f6259] px-1.5 py-0.5 rounded-full">
                                {attr.value}
                              </span>
                            ))}
                          </div>
                        )}

                        <div className="flex items-center justify-between">
                          {isLandingPage ? (
                            // Editable quantity + remove for the on-page order form.
                            <div className="flex items-center gap-2">
                              <div className="flex items-center border border-[#e0d5c8] rounded-full">
                                <button
                                  type="button"
                                  aria-label="Decrease quantity"
                                  className="w-6 h-6 flex items-center justify-center text-[#191016] hover:text-[#d6006e] disabled:opacity-40"
                                  disabled={cartItem.quantity <= 1}
                                  onClick={() => onUpdateQuantity?.(cartItem.skuId, cartItem.quantity - 1)}
                                >
                                  −
                                </button>
                                <span className="min-w-[1.5rem] text-center text-sm font-semibold text-[#191016]">
                                  {cartItem.quantity}
                                </span>
                                <button
                                  type="button"
                                  aria-label="Increase quantity"
                                  className="w-6 h-6 flex items-center justify-center text-[#191016] hover:text-[#d6006e]"
                                  onClick={() => onUpdateQuantity?.(cartItem.skuId, cartItem.quantity + 1)}
                                >
                                  +
                                </button>
                              </div>
                              <button
                                type="button"
                                aria-label="Remove item"
                                className="text-[#c9bbac] hover:text-[#d6006e]"
                                onClick={() => onRemoveFromLandingCart?.(cartItem.skuId)}
                              >
                                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                </svg>
                              </button>
                            </div>
                          ) : (
                            cartItem.quantity > 1 && (
                              <span className="text-sm text-[#6f6259] font-medium">
                                x{cartItem.quantity}
                              </span>
                            )
                          )}
                          <p className="text-sm font-bold text-[#191016]">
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
                  <p className="text-[#6f6259]">Subtotal</p>
                  <p className="font-semibold text-[#191016]">${subtotalPrice.toFixed(2)}</p>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-[#6f6259]">Discount</span>
                    <span className="font-semibold text-[#d6006e]">-${discount.toFixed(2)}</span>
                  </div>
                )}

                {couponDiscount > 0 && (
                  <div className="flex justify-between items-center">
                    <div className="flex items-center justify-between">
                      <p className="text-[#6f6259]">Discount</p>
                      <button
                        className="text-sm text-[#d6006e] font-semibold underline ml-2"
                        onClick={onRemoveCoupon}
                      >
                        Remove
                      </button>
                    </div>
                    <p className="font-semibold text-[#d6006e]">
                      -${couponDiscount.toFixed(2)}
                    </p>
                  </div>
                )}

                <div className="flex justify-between">
                  <p className="text-[#6f6259]">Shipping</p>
                  <p className="font-semibold text-[#191016]">
                    {shippingCharge === 0
                      ? "FREE"
                      : `$${shippingCharge.toFixed(2)}`
                    }
                  </p>
                </div>

                {taxAmount > 0 && (
                  <div className="flex justify-between">
                    <p className="text-[#6f6259]">Tax</p>
                    <p className="font-semibold text-[#191016]">${taxAmount.toFixed(2)}</p>
                  </div>
                )}

                <div className="border-t-2 border-[#191016] pt-3">
                  <div className="flex justify-between items-baseline">
                    <p className="text-[#191016]" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', fontSize: '18px' }}>TOTAL</p>
                    <p className="text-[#d6006e]" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', fontSize: '22px' }}>${totalPrice.toFixed(2)}</p>
                  </div>
                </div>
              </div>

              {/* Coupon Section */}
              {!couponCode && (
                <div className="border-2 border-[#e0d5c8] rounded-xl p-4 mb-4">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      handleApplyCoupon();
                    }}
                  >
                    <label className="block text-sm font-semibold text-[#191016] mb-2">
                      Gift Card / Discount code
                    </label>

                    <div className="flex gap-2">
                      <input
                        type="text"
                        className="flex-1 px-4 py-2 border-2 border-[#e0d5c8] rounded-full focus:outline-none focus:border-[#191016] text-sm"
                        placeholder="Enter your code"
                        required
                        value={couponInput}
                        onChange={(e) => {
                          setCouponInput(e.target.value);
                          if (couponError) setCouponError(null);
                        }}
                      />

                      <button
                        type="submit"
                        className="px-5 py-2 bg-[#191016] text-white rounded-full hover:bg-[#d6006e] disabled:opacity-50 text-sm font-bold transition-colors"
                        disabled={isApplyingCoupon || !couponInput.trim()}
                      >
                        Apply
                      </button>
                    </div>

                    {couponError && (
                      <p role="alert" aria-live="polite" className="mt-2 text-sm text-[#b3261e]">
                        {couponError}
                      </p>
                    )}
                  </form>
                </div>
              )}


              {/* Confirm Order Button */}
              <button
                className="w-full px-6 py-3 bg-[#d6006e] text-white rounded-full hover:bg-[#ff5aa8] transition-colors disabled:opacity-50 disabled:cursor-not-allowed font-bold relative"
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
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#d6006e] mx-auto mb-4"></div>
                <h3 className="text-lg text-[#191016] mb-2" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>Loading Product...</h3>
                <p className="text-[#6f6259]">Please wait while we prepare your checkout.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};