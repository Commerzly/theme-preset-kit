"use client";

import {
	CartItem,
	Image,
	getS3ImageUrl,
} from "../../imports";

export interface CartDesignProps {
  cartItems: CartItem[];
  cartCount: number;
  subtotal: number;
  shippingCharge: number;
  discount: number;
  totalAmount: number;
  isEmpty: boolean;
  isLoading: boolean;
  error: string | null;
  onUpdateQuantity: (itemId: number, quantity: number) => Promise<{success: boolean; message?: string; error?: string}>;
  onRemoveItem: (itemId: number) => Promise<{success: boolean; message?: string; error?: string}>;
  onClearCart: () => Promise<{success: boolean; message?: string; error?: string}>;
  onRefreshCart: () => Promise<void>;
  onProceedToCheckout: () => void;
  onContinueShopping: () => void;
  onClearError: () => void;
}

export const CartDesign = ({
  cartItems,
  cartCount,
  subtotal,
  shippingCharge,
  discount,
  totalAmount,
  isEmpty,
  isLoading,
  error,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onRefreshCart,
  onProceedToCheckout,
  onContinueShopping,
  onClearError,
}: CartDesignProps) => {
  const handleQuantityChange = async (itemId: number, newQuantity: number) => {
    const result = await onUpdateQuantity(itemId, newQuantity);
    if (!result.success && result.error) {
      alert(result.error);
    }
  };

  const handleRemoveItem = async (itemId: number) => {
    if (confirm("Are you sure you want to remove this item from your cart?")) {
      const result = await onRemoveItem(itemId);
      if (!result.success && result.error) {
        alert(result.error);
      }
    }
  };

  const handleClearCart = async () => {
    if (confirm("Are you sure you want to clear your entire cart?")) {
      const result = await onClearCart();
      if (!result.success && result.error) {
        alert(result.error);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-[#faf6f1] flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#d6006e] mx-auto mb-4"></div>
          <p className="text-[#6f6259]">Loading your cart...</p>
        </div>
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div className="min-h-screen bg-[#faf6f1] py-8">
        <div className="container mx-auto px-4 max-w-4xl">
          <div className="bg-white rounded-xl border-2 border-[#191016] p-8 text-center">
            <div className="text-6xl mb-4">🛒</div>
            <h1 className="text-2xl text-[#191016] mb-4" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>Your Cart is Empty</h1>
            <p className="text-[#6f6259] mb-8">
              Looks like you haven't added anything to your cart yet. Start shopping to fill it up!
            </p>
            <button
              onClick={onContinueShopping}
              className="px-8 py-3 bg-[#d6006e] text-white rounded-full font-bold hover:bg-[#ff5aa8] transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#faf6f1] py-8">
      <div className="container mx-auto px-4 max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl text-[#191016] mb-2" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', letterSpacing: '-0.01em' }}>
            Shopping Cart
          </h1>
          <p className="text-[#6f6259]">
            {cartCount} {cartCount === 1 ? 'item' : 'items'} in your cart
          </p>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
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

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-lg text-[#191016]" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>Items</h2>
              <div className="flex gap-2">
                <button
                  onClick={onRefreshCart}
                  className="px-3 py-1 text-sm text-[#191016] hover:bg-[#191016] hover:text-white border-2 border-[#191016] rounded-full font-semibold transition-colors"
                >
                  Refresh
                </button>
                <button
                  onClick={handleClearCart}
                  className="px-3 py-1 text-sm text-[#d6006e] hover:bg-[#d6006e] hover:text-white border-2 border-[#d6006e] rounded-full font-semibold transition-colors"
                >
                  Clear Cart
                </button>
              </div>
            </div>

            {cartItems.map((item) => (
              <CartItemCard
                key={item.id}
                item={item}
                onUpdateQuantity={handleQuantityChange}
                onRemove={handleRemoveItem}
              />
            ))}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl border-2 border-[#191016] p-6 sticky top-8">
              <h2 className="text-lg text-[#191016] mb-4" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>Order summary</h2>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between">
                  <span className="text-[#6f6259]">Subtotal ({cartCount} items)</span>
                  <span className="font-semibold text-[#191016]">${subtotal.toFixed(2)}</span>
                </div>

                {discount > 0 && (
                  <div className="flex justify-between">
                    <span className="text-[#6f6259]">Discount</span>
                    <span className="font-semibold text-[#d6006e]">-${discount.toFixed(2)}</span>
                  </div>
                )}

                {/* The cart runs NO shipping calculation — the charge depends
                    on the delivery option and address chosen at checkout, so
                    `shippingCharge` is 0 here for every shop. Printing that 0 as
                    "FREE" promised free delivery to every visitor and then
                    charged them at checkout. Never render 0 as free on the cart:
                    show a real charge, or say where it gets decided. */}
                <div className="flex justify-between">
                  <span className="text-[#6f6259]">Estimated Shipping</span>
                  <span className="font-semibold text-[#191016]">
                    {shippingCharge > 0
                      ? `$${shippingCharge.toFixed(2)}`
                      : 'Calculated at checkout'}
                  </span>
                </div>

                <div className="border-t-2 border-[#191016] pt-4">
                  <div className="flex justify-between items-baseline">
                    <span className="text-[#191016]" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', fontSize: '20px' }}>Total</span>
                    <span className="text-[#d6006e]" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', fontSize: '24px' }}>${totalAmount.toFixed(2)}</span>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <button
                  onClick={onProceedToCheckout}
                  className="w-full px-6 py-3 bg-[#d6006e] text-white rounded-full hover:bg-[#ff5aa8] transition-colors font-bold disabled:opacity-50"
                  disabled={cartItems.length === 0}
                >
                  Checkout
                </button>

                <button
                  onClick={onContinueShopping}
                  className="w-full px-6 py-3 border-2 border-[#191016] text-[#191016] rounded-full font-bold hover:bg-[#191016] hover:text-white transition-colors"
                >
                  Continue Shopping
                </button>
              </div>

              {/* Security badges */}
              <div className="mt-6 pt-4 border-t border-[#eee2d6]">
                <div className="flex items-center justify-center text-sm text-[#6f6259]">
                  <span className="mr-2">🔒</span>
                  Secure Checkout
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Cart Item Component
const CartItemCard = ({
  item,
  onUpdateQuantity,
  onRemove,
}: {
  item: CartItem;
  onUpdateQuantity: (itemId: number, quantity: number) => void;
  onRemove: (itemId: number) => void;
}) => {
  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity > 0 && newQuantity <= item.sku.stockQuantity) {
      onUpdateQuantity(item.id, newQuantity);
    }
  };

  const itemTotal = item.totalPrice;

  return (
    <div className="bg-white border-2 border-[#191016] rounded-xl p-4">
      <div className="flex items-start gap-4">
        {/* Product Image */}
        <div className="flex-shrink-0 w-20 h-24 relative overflow-hidden rounded-lg bg-[#efe6dc] rangeen-weave">
          {item.product.thumbnail ? (
            <Image
              src={getS3ImageUrl(item.product.thumbnail)}
              alt={item.product.name}
              fill
              className="object-cover"
              sizes="80px"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
              No Image
            </div>
          )}
        </div>

        {/* Product Details */}
        <div className="flex-grow min-w-0">
          <h3 className="font-semibold text-[#191016] mb-1 truncate">{item.product.name}</h3>

          {/* Attributes */}
          {item.sku.attributes && item.sku.attributes.length > 0 && (
            <div className="mb-2">
              {item.sku.attributes.map((attr, index) => (
                <span key={index} className="text-sm text-[#6f6259] mr-2">
                  {attr.key}: {attr.value}
                </span>
              ))}
            </div>
          )}

          {/* Price and Quantity */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-lg font-bold text-[#191016]">
                ${item.sku.discountedPrice.toFixed(2)}
              </span>
              {item.sku.price !== item.sku.discountedPrice && (
                <span className="text-sm text-[#9a8c80] line-through">
                  ${item.sku.price.toFixed(2)}
                </span>
              )}
            </div>

            {/* Quantity Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => handleQuantityChange(item.quantity - 1)}
                disabled={item.quantity <= 1}
                className="w-8 h-8 flex items-center justify-center border-2 border-[#191016] text-[#191016] font-bold rounded-full hover:bg-[#191016] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                -
              </button>

              <span className="w-12 text-center text-sm font-semibold">
                {item.quantity}
              </span>

              <button
                onClick={() => handleQuantityChange(item.quantity + 1)}
                disabled={item.quantity >= item.sku.stockQuantity}
                className="w-8 h-8 flex items-center justify-center border-2 border-[#191016] text-[#191016] font-bold rounded-full hover:bg-[#191016] hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                +
              </button>
            </div>
          </div>

          {/* Item Total and Remove */}
          <div className="flex items-center justify-between mt-3">
            <span className="text-sm text-[#6f6259]">
              Item Total: <span className="font-bold text-[#191016]">${itemTotal.toFixed(2)}</span>
            </span>

            <button
              onClick={() => onRemove(item.id)}
              className="text-sm text-[#d6006e] hover:text-[#ff5aa8] font-semibold"
            >
              Remove
            </button>
          </div>

          {/* Stock Warning */}
          {item.sku.stockQuantity <= 5 && (
            <div className="mt-2 text-sm text-[#d6006e] font-semibold">
              Only {item.sku.stockQuantity} left in stock
            </div>
          )}
        </div>
      </div>
    </div>
  );
};