export interface Store {
	id: number;
	name: string;
	slug: string;
	address: string;
	phone: string;
	email?: string;
	lat: number;
	lng: number;
	openTime?: string;
	closeTime?: string;
	openDays?: string[];
	images?: string[];
	description?: string;
}
