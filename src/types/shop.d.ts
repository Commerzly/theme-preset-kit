// types/shop.ts
export interface ShopConfigRaw {
	id: number;
	logo: string;
	favicon: string;
	name: string;
	slug: string;
	custom_domain: string;
	address: string;
	contact_number: string;
	apiKey: string;
	status: string;
	fePerPage: number;
	adminPerPage: number;
	isNeedEmailLogin: boolean;
	isNeedPhoneLogin: boolean;
	isNeedWithoutLoginOrder: boolean;
	guestOtpOrder: boolean;
	guestOtpOrderForLoggedIn: boolean;
	otpBlockDurationHours: number;
	metaTitle: string;
	metaDescription: string;
	metaKeywords: string;
	metaLogo: string | null;
	facebookPixelKey: string;
	pixelAccessToken: string;
	facebookPageId: string;
	whatsappNumber: string;
	googleAnalyticsKey: string;
	googleTagManagerKey: string;
	googleAdwordsKey: string;
	extraSettings: string;
	createdAt: string;
	activeTheme?: {
		id: number;
		name: string;
		slug: string;
	};
}

// Server-side only (sensitive data)
export interface ServerShopConfig {
	id: number;
	apiKey: string;
	slug: string;
	custom_domain: string;
	themeSlug?: string;
	status: string;
	// Admin settings
	adminPerPage: number;
	// Payment & API secrets (from extraSettings)
	secrets: {
		stripeSecretKey?: string;
		paypalClientSecret?: string;
		databaseUrl?: string;
		webhookSecret?: string;
	};
}

// Client-side (public data)
export interface PublicShopConfig {
	id: number;
	name: string;
	slug: string;
	logo: string;
	inverseLogo?: string; // Added.
	favicon: string;
	address: string;
	themeSlug?: string;
	contact_number: string;
	whatsappNumber: string;
	// SEO
	seo: {
		metaTitle: string;
		metaDescription: string;
		metaKeywords: string[];
		metaLogo: string | null;
	};
	// Features
	features: {
		fePerPage: number;
		isNeedEmailLogin: boolean;
		isNeedPhoneLogin: boolean;
		guestOtpOrder?: boolean;
		guestOtpOrderForLoggedIn?: boolean;
		otpBlockDurationHours?: number;
	};
	// Analytics (public keys only)
	analytics: {
		facebookPixelKey: string;
		facebookPageId: string;
		googleAnalyticsKey: string;
		googleTagManagerKey: string;
		googleAdwordsKey: string;
		tiktokPixelKey?: string;
		clarityProjectId?: string;
	};
	// Localization settings
	locale: {
		countryCode: string; // 'US', 'ES', 'DE', 'FR'
		currency: string; // 'USD', 'EUR', 'GBP'
		defaultLanguage: string; // 'en', 'es', 'de', 'fr'
		supportedLanguages: string[]; // ['en', 'es', 'de', 'fr']
		dateFormat: string; // 'MM/dd/yyyy', 'dd/MM/yyyy', etc.
		numberFormat: string; // 'en-US', 'es-ES', 'de-DE', 'fr-FR'
		timezone: string; // 'America/New_York', 'Europe/Madrid', etc.
		rtl: boolean; // true for Arabic, Hebrew, etc.
	};
	// Extra public settings
	settings: Record<string, any>;
	createdAt: string;
}

export interface SplitShopConfig {
	server: ServerShopConfig;
	public: PublicShopConfig;
}

// Import types needed for ShopMenus
import type { ThemeSettings } from "@/actions/menu";
import type { MenuItem } from "@/types/header";

// Menus and theme settings for the current shop
export interface ShopMenus {
	mainMenu: MenuItem[];
	navigationMenu: MenuItem[];
	footerMenu1: MenuItem[];
	footerMenu2: MenuItem[];
	footerMenu3: MenuItem[];
	themeSettings: ThemeSettings | null;
}

// Complete shop data including config and menus
export interface ShopData {
	config: PublicShopConfig;
	menus: ShopMenus | null;
}
