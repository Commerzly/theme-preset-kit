"use client";

// themes/default/order-confirmation-page.tsx
import {
	OrderItem,
	CartItem,
	Image,
} from "../imports";

// Order Status Badge Component
const OrderStatusBadge = ({ status }: { status: string }) => {
  const getStatusStyles = () => {
    switch (status.toLowerCase()) {
      case 'confirmed':
        return 'bg-green-100 text-green-800';
      case 'pending':
        return 'bg-yellow-100 text-yellow-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'shipped':
        return 'bg-purple-100 text-purple-800';
      case 'delivered':
        return 'bg-green-100 text-green-800';
      case 'cancelled':
        return 'bg-red-100 text-red-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <span className={`px-3 py-1 text-sm font-semibold rounded-full ${getStatusStyles()}`}>
      {status.charAt(0).toUpperCase() + status.slice(1)}
    </span>
  );
};

// Order Item Component
const OrderConfirmationItem = ({ item }: { item: CartItem }) => {
  const itemTotal = item.totalPrice;

  return (
    <div className="order-item flex items-center gap-4 py-4 border-b border-[#eee2d6] last:border-b-0">
      <div className="w-16 h-20 relative overflow-hidden rounded-lg bg-[#efe6dc] rangeen-weave">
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

      <div className="flex-grow">
        <h4 className="font-semibold text-[#191016]">{item.product.name}</h4>

        {item.sku.attributes && item.sku.attributes.length > 0 && (
          <p className="text-sm text-[#6f6259] mt-1">
            {item.sku.attributes.map(attr => `${attr.key}: ${attr.value}`).join(", ")}
          </p>
        )}

        <div className="flex items-center gap-4 mt-2">
          <span className="text-sm text-[#6f6259]">Qty: {item.quantity}</span>
          <div className="flex items-center gap-2">
            <span className="font-bold text-[#191016]">${(item.sku.discountedPrice || item.sku.price).toFixed(2)}</span>
            {item.sku.discountedPrice && item.sku.price > item.sku.discountedPrice && (
              <span className="text-sm text-[#9a8c80] line-through">
                ${item.sku.price.toFixed(2)}
              </span>
            )}
          </div>
        </div>
      </div>

      <div className="text-right">
        <p className="font-bold text-lg text-[#191016]">${itemTotal.toFixed(2)}</p>
      </div>
    </div>
  );
};

// Address Display Component
const AddressDisplay = ({ 
  address, 
  title 
}: { 
  address: any; 
  title: string;
}) => {
  return (
    <div className="address-display">
      <h4 className="text-[#191016] mb-2" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', fontSize: '15px' }}>{title}</h4>
      <div className="text-sm text-[#6f6259] space-y-1">
        <p className="font-semibold text-[#191016]">{address.name}</p>
        <p>{address.address}</p>
        <p>{address.city?.name || 'City'}, {address.postalCode}</p>
        <p>{address.country?.name || 'Country'}</p>
        {address.phone && <p>Phone: {address.phone}</p>}
      </div>
    </div>
  );
};

// Payment Info Component
const PaymentInfo = ({ 
  paymentType, 
  paymentStatus,
  gatewayName 
}: { 
  paymentType: string;
  paymentStatus: string;
  gatewayName?: string;
}) => {
  const getPaymentTypeDisplay = () => {
    switch (paymentType.toUpperCase()) {
      case 'COD':
        return 'Cash on Delivery';
      case 'ONLINE':
        return 'Online Payment';
      case 'CARD':
        return 'Card Payment';
      default:
        return paymentType;
    }
  };

  const getPaymentStatusStyles = () => {
    switch (paymentStatus.toLowerCase()) {
      case 'paid':
        return 'text-green-600';
      case 'pending':
        return 'text-yellow-600';
      case 'failed':
        return 'text-red-600';
      default:
        return 'text-gray-600';
    }
  };

  return (
    <div className="payment-info">
      <h4 className="text-[#191016] mb-2" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', fontSize: '15px' }}>Payment Information</h4>
      <div className="text-sm space-y-1">
        <div className="flex justify-between">
          <span className="text-[#6f6259]">Method:</span>
          <span className="font-semibold text-[#191016]">{getPaymentTypeDisplay()}</span>
        </div>
        {gatewayName && (
          <div className="flex justify-between">
            <span className="text-[#6f6259]">Gateway:</span>
            <span className="font-semibold text-[#191016]">{gatewayName}</span>
          </div>
        )}
        <div className="flex justify-between">
          <span className="text-[#6f6259]">Status:</span>
          <span className={`font-medium ${getPaymentStatusStyles()}`}>
            {paymentStatus.charAt(0).toUpperCase() + paymentStatus.slice(1)}
          </span>
        </div>
      </div>
    </div>
  );
};

// Order Summary Component
const OrderSummaryDisplay = ({
  subtotal,
  shippingCharge,
  discount,
  couponDiscount,
  taxAmount,
  totalAmount,
  couponCode
}: {
  subtotal: number;
  shippingCharge: number;
  discount: number;
  couponDiscount: number;
  taxAmount: number;
  totalAmount: number;
  couponCode?: string;
}) => {
  return (
    <div className="order-summary-display space-y-3">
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
          <span className="text-[#6f6259]">
            Coupon {couponCode && `(${couponCode})`}
          </span>
          <span className="font-semibold text-[#d6006e]">-${couponDiscount.toFixed(2)}</span>
        </div>
      )}

      {taxAmount > 0 && (
        <div className="flex justify-between">
          <span className="text-[#6f6259]">Tax</span>
          <span className="font-semibold text-[#191016]">${taxAmount.toFixed(2)}</span>
        </div>
      )}

      <div className="border-t-2 border-[#191016] pt-3 flex justify-between items-baseline">
        <span className="text-[#191016]" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', fontSize: '18px' }}>Total</span>
        <span className="text-[#d6006e]" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', fontSize: '22px' }}>${totalAmount.toFixed(2)}</span>
      </div>
    </div>
  );
};

