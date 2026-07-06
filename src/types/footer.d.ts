// =============================================================================
// TYPES
// =============================================================================

export interface SocialLinksWidget {
	facebook?: string;
	twitter?: string;
	instagram?: string;
	youTube?: string;
	linkedin?: string;
	phone?: string;
	email?: string;
}

export interface MenuItem {
	name: string;
	url?: string;
	type?: string;
	submenu?: MenuItem[];
}

export interface FooterSettings extends SocialLinksWidget {
	bgColor?: string;
	fontColor?: string;
	footerTitle1?: string;
	footerTitle2?: string;
	footerTitle3?: string;
	footerText?: string;
	hidePoweredBy?: boolean;
	methods?: {
		url?: string;
	};
	footerLogo?: string;
}

export interface FooterProps {
	// Data
	contactInfo: SocialLinksWidget;
	footerMenu1: MenuItem[];
	footerMenu2: MenuItem[];
	footerMenu3: MenuItem[];
	footerSettings?: FooterSettings;

	// UI State
	newsletterEmail: string;
	isSubscribing: boolean;

	// Actions
	onSocialLinkClick: (url: string) => void;
	onPhoneClick: (phone: string) => void;
	onEmailClick: (email: string) => void;
	onMenuLinkClick: (type: string, url: string) => void;
	onNewsletterEmailChange: (email: string) => void;
	onNewsletterSubscribe: () => void;
	onExternalLinkClick: (url: string) => void;
}
