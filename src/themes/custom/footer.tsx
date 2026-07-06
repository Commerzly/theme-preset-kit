// =============================================================================
// FOOTER PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import {
	FooterProps,
	MenuItem,
} from "../imports";

const Footer = ({
	contactInfo,
	footerMenu1,
	footerMenu2,
	footerMenu3,
	footerSettings,
	newsletterEmail,
	isSubscribing,
	onSocialLinkClick,
	onPhoneClick,
	onEmailClick,
	onMenuLinkClick,
	onNewsletterEmailChange,
	onNewsletterSubscribe,
	onExternalLinkClick,
}: FooterProps) => {
	// Generate social links dynamically
	const socialLinks = [
		...(contactInfo?.facebook
			? [
					{
						title: "Facebook",
						href: contactInfo.facebook,
						Icon: FacebookIcon,
					},
			  ]
			: []),
		...(contactInfo?.twitter
			? [
					{
						title: "Twitter",
						href: contactInfo.twitter,
						Icon: TwitterIcon,
					},
			  ]
			: []),
		...(contactInfo?.instagram
			? [
					{
						title: "Instagram",
						href: contactInfo.instagram,
						Icon: InstagramIcon,
					},
			  ]
			: []),
		...(contactInfo?.youTube
			? [
					{
						title: "YouTube",
						href: contactInfo.youTube,
						Icon: YouTubeIcon,
					},
			  ]
			: []),
		...(contactInfo?.linkedin
			? [
					{
						title: "LinkedIn",
						href: contactInfo.linkedin,
						Icon: LinkedInIcon,
					},
			  ]
			: []),
	];

	return (
		<footer
			className="pb-20 md:pb-4 bg-[#faf6f1] text-[#191016] border-t-2 border-[#191016] font-sans"
			style={{
				...(footerSettings?.bgColor && {
					backgroundColor: footerSettings.bgColor,
				}),
			}}>
			{/* Trust Strip */}
			<div className="bg-[#191016] text-white flex flex-col sm:flex-row flex-wrap gap-4 sm:gap-6 items-center sm:justify-between px-6 md:px-10 py-5 text-center sm:text-left">
				{[
					"Cash on Delivery",
					"bKash & Cards accepted",
					"7-day easy returns",
					"Delivery to all 64 districts",
				].map((item, index) => (
					<div
						key={index}
						className="flex items-center gap-3 text-sm font-semibold">
						<span className="w-2.5 h-2.5 rounded-full bg-[#d6006e] flex-shrink-0"></span>
						{item}
					</div>
				))}
			</div>
			<div className="container mx-auto pt-10">
				{/* Top Section */}
				<div className="lg:flex gap-4 justify-between md:flex-row-reverse">
					{/* Left Section - Social Links & Newsletter */}
					<div className="mb-6 md:mb-0 text-center md:text-left">
						{/* Newsletter Section (commented out in original) */}
						{/* 
            <h2 className="text-xl font-medium mb-4">Newsletter</h2>
            <p className="text-sm font-medium mb-3">
              Sign up for get latest news and update
            </p>
            <div className="flex gap-2 w-full max-w-md my-3 mb-6">
              <input
                className="flex-1 py-2 px-3 bg-white text-black rounded"
                type="email"
                placeholder="Enter your email"
                value={newsletterEmail}
                onChange={(e) => onNewsletterEmailChange(e.target.value)}
              />
              <button
                onClick={onNewsletterSubscribe}
                disabled={isSubscribing}
                className="py-2 px-4 bg-blue-600 text-white rounded text-sm font-medium hover:bg-blue-700 transition-colors disabled:opacity-50"
              >
                {isSubscribing ? 'Subscribing...' : 'Subscribe'}
              </button>
            </div>
            */}

						{/* Contact Information (commented out in original) */}
						{/* 
            {contactInfo?.phone && (
              <button
                onClick={() => onPhoneClick(contactInfo.phone!)}
                className="flex items-center gap-2 text-sm font-medium hover:text-blue-400 transition-colors mb-2"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z"/>
                </svg>
                <span>{contactInfo.phone}</span>
              </button>
            )}

            {contactInfo?.email && (
              <button
                onClick={() => onEmailClick(contactInfo.email!)}
                className="flex items-center gap-2 text-sm font-medium hover:text-blue-400 transition-colors"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                </svg>
                <span>{contactInfo.email}</span>
              </button>
            )}
            */}

						{/* Social Links */}
						<div className="flex gap-4 my-6 justify-center md:justify-start">
							{socialLinks.map((social, index) => (
								<button
									key={index}
									onClick={() =>
										onSocialLinkClick(social.href)
									}
									className="p-2 rounded-full bg-[#191016] hover:bg-[#d6006e] transition-colors"
									title={social.title}>
									<social.Icon className="text-white" />
								</button>
							))}
						</div>
					</div>

					{/* Right Section - Footer Menus */}
					<div className="flex-1 md:grid grid-cols-1 md:grid-cols-3 gap-4">
						<FooterLinks
							title={footerSettings?.footerTitle1 || "Company"}
							links={footerMenu1}
							onLinkClick={onMenuLinkClick}
						/>

						<FooterLinks
							title={
								footerSettings?.footerTitle2 || "Help Center"
							}
							links={footerMenu2}
							onLinkClick={onMenuLinkClick}
						/>

						<FooterLinks
							title={
								footerSettings?.footerTitle3 ||
								"Terms & Condition"
							}
							links={footerMenu3}
							onLinkClick={onMenuLinkClick}
						/>
					</div>
				</div>

				{/* Bottom Section */}
				<div className="flex flex-col md:flex-row items-center text-center justify-between sm:gap-4 pt-6 border-t border-[#191016]/15 mt-8">
					<div className="mb-4 md:mb-0">
						<p className="text-sm font-medium">
							{footerSettings?.footerText ||
								"Copyright © 2024 BitCommerz. All rights reserved."}
						</p>
					</div>

					<div>
						{!footerSettings?.hidePoweredBy && (
							<p className="text-sm font-medium">
								Made by{" "}
								<button
									onClick={() =>
										onExternalLinkClick(
											"https://bitcommerz.com/"
										)
									}
									className="text-[#d6006e] hover:text-[#b80560] font-semibold transition-colors">
									BitCommerz.
								</button>
							</p>
						)}
					</div>
				</div>
			</div>
		</footer>
	);
};

