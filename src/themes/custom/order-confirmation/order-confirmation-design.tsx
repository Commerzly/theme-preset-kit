"use client";

import {
	OrderConfirmationOrderItem as OrderItem,
	useFormatters,
} from "../../imports";
import { PrintInvoice } from "@/components/invoice/print-invoice";
import { useShopConfig } from "@/stores/shop-store";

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
	const { currency } = useFormatters();
	const shopConfig = useShopConfig();

	const formatDate = (date: Date | string | undefined) => {
		if (!date) return "Unknown Date";
		return new Intl.DateTimeFormat("en-US", {
			year: "numeric",
			month: "long",
			day: "numeric",
			hour: "2-digit",
			minute: "2-digit",
		}).format(new Date(date));
	};

	const isValidUrl = (url: string | undefined | null): boolean => {
		if (!url || !url.trim()) return false;

		try {
			// Check if it's a valid URL or at least starts with / or http
			return (
				url.startsWith("/") ||
				url.startsWith("http") ||
				url.includes(".")
			);
		} catch {
			return false;
		}
	};

	const getStatusColor = (status: string) => {
		switch (status.toLowerCase()) {
			case "confirmed":
			case "paid":
				return "bg-green-100 text-green-800";
			case "pending":
				return "bg-yellow-100 text-yellow-800";
			case "processing":
				return "bg-blue-100 text-blue-800";
			case "shipped":
				return "bg-purple-100 text-purple-800";
			case "delivered":
				return "bg-green-100 text-green-800";
			case "cancelled":
				return "bg-red-100 text-red-800";
			default:
				return "bg-gray-100 text-gray-800";
		}
	};

	return (
		<>

			<div className="min-h-screen bg-[#faf6f1] py-8">
				<div className="container mx-auto px-4 max-w-4xl">
				{/* Success Header */}
				<div className="text-center mb-8 bg-[#d6006e] text-white rounded-xl border-2 border-[#191016] px-6 py-12">
					<div className="w-20 h-20 rounded-full bg-white text-[#d6006e] text-4xl font-bold flex items-center justify-center mx-auto">✓</div>
					<div className="text-xs font-bold tracking-[0.18em] uppercase opacity-90 mt-6">Order Confirmed</div>
					<h1 className="mt-3 mb-2" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', fontSize: '40px', lineHeight: '1', letterSpacing: '-0.02em' }}>
						Thank you!
					</h1>
					<p className="opacity-90 text-lg max-w-xl mx-auto">
						Thank you for your purchase. Your order has been placed
						successfully.
					</p>
				</div>

				{/* Order Details Card */}
				<div className="bg-white rounded-xl border-2 border-[#191016] mb-8">
					{/* Order Header */}
					<div className="p-6 border-b border-[#eee2d6]">
						<div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
							<div>
								<h2 className="text-[#191016] mb-1" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', fontSize: '22px' }}>
									Order #{order.orderNumber || "Unknown"}
								</h2>
								<p className="text-gray-600">
									Placed on {formatDate(order.createdAt)}
								</p>
							</div>
							<div className="flex flex-col md:items-end gap-2">
								<div className="flex gap-2">
									<span
										className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
											order.status || "pending"
										)}`}>
										{order.status || "pending"}
									</span>
									<span
										className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(
											order.paymentStatus || "pending"
										)}`}>
										{order.paymentStatus || "pending"}
									</span>
								</div>
								<div className="text-[#d6006e]" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', fontSize: '26px' }}>
									{currency(
										order.totalAmount ||
											order.grandTotal ||
											0
									)}
								</div>
							</div>
						</div>
					</div>

					{/* Order Items */}
					<div className="p-6 border-b border-[#eee2d6]">
						<h3 className="text-lg text-[#191016] mb-4" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>
							Order Items
						</h3>
						<div className="space-y-4">
							{(order.items || order.products || []).map(
								(item, index) => {
									const imageUrl =
										item.product?.thumbnail ||
										item.thumbnail;

									return (
										<div
											key={item.id || index}
											className="flex items-start gap-4">
											<div className="w-16 h-20 relative overflow-hidden rounded-lg bg-[#efe6dc] rangeen-weave">
												{isValidUrl(imageUrl) ? (
													<img
														src={imageUrl}
														alt={
															item.product
																?.name ||
															item.name ||
															"Product"
														}
														className="w-full h-full object-cover"
														onError={(e) => {
															e.currentTarget.style.display =
																"none";
															e.currentTarget.parentElement!.innerHTML =
																'<div class="w-full h-full flex items-center justify-center text-gray-400 text-xs">No Image</div>';
														}}
													/>
												) : (
													<div className="w-full h-full flex items-center justify-center text-gray-400 text-xs">
														No Image
													</div>
												)}
											</div>
											<div className="flex-grow">
												<h4 className="font-semibold text-[#191016] mb-1">
													{item.product?.name ||
														item.name ||
														"Unknown Product"}
												</h4>
												{(item.sku?.attributes ||
													item.attributes) &&
													(
														item.sku?.attributes ||
														item.attributes
													).length > 0 && (
														<div className="mb-1">
															{(
																item.sku
																	?.attributes ||
																item.attributes ||
																[]
															).map(
																(
																	attr: any,
																	index: number
																) => (
																	<span
																		key={
																			index
																		}
																		className="text-sm text-gray-600 mr-2">
																		{attr.key ||
																			attr.name}
																		:{" "}
																		{
																			attr.value
																		}
																	</span>
																)
															)}
														</div>
													)}
												<div className="flex items-center justify-between">
													<span className="text-sm text-gray-600">
														Qty:{" "}
														{item.quantity || 0} ×{" "}
														{currency(
															item.price ||
																item.discountedPrice
														)}
													</span>
													<span className="font-medium text-gray-900">
														{currency(
															item.totalPrice ||
																(item.price ||
																	item.discountedPrice ||
																	0) *
																	(item.quantity ||
																		0)
														)}
													</span>
												</div>
											</div>
										</div>
									);
								}
							)}
						</div>
					</div>

					{/* Order Summary */}
					<div className="p-6 border-b border-[#eee2d6]">
						<h3 className="text-lg text-[#191016] mb-4" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>
							Order Summary
						</h3>
						<div className="space-y-2">
							<div className="flex justify-between">
								<span className="text-[#6f6259]">Subtotal</span>
								<span className="font-semibold text-[#191016]">
									{currency(
										order.subtotal ||
											order.subTotal ||
											(order.totalAmount ||
												order.grandTotal ||
												0) -
												(order.deliveryCharge ||
													order.shippingCharge ||
													0) +
												(order.discountAmount ||
													order.discount ||
													order.couponDiscount ||
													0) -
												(order.taxAmount || 0)
									)}
								</span>
							</div>
							{(order.discountAmount ||
								order.discount ||
								order.couponDiscount ||
								0) > 0 && (
								<div className="flex justify-between">
									<span className="text-[#6f6259]">
										Discount
									</span>
									<span className="font-semibold text-[#d6006e]">
										-
										{currency(
											order.discountAmount ||
												order.discount ||
												order.couponDiscount ||
												0
										)}
									</span>
								</div>
							)}
							<div className="flex justify-between">
								<span className="text-[#6f6259]">Delivery</span>
								<span className="font-semibold text-[#191016]">
									{(order.deliveryCharge ||
										order.shippingCharge ||
										0) === 0
										? "FREE"
										: currency(
												order.deliveryCharge ||
													order.shippingCharge ||
													0
										  )}
								</span>
							</div>
							{(order.taxAmount || 0) > 0 && (
								<div className="flex justify-between">
									<span className="text-[#6f6259]">Tax</span>
									<span className="font-semibold text-[#191016]">
										{currency(order.taxAmount || 0)}
									</span>
								</div>
							)}
							<div className="flex justify-between items-baseline border-t-2 border-[#191016] pt-3">
								<span className="text-[#191016]" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif', fontSize: '18px' }}>Total</span>
								<span className="font-semibold text-[#191016]">
									{currency(
										order.totalAmount ||
											order.grandTotal ||
											0
									)}
								</span>
							</div>
						</div>
					</div>

					{/* Shipping & Payment Info */}
					<div className="p-6">
						<div className="grid grid-cols-1 md:grid-cols-2 gap-6">
							{/* Shipping Address */}
							<div>
								<h3 className="text-lg text-[#191016] mb-3" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>
									Shipping Address
								</h3>
								<div className="text-gray-600">
									<p className="font-medium">
										{order.shippingAddress?.name ||
											order.shippingName ||
											"No Name Provided"}
									</p>
									<p>
										{order.shippingAddress?.address ||
											order.shippingAddress?.street ||
											order.shippingStreet ||
											"No Address Provided"}
									</p>
									<p>
										{order.shippingAddress?.phone ||
											order.shippingPhone ||
											"No Phone Provided"}
									</p>
									{(order.shippingAddress?.email ||
										order.shippingEmail) && (
										<p>
											{order.shippingAddress?.email ||
												order.shippingEmail}
										</p>
									)}
								</div>
								{order.estimatedDelivery && (
									<div className="mt-3 p-3 bg-[#fdf2f8] border-2 border-[#191016] rounded-xl">
										<p className="text-sm text-[#191016]">
											<span className="font-medium">
												Estimated Delivery:
											</span>{" "}
											{order.estimatedDelivery}
										</p>
									</div>
								)}
							</div>

							{/* Payment Method */}
							<div>
								<h3 className="text-lg text-[#191016] mb-3" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>
									Payment Method
								</h3>
								<div className="text-gray-600">
									<p className="font-medium">
										{(() => {
											// Try multiple possible fields for payment method
											const paymentMethod =
												order.paymentMethod ||
												order.paymentType ||
												(order as any).payment_method ||
												(order as any).paymentGateway ||
												(order as any).payment_gateway ||
												(order as any).paymentMethodName;

											// Format common payment method values
											if (!paymentMethod) return "Unknown Payment Method";

											const formatted = paymentMethod.toString();

											// Convert common payment method names
											if (formatted.toLowerCase() === 'cod') return 'Cash on Delivery';
											if (formatted.toLowerCase() === 'online') return 'Online Payment';

											// Capitalize first letter of each word
											return formatted
												.split(/[-_\s]/)
												.map((word: string) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
												.join(' ');
										})()}
									</p>
									<p className="text-sm">
										Status:{" "}
										<span
											className={`font-medium ${
												(
													order.paymentStatus ||
													"pending"
												).toLowerCase() === "paid"
													? "text-green-600"
													: "text-yellow-600"
											}`}>
											{order.paymentStatus || "pending"}
										</span>
									</p>
									{(order.paidAmount || order.paid || 0) >
										0 && (
										<p className="text-sm">
											Paid:{" "}
											{currency(
												order.paidAmount ||
													order.paid ||
													0
											)}
										</p>
									)}
								</div>
								{order.trackingNumber && (
									<div className="mt-3 p-3 bg-[#fdf2f8] border-2 border-[#191016] rounded-xl">
										<p className="text-sm text-[#191016]">
											<span className="font-medium">
												Tracking Number:
											</span>{" "}
											{order.trackingNumber}
										</p>
									</div>
								)}
							</div>
						</div>

						{/* Order Notes */}
						{(order.notes || order.note) && (
							<div className="mt-6">
								<h3 className="text-lg text-[#191016] mb-2" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>
									Order Notes
								</h3>
								<p className="text-gray-600 italic">
									{order.notes || order.note}
								</p>
							</div>
						)}
					</div>
				</div>

				{/* Action Buttons */}
				<div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
					{order.orderNumber && (
						<button
							onClick={onTrackOrder}
							className="px-4 py-3 bg-[#d6006e] text-white rounded-full hover:bg-[#ff5aa8] transition-colors font-bold">
							Track Order
						</button>
					)}
					<button
						onClick={() => window.print()}
						className="px-4 py-3 bg-[#191016] text-white rounded-full hover:bg-[#d6006e] transition-colors font-bold flex items-center justify-center gap-2">
						<svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 17h2a2 2 0 002-2v-4a2 2 0 00-2-2H5a2 2 0 00-2 2v4a2 2 0 002 2h2m2 4h6a2 2 0 002-2v-4a2 2 0 00-2-2H9a2 2 0 00-2 2v4a2 2 0 002 2zm8-12V5a2 2 0 00-2-2H9a2 2 0 00-2 2v4h10z" />
						</svg>
						Print Order
					</button>
					{/* <button
						onClick={onDownloadInvoice}
						disabled={isDownloadingInvoice}
						className="px-4 py-3 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors font-medium disabled:opacity-50">
						{isDownloadingInvoice
							? "Downloading..."
							: "Download Invoice"}
					</button> */}
					{/* <button
						onClick={onViewMyOrders}
						className="px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium">
						View My Orders
					</button> */}
					<button
						onClick={onContinueShopping}
						className="px-4 py-3 bg-[#d6006e] text-white rounded-full hover:bg-[#ff5aa8] transition-colors font-bold">
						Continue Shopping
					</button>
				</div>

				{/* Additional Actions */}
				<div className="bg-white rounded-xl border-2 border-[#191016] p-6 text-center print-hide">
					<h3 className="text-lg text-[#191016] mb-4" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>
						Need Help?
					</h3>
					<div className="flex flex-col sm:flex-row gap-4 justify-center">
						<button
							onClick={onContactSupport}
							className="px-6 py-2 text-[#d6006e] hover:text-[#ff5aa8] font-semibold">
							Contact Support
						</button>
						<button
							onClick={onShareOrder}
							className="px-6 py-2 text-[#191016] hover:text-[#d6006e] font-semibold">
							Share Order
						</button>
						<button
							onClick={onRateOrder}
							className="px-6 py-2 text-[#191016] hover:text-[#d6006e] font-semibold">
							Rate Your Experience
						</button>
					</div>
				</div>

				{/* What's Next */}
				<div className="mt-8 bg-[#191016] text-white rounded-xl p-6 print-hide">
					<h3 className="text-lg mb-3" style={{ fontFamily: '"Archivo Black",Archivo,sans-serif' }}>
						What's Next?
					</h3>
					<ul className="text-white/80 space-y-2">
						<li>• You'll receive an email confirmation shortly</li>
						<li>
							• We'll notify you when your order is ready for
							shipping
						</li>
						<li>• Track your order anytime in your account</li>
						<li>• Questions? Our support team is here to help</li>
					</ul>
				</div>
			</div>
		</div>

		{/* Hidden Print Invoice - Will be shown only when printing */}
		<div className="hidden">
			<PrintInvoice order={order} shopConfig={shopConfig} />
		</div>
		</>
	);
};
