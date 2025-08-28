// =============================================================================
// PAYMENT TYPES
// =============================================================================

export enum PaymentType {
	COD = "cod",
	ONLINE = "online", 
	CARD = "card"
}

export interface CheckoutFormData {
	shippingAddressId: number;
	paymentType: PaymentType;
	paymentGatewayId?: number;
	couponCode?: string;
	notes?: string;
	agreeToTerms: boolean;
}