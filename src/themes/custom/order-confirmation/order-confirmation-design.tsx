"use client";

import {
	OrderConfirmationOrderItem as OrderItem,
	Image,
} from "../../imports";

interface OrderItemAttribute {
  key: string;
  value: string;
}

interface OrderItemDetails {
  id: number;
  product: {
    name: string;
    thumbnail?: string;
  };
  sku: {
    attributes?: OrderItemAttribute[];
  };
  quantity: number;
  price: number;
  totalPrice: number;
}

export interface OrderConfirmationDesignProps {
  order: OrderItem;
  isDownloadingInvoice: boolean;
  onContinueShopping: () => void;
  onViewMyOrders: () => void;
  onTrackOrder: () => void;
  onDownloadInvoice: () => void;
  onContactSupport: () => void;
  onShareOrder: () => void;
  onRateOrder: () => void;
}

export const OrderConfirmationDesign = ({
  order,
  isDownloadingInvoice,
  onContinueShopping,
  onViewMyOrders,
  onTrackOrder,
  onDownloadInvoice,
  onContactSupport,
  onShareOrder,
  onRateOrder,
}: OrderConfirmationDesignProps) => {
  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    }).format(new Date(date));
  };

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case 'confirmed':
      case 'paid':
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
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 max-w-4xl">
        {/* Success Header */}
        <div className="text-center mb-8">
          <div className="text-green-600 text-6xl mb-4">✓</div>
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Order Confirmed!
          </h1>
          <p className="text-gray-600 text-lg">
            Thank you for your purchase. Your order has been placed successfully.
          </p>
        </div>

        {/* Order Details Card */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 mb-8">
          {/* Order Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-gray-900 mb-1">
                  Order #{order.orderNumber}
                </h2>
                <p className="text-gray-600">
                  Placed on {order.createdAt ? formatDate(order.createdAt) : 'N/A'}
                </p>
              </div>
              <div className="flex flex-col md:items-end gap-2">
                <div className="flex gap-2">
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.status || 'pending')}`}>
                    {order.status || 'Pending'}
                  </span>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(order.paymentStatus || 'pending')}`}>
                    {order.paymentStatus || 'Pending'}
                  </span>
                </div>
                <div className="text-2xl font-bold text-gray-900">
                  ${(order.totalAmount || 0).toFixed(2)}
                </div>
              </div>
            </div>
          </div>

          {/* Order Items */}
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Items</h3>
            <div className="space-y-4">
              {order.items?.map((item: OrderItemDetails) => (
                <div key={item.id} className="flex items-start gap-4">
                  <div className="w-16 h-16 relative overflow-hidden rounded-lg bg-gray-100">
                    {item.product.thumbnail ? (
                      <Image
                        src={item.product.thumbnail}
                        alt={item.product.name}
                        fill
                        className="object-cover"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
                        No Image
                      </div>
                    )}
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-medium text-gray-900 mb-1">{item.product.name}</h4>
                    {item.sku.attributes && item.sku.attributes.length > 0 && (
                      <div className="mb-1">
                        {item.sku.attributes.map((attr: OrderItemAttribute, index: number) => (
                          <span key={index} className="text-sm text-gray-600 mr-2">
                            {attr.key}: {attr.value}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="flex items-center justify-between">
                      <span className="text-sm text-gray-600">
                        Qty: {item.quantity} × ${item.price.toFixed(2)}
                      </span>
                      <span className="font-medium text-gray-900">
                        ${item.totalPrice.toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Order Summary */}
          <div className="p-6 border-b border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Summary</h3>
            <div className="space-y-2">
              <div className="flex justify-between">
                <span className="text-gray-600">Subtotal</span>
                <span className="text-gray-900">
                  ${((order.totalAmount || 0) - (order.deliveryCharge || 0) + (order.discountAmount || 0) - (order.taxAmount || 0)).toFixed(2)}
                </span>
              </div>
              {(order.discountAmount || 0) > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Discount</span>
                  <span className="text-green-600">-${(order.discountAmount || 0).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-gray-600">Delivery</span>
                <span className="text-gray-900">
                  {(order.deliveryCharge || 0) === 0 ? 'FREE' : `$${(order.deliveryCharge || 0).toFixed(2)}`}
                </span>
              </div>
              {(order.taxAmount || 0) > 0 && (
                <div className="flex justify-between">
                  <span className="text-gray-600">Tax</span>
                  <span className="text-gray-900">${(order.taxAmount || 0).toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-lg font-semibold border-t border-gray-200 pt-2">
                <span className="text-gray-900">Total</span>
                <span className="text-gray-900">${(order.totalAmount || 0).toFixed(2)}</span>
              </div>
            </div>
          </div>

          {/* Shipping & Payment Info */}
          <div className="p-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Shipping Address */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Shipping Address</h3>
                <div className="text-gray-600">
                  <p className="font-medium">{order.shippingAddress.name}</p>
                  <p>{order.shippingAddress.address}</p>
                  <p>{order.shippingAddress.phone}</p>
                  {order.shippingAddress.email && (
                    <p>{order.shippingAddress.email}</p>
                  )}
                </div>
                {order.estimatedDelivery && (
                  <div className="mt-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
                    <p className="text-sm text-blue-800">
                      <span className="font-medium">Estimated Delivery:</span> {order.estimatedDelivery}
                    </p>
                  </div>
                )}
              </div>

              {/* Payment Method */}
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">Payment Method</h3>
                <div className="text-gray-600">
                  <p className="font-medium">{order.paymentMethod}</p>
                  <p className="text-sm">
                    Status: <span className={`font-medium ${
                      (order.paymentStatus || 'pending').toLowerCase() === 'paid' ? 'text-green-600' : 'text-yellow-600'
                    }`}>{order.paymentStatus || 'Pending'}</span>
                  </p>
                  {(order.paidAmount || 0) > 0 && (
                    <p className="text-sm">Paid: ${(order.paidAmount || 0).toFixed(2)}</p>
                  )}
                </div>
                {order.trackingNumber && (
                  <div className="mt-3 p-3 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm text-green-800">
                      <span className="font-medium">Tracking Number:</span> {order.trackingNumber}
                    </p>
                  </div>
                )}
              </div>
            </div>

            {/* Order Notes */}
            {order.notes && (
              <div className="mt-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Order Notes</h3>
                <p className="text-gray-600 italic">{order.notes}</p>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {order.trackingNumber && (
            <button
              onClick={onTrackOrder}
              className="px-4 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-medium"
            >
              Track Order
            </button>
          )}
          <button
            onClick={onDownloadInvoice}
            disabled={isDownloadingInvoice}
            className="px-4 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium disabled:opacity-50"
          >
            {isDownloadingInvoice ? 'Downloading...' : 'Download Invoice'}
          </button>
          <button
            onClick={onViewMyOrders}
            className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
          >
            View My Orders
          </button>
          <button
            onClick={onContinueShopping}
            className="px-4 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium"
          >
            Continue Shopping
          </button>
        </div>

        {/* Additional Actions */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6 text-center">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Need Help?</h3>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={onContactSupport}
              className="px-6 py-2 text-blue-600 hover:text-blue-700 font-medium"
            >
              Contact Support
            </button>
            <button
              onClick={onShareOrder}
              className="px-6 py-2 text-green-600 hover:text-green-700 font-medium"
            >
              Share Order
            </button>
            <button
              onClick={onRateOrder}
              className="px-6 py-2 text-purple-600 hover:text-purple-700 font-medium"
            >
              Rate Your Experience
            </button>
          </div>
        </div>

        {/* What's Next */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-6">
          <h3 className="text-lg font-semibold text-blue-900 mb-3">What's Next?</h3>
          <ul className="text-blue-800 space-y-2">
            <li>• You'll receive an email confirmation shortly</li>
            <li>• We'll notify you when your order is ready for shipping</li>
            <li>• Track your order anytime in your account</li>
            <li>• Questions? Our support team is here to help</li>
          </ul>
        </div>
      </div>
    </div>
  );
};