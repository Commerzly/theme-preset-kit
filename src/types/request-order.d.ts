export interface RequestOrderFormData {
	productName: string;
	productImage?: File;
	customerName: string;
	email: string;
	phone: string;
	address: string;
	message?: string;
	quantity: number;
	targetPrice?: number;
}

export interface RequestOrderFormErrors {
	productName?: string;
	productImage?: string;
	customerName?: string;
	email?: string;
	phone?: string;
	address?: string;
	message?: string;
	quantity?: string;
	targetPrice?: string;
}
