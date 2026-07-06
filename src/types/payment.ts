import { OrderItem } from "./order";

// types/payment.ts
export enum PaymentResponseType {
	SUCCESS = "success",
	FAILED = "failed",
	CANCELLED = "cancelled",
	NOT_FOUND = "notfound",
}

export interface PaymentTransaction {
	id: string;
	transactionId: string;
	orderId: number;
	orderNumber: string;
	amount: number;
	status: string;
	paymentMethod: string;
	gatewayResponse?: Record<string, any>;
	createdAt: string;
	updatedAt: string;
}

export interface PaymentVerificationRequest {
	transactionId: string;
}

export interface PaymentVerificationResponse {
	success: boolean;
	data?: {
		transaction: PaymentTransaction;
		order: OrderItem;
	};
	error?: string;
	message?: string;
}

export interface PaymentResponsePageProps {
	type: PaymentResponseType;
	transactionId?: string;
	orderId?: string;
	title?: string;
	message?: string;
}

export interface PaymentAnalytics {
	transaction_id: string;
	value: number;
	currency: string;
	items: Array<{
		item_id: string;
		item_name: string;
		category: string;
		quantity: number;
		price: number;
	}>;
}
