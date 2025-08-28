"use client";

// themes/default/cart-page.tsx
import { CartItem } from "@/types/api-types";
import Image from "next/image";

// Cart Item Component
const CartItemCard = ({
  item,
  onUpdateQuantity,
  onRemove,
  isLoading
}: {
  item: CartItem;
  onUpdateQuantity: (itemId: number, quantity: number) => void;
  onRemove: (itemId: number) => void;
  isLoading: boolean;
}) => {
  const handleQuantityChange = (newQuantity: number) => {
    if (newQuantity > 0 && newQuantity <= item.sku.stockQuantity) {
      onUpdateQuantity(item.id, newQuantity);
    }
  };

  const itemTotal = item.totalPrice;

  return (
    <div className="cart-item flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-lg">
      {/* Product Image */}
      <div className="cart-item__image flex-shrink-0 w-20 h-20 relative overflow-hidden rounded-md bg-gray-100">
        {item.product.thumbnail ? (
          <Image
            src={item.product.thumbnail}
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
      <div className="cart-item__details flex-grow">
        <h3 className="font-medium text-gray-900 mb-1">{item.product.name}</h3>
        
        {/* Attributes */}
        {item.sku.attributes && item.sku.attributes.length > 0 && (
          <div className="attributes text-sm text-gray-600 mb-2">
            {item.sku.attributes.map((attr, index) => (
              <span key={index}>
                {attr.key}: {attr.value}
                {index < item.sku.attributes.length - 1 && ", "}
              </span>
            ))}
          </div>
        )}

        {/* Price */}
        <div className="price-info flex items-center gap-2">
          <span className="text-lg font-semibold text-gray-900">
            ${(item.sku.discountedPrice || item.sku.price).toFixed(2)}
          </span>
          {item.sku.discountedPrice && item.sku.price > item.sku.discountedPrice && (
            <span className="text-sm text-gray-500 line-through">
              ${item.sku.price.toFixed(2)}
            </span>
          )}
        </div>

        {/* Stock status */}
        {item.sku.stockQuantity < 10 && (
          <p className="text-sm text-orange-600 mt-1">
            Only {item.sku.stockQuantity} left in stock
          </p>
        )}

        {/* Status */}
        {item.status && item.status !== 'active' && (
          <p className="text-sm text-gray-600 mt-1 italic">Status: {item.status}</p>
        )}
      </div>

      {/* Quantity Controls */}
      <div className="cart-item__quantity flex items-center gap-2">
        <button
          onClick={() => handleQuantityChange(item.quantity - 1)}
          disabled={isLoading || item.quantity <= 1}
          className="w-8 h-8 flex items-center justify-center rounded-md border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          -
        </button>
        <span className="w-12 text-center font-medium">{item.quantity}</span>
        <button
          onClick={() => handleQuantityChange(item.quantity + 1)}
          disabled={isLoading || item.quantity >= item.sku.stockQuantity}
          className="w-8 h-8 flex items-center justify-center rounded-md border border-gray-300 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          +
        </button>
      </div>

      {/* Item Total */}
      <div className="cart-item__total text-right">
        <p className="text-lg font-semibold text-gray-900">
          ${itemTotal.toFixed(2)}
        </p>
      </div>

      {/* Remove Button */}
      <button
        onClick={() => onRemove(item.id)}
        disabled={isLoading}
        className="cart-item__remove text-red-500 hover:text-red-700 p-2 disabled:opacity-50"
        title="Remove item"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
        </svg>
      </button>
    </div>
  );
};

// Cart Summary Component
const CartSummary = ({
  subtotal,
  shippingCharge,
  discount,
  totalAmount,
  itemsCount,
  onProceedToCheckout,
  onContinueShopping,
  isLoading
}: {
  subtotal: number;
  shippingCharge: number;
  discount: number;
  totalAmount: number;
  itemsCount: number;
  onProceedToCheckout: () => void;
  onContinueShopping: () => void;
  isLoading: boolean;
}) => {
  return (
    <div className="cart-summary bg-white border border-gray-200 rounded-lg p-6 sticky top-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
      
      <div className="space-y-3 mb-4">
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
        
        {discount > 0 && (
          <div className="flex justify-between">
            <span className="text-green-600">Discount</span>
            <span className="font-medium text-green-600">-${discount.toFixed(2)}</span>
          </div>
        )}
        
        <hr className="border-gray-200" />
        
        <div className="flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span>${totalAmount.toFixed(2)}</span>
        </div>
      </div>

      <div className="space-y-3">
        <button
          onClick={onProceedToCheckout}
          disabled={isLoading}
          className="w-full bg-blue-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
        >
          {isLoading ? "Processing..." : "Proceed to Checkout"}
        </button>
        
        <button
          onClick={onContinueShopping}
          className="w-full border border-gray-300 text-gray-700 py-3 px-4 rounded-lg font-medium hover:bg-gray-50 transition-colors"
        >
          Continue Shopping
        </button>
      </div>

      {/* Security badges */}
      <div className="mt-4 pt-4 border-t border-gray-200">
        <div className="flex items-center justify-center gap-2 text-sm text-gray-600">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
          </svg>
          Secure Checkout
        </div>
      </div>
    </div>
  );
};

// Empty Cart Component
const EmptyCartState = ({
  onContinueShopping
}: {
  onContinueShopping: () => void;
}) => {
  return (
    <div className="empty-cart text-center py-16">
      <div className="empty-cart__icon text-6xl mb-4">🛒</div>
      <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
      <p className="text-gray-600 mb-6">Looks like you haven't added any items to your cart yet.</p>
      <button
        onClick={onContinueShopping}
        className="bg-blue-600 text-white px-6 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
      >
        Start Shopping
      </button>
    </div>
  );
};

// Loading State Component
const CartLoadingState = () => {
  return (
    <div className="cart-loading animate-pulse">
      <div className="space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center gap-4 p-4 bg-white border border-gray-200 rounded-lg">
            <div className="w-20 h-20 bg-gray-200 rounded-md"></div>
            <div className="flex-grow space-y-2">
              <div className="h-5 bg-gray-200 rounded w-3/4"></div>
              <div className="h-4 bg-gray-200 rounded w-1/2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/4"></div>
            </div>
            <div className="w-20 h-8 bg-gray-200 rounded"></div>
            <div className="w-16 h-6 bg-gray-200 rounded"></div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Error State Component
const CartErrorState = ({
  error,
  onRetry,
  onClearError
}: {
  error: string;
  onRetry: () => void;
  onClearError: () => void;
}) => {
  return (
    <div className="cart-error bg-red-50 border border-red-200 rounded-lg p-6 text-center">
      <div className="text-red-400 text-4xl mb-4">⚠️</div>
      <h3 className="text-lg font-medium text-red-800 mb-2">Something went wrong</h3>
      <p className="text-red-700 mb-4">{error}</p>
      <div className="space-x-3">
        <button
          onClick={onRetry}
          className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors"
        >
          Try Again
        </button>
        <button
          onClick={onClearError}
          className="border border-red-300 text-red-700 px-4 py-2 rounded-lg hover:bg-red-50 transition-colors"
        >
          Dismiss
        </button>
      </div>
    </div>
  );
};

// Main Cart Page Component
const CartPage = ({
  cartItems,
  cartCount,
  subtotal,
  shippingCharge,
  discount,
  totalAmount,
  isLoading,
  isEmpty,
  error,
  updateItemQuantity,
  removeItemFromCart,
  clearCart,
  onProceedToCheckout,
  onContinueShopping,
  refreshCart,
  clearError
}: {
  cartItems: CartItem[];
  cartCount: number;
  subtotal: number;
  shippingCharge: number;
  discount: number;
  totalAmount: number;
  isLoading: boolean;
  isEmpty: boolean;
  error: string | null;
  updateItemQuantity: (itemId: number, quantity: number) => Promise<any>;
  removeItemFromCart: (itemId: number) => Promise<any>;
  clearCart: () => Promise<any>;
  onProceedToCheckout: () => void;
  onContinueShopping: () => void;
  refreshCart: () => Promise<void>;
  clearError: () => void;
}) => {
  const handleUpdateQuantity = async (itemId: number, quantity: number) => {
    await updateItemQuantity(itemId, quantity);
  };

  const handleRemoveItem = async (itemId: number) => {
    await removeItemFromCart(itemId);
  };

  const handleClearCart = async () => {
    if (window.confirm("Are you sure you want to clear your cart?")) {
      await clearCart();
    }
  };

  if (isLoading && cartItems.length === 0) {
    return <CartLoadingState />;
  }

  if (error) {
    return (
      <CartErrorState
        error={error}
        onRetry={refreshCart}
        onClearError={clearError}
      />
    );
  }

  if (isEmpty) {
    return <EmptyCartState onContinueShopping={onContinueShopping} />;
  }

  return (
    <div className="cart-page max-w-7xl mx-auto px-4 py-8">
      {/* Header */}
      <div className="cart-header flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Shopping Cart</h1>
          <p className="text-gray-600 mt-1">{cartCount} item(s) in your cart</p>
        </div>
        
        {cartItems.length > 0 && (
          <button
            onClick={handleClearCart}
            className="text-red-600 hover:text-red-700 font-medium"
          >
            Clear Cart
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Cart Items */}
        <div className="lg:col-span-2">
          <div className="cart-items space-y-4">
            {cartItems.map((item) => (
              <CartItemCard
                key={item.id}
                item={item}
                onUpdateQuantity={handleUpdateQuantity}
                onRemove={handleRemoveItem}
                isLoading={isLoading}
              />
            ))}
          </div>
        </div>

        {/* Cart Summary */}
        <div className="lg:col-span-1">
          <CartSummary
            subtotal={subtotal}
            shippingCharge={shippingCharge}
            discount={discount}
            totalAmount={totalAmount}
            itemsCount={cartCount}
            onProceedToCheckout={onProceedToCheckout}
            onContinueShopping={onContinueShopping}
            isLoading={isLoading}
          />
        </div>
      </div>
    </div>
  );
};

export default CartPage;