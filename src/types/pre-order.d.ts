export interface PreOrderProduct {
	id: number;
	name: string;
	slug: string;
	description: string;
	images: string[];
	basePrice: number;
	estimatedPrice?: number;
	availableDate?: string;
	minQuantity: number;
	maxQuantity?: number;
	features: string[];
	specifications: Record<string, string>;
	isActive: boolean;
}

export interface PreOrderContainerProps {
	product: PreOrderProduct;
}

export interface PreOrderFormData {
	quantity: number;
	customerName: string;
	email: string;
	phone: string;
	address: string;
	notes?: string;
	agreeToTerms: boolean;
}

export interface PreOrderFormErrors {
	quantity?: string;
	customerName?: string;
	email?: string;
	phone?: string;
	address?: string;
	notes?: string;
	agreeToTerms?: string;
}
