export interface MenuItem {
	id?: string;
	name: string;
	url: string;
	submenu: MenuItem[];
	type: string;
	// Legacy support for existing components
	title?: string;
	href?: string;
	children?: MenuItem[];
}

export interface ShopData {
	logo?: string;
	name?: string;
}

import { User as ApiUser } from "./api-types";

export interface User extends ApiUser {
	// Add any header-specific user properties if needed
	firstName?: string;
	lastName?: string;
}

export interface HeaderProps {
	// Data
	menuItems: MenuItem[];
	navItems: MenuItem[];
	shopData?: ShopData;
	user?: User | null;
	isLoggedIn: boolean;
	cartCount: number;
	phoneNumber?: string;

	// UI State
	isMobileMenuOpen: boolean;
	isSearchOpen: boolean;
	isUserDropdownOpen: boolean;

	// Actions
	onMobileMenuToggle: () => void;
	onSearchToggle: () => void;
	onUserDropdownToggle: () => void;
	onLogin: () => void;
	onLogout: () => void;
	onCartClick: () => void;
	onSearch: (query: string) => void;
	onNavigate: (path: string) => void;
	onCall: (phoneNumber: string) => void;
	onBuyNow: () => void;
}