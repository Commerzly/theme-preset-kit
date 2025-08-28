export interface Banner {
	id: number;
	title: string;
	description?: string;
	image: string;
	link?: string;
	cta?: string;
}

export interface Product {
	id: number;
	name: string;
	slug: string;
	image: string;
	price: number;
	originalPrice?: number;
	rating?: number;
	reviewCount?: number;
	isNew?: boolean;
	isOnSale?: boolean;
	discount?: number;
}

export interface Category {
	id: number;
	name: string;
	slug: string;
	image: string;
	productCount?: number;
}