// Next Steps Component
const NextSteps = ({ 
  orderNumber,
  paymentType,
  estimatedDelivery
}: {
  orderNumber: string;
  paymentType: string;
  estimatedDelivery?: string;
}) => {
  return (
    <div className="next-steps bg-[#191016] text-white rounded-xl p-6">
      <h3 className="text-lg mb-4" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>What's Next?</h3>

      <div className="space-y-3 text-sm">
        <div className="flex items-start gap-3">
          <div className="w-2 h-2 bg-[#d6006e] rounded-full mt-2 flex-none"></div>
          <div>
            <p className="font-semibold text-white">Order Processing</p>
            <p className="text-white/70">We're preparing your order for shipment.</p>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="w-2 h-2 bg-[#d6006e] rounded-full mt-2 flex-none"></div>
          <div>
            <p className="font-semibold text-white">Shipping Notification</p>
            <p className="text-white/70">You'll receive an email with tracking information once your order ships.</p>
          </div>
        </div>

        {estimatedDelivery && (
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-[#d6006e] rounded-full mt-2 flex-none"></div>
            <div>
              <p className="font-semibold text-white">Estimated Delivery</p>
              <p className="text-white/70">{estimatedDelivery}</p>
            </div>
          </div>
        )}

        {paymentType.toLowerCase() === 'cod' && (
          <div className="flex items-start gap-3">
            <div className="w-2 h-2 bg-[#d6006e] rounded-full mt-2 flex-none"></div>
            <div>
              <p className="font-semibold text-white">Payment on Delivery</p>
              <p className="text-white/70">Please keep the exact amount ready for cash on delivery.</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

// Main Order Confirmation Page Component
const OrderConfirmationPage = ({ order }: { order: OrderItem }) => {
  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const handlePrint = () => {
    window.print();
  };

  const handleContinueShopping = () => {
    window.location.href = '/categories';
  };

  const handleTrackOrder = () => {
    window.location.href = `/track-order/${order.orderNumber}`;
  };

  return (
    <div className="order-confirmation-page max-w-4xl mx-auto px-4 py-8 bg-[#faf6f1]">
      {/* Success Header */}
      <div className="success-header text-center mb-8 bg-[#d6006e] text-white rounded-xl border-2 border-[#191016] px-6 py-12">
        <div className="success-icon w-20 h-20 rounded-full bg-white text-[#d6006e] text-4xl font-bold flex items-center justify-center mx-auto">✓</div>
        <div className="kicker text-xs font-bold tracking-[0.18em] uppercase opacity-90 mt-6">Order Confirmed</div>
        <h1 className="mt-3 mb-2" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', fontSize: '40px', lineHeight: '1', letterSpacing: '-0.02em' }}>Thank you!</h1>
        <p className="text-lg opacity-90 max-w-xl mx-auto">
          Your order is in. We've received your order and will start processing it soon.
        </p>
      </div>

      {/* Order Details Header */}
      <div className="order-header bg-white border-2 border-[#191016] rounded-xl p-6 mb-6">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h2 className="text-xl text-[#191016]" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>Order #{order.orderNumber}</h2>
            <p className="text-[#6f6259]">Placed on {formatDate(order.createdAt)}</p>
          </div>

          <div className="flex items-center gap-3">
            <OrderStatusBadge status={order.status} />
            <div className="flex gap-2">
              <button
                onClick={handlePrint}
                className="px-4 py-2 border-2 border-[#191016] text-[#191016] rounded-full font-bold hover:bg-[#191016] hover:text-white transition-colors"
              >
                Print
              </button>
              <button
                onClick={handleTrackOrder}
                className="px-4 py-2 bg-[#d6006e] text-white rounded-full font-bold hover:bg-[#ff5aa8] transition-colors"
              >
                Track Order
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Order Items */}
        <div className="lg:col-span-2 space-y-6">
          {/* Order Items */}
          <div className="order-items bg-white border-2 border-[#191016] rounded-xl p-6">
            <h3 className="text-lg text-[#191016] mb-4" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>
              Order Items ({order.items.length})
            </h3>
            <div className="divide-y divide-gray-100">
              {order.items.map((item) => (
                <OrderConfirmationItem key={item.id} item={item} />
              ))}
            </div>
          </div>

          {/* Delivery Address */}
          <div className="addresses bg-white border-2 border-[#191016] rounded-xl p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <AddressDisplay 
                address={order.shippingAddress} 
                title="Delivery Address" 
              />
              
              {order.billingAddress && (
                <AddressDisplay 
                  address={order.billingAddress} 
                  title="Billing Address" 
                />
              )}
            </div>
          </div>

          {/* Payment & Order Notes */}
          <div className="payment-notes bg-white border-2 border-[#191016] rounded-xl p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <PaymentInfo 
                paymentType={order.paymentType}
                paymentStatus={order.paymentStatus}
              />
              
              {order.notes && (
                <div className="order-notes">
                  <h4 className="text-[#191016] mb-2" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', fontSize: '15px' }}>Order Notes</h4>
                  <p className="text-sm text-[#6f6259]">{order.notes}</p>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Right Column - Order Summary & Next Steps */}
        <div className="lg:col-span-1 space-y-6">
          {/* Order Summary */}
          <div className="order-summary bg-white border-2 border-[#191016] rounded-xl p-6">
            <h3 className="text-lg text-[#191016] mb-4" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>Order Summary</h3>
            <OrderSummaryDisplay
              subtotal={order.subtotal}
              shippingCharge={order.shippingCharge}
              discount={order.discount}
              couponDiscount={order.couponDiscount}
              taxAmount={order.taxAmount}
              totalAmount={order.totalAmount}
              couponCode={order.couponCode}
            />
          </div>

          {/* Next Steps */}
          <NextSteps
            orderNumber={order.orderNumber}
            paymentType={order.paymentType}
            estimatedDelivery={order.estimatedDelivery}
          />

          {/* Action Buttons */}
          <div className="action-buttons space-y-3">
            <button
              onClick={handleContinueShopping}
              className="w-full bg-[#d6006e] text-white py-3 px-4 rounded-full font-bold hover:bg-[#ff5aa8] transition-colors"
            >
              Continue Shopping
            </button>

            <button
              onClick={() => window.location.href = '/user/orders'}
              className="w-full border-2 border-[#191016] text-[#191016] py-3 px-4 rounded-full font-bold hover:bg-[#191016] hover:text-white transition-colors"
            >
              View All Orders
            </button>
          </div>
        </div>
      </div>

      {/* Help Section */}
      <div className="help-section bg-white border-2 border-[#191016] rounded-xl p-6 mt-8">
        <div className="text-center">
          <h3 className="text-lg text-[#191016] mb-2" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>Need Help?</h3>
          <p className="text-[#6f6259] mb-4">
            If you have any questions about your order, please don't hesitate to contact us.
          </p>
          <div className="flex justify-center gap-4">
            <a
              href="mailto:support@yourstore.com"
              className="text-[#d6006e] hover:text-[#ff5aa8] font-semibold"
            >
              Email Support
            </a>
            <span className="text-[#c9bbac]">•</span>
            <a
              href="/help"
              className="text-[#d6006e] hover:text-[#ff5aa8] font-semibold"
            >
              Help Center
            </a>
            <span className="text-[#c9bbac]">•</span>
            <a
              href="/contact"
              className="text-[#d6006e] hover:text-[#ff5aa8] font-semibold"
            >
              Contact Us
            </a>
          </div>
        </div>
      </div>

      {/* Trust Strip */}
      <div className="trust-strip bg-[#191016] text-white rounded-xl p-5 mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold">
        <span className="flex items-center gap-2"><span className="w-2 h-2 bg-[#d6006e] rounded-full"></span>Cash on Delivery</span>
        <span className="flex items-center gap-2"><span className="w-2 h-2 bg-[#d6006e] rounded-full"></span>bKash &amp; Cards accepted</span>
        <span className="flex items-center gap-2"><span className="w-2 h-2 bg-[#d6006e] rounded-full"></span>7-day easy returns</span>
        <span className="flex items-center gap-2"><span className="w-2 h-2 bg-[#d6006e] rounded-full"></span>Delivery to all 64 districts</span>
      </div>
    </div>
  );
};

export default OrderConfirmationPage;