// Footer Links Component
const FooterLinks = ({
	title,
	links = [],
	onLinkClick,
}: {
	title: string;
	links: MenuItem[];
	onLinkClick: (type: string, url: string) => void;
}) => {
	return (
		<div className="mb-6 md:mb-0">
			<h2 className="text-lg font-display tracking-tight mb-4 text-center md:text-left text-[#191016]">
				{title}
			</h2>

			<ul className="md:block flex gap-x-4 sm:gap-x-6 justify-center flex-wrap list-none">
				{links.map((link, index) => (
					<li
						key={index}
						className="mb-3 text-sm text-[#6f6259] hover:text-[#d6006e] transition-colors">
						<button
							onClick={() =>
								onLinkClick(
									link.type || "custom",
									link.url || ""
								)
							}
							className="text-sm font-medium text-[#6f6259] hover:text-[#d6006e] transition-colors">
							{link.name}
						</button>
					</li>
				))}
			</ul>
		</div>
	);
};

export default Footer;

// Mock Social Icons - replace with your actual icon components
const FacebookIcon = ({ className }: { className?: string }) => (
	<svg
		className={className}
		width="20"
		height="20"
		viewBox="0 0 24 24"
		fill="currentColor">
		<path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
	</svg>
);

const TwitterIcon = ({ className }: { className?: string }) => (
	<svg
		className={className}
		width="20"
		height="20"
		viewBox="0 0 24 24"
		fill="currentColor">
		<path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
	</svg>
);

const InstagramIcon = ({ className }: { className?: string }) => (
	<svg
		className={className}
		width="20"
		height="20"
		viewBox="0 0 24 24"
		fill="currentColor">
		<path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
	</svg>
);

const YouTubeIcon = ({ className }: { className?: string }) => (
	<svg
		className={className}
		width="20"
		height="20"
		viewBox="0 0 24 24"
		fill="currentColor">
		<path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
	</svg>
);

const LinkedInIcon = ({ className }: { className?: string }) => (
	<svg
		className={className}
		width="20"
		height="20"
		viewBox="0 0 24 24"
		fill="currentColor">
		<path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
	</svg>
);
