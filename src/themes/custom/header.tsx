// =============================================================================
// HEADER PRESENTATION COMPONENT (Pure UI - Themeable)
// =============================================================================

import {
	React,
	MainLogo,
	HeaderProps,
	ShopData,
	PageLinks,
	MenuDropdown,
	MobileDrawer,
	UserDropdown,
	LanguageSwitcher,
} from "../imports";

const Header = ({
	menuItems,
	navItems,
	shopData,
	user,
	isLoggedIn,
	cartCount,
	phoneNumber,
	isMobileMenuOpen,
	isSearchOpen,
	isUserDropdownOpen,
	onMobileMenuToggle,
	onSearchToggle,
	onUserDropdownToggle,
	onLogin,
	onLogout,
	onCartClick,
	onSearch,
	onNavigate,
	onCall,
}: HeaderProps) => {
	const [navDropdownOpen, setNavDropdownOpen] = React.useState(false);
	const [activeNavItem, setActiveNavItem] = React.useState<any>(null);
	const closeTimeoutRef = React.useRef<NodeJS.Timeout | null>(null);
	
	const handleNavItemHover = (index: number | null, item?: any) => {
		// Clear any pending close timeout
		if (closeTimeoutRef.current) {
			clearTimeout(closeTimeoutRef.current);
			closeTimeoutRef.current = null;
		}

		const hasChildren = item?.children?.length > 0 || item?.submenu?.length > 0;
		if (index !== null && hasChildren) {
			setActiveNavItem({
				...item,
				children: item.children || item.submenu || []
			});
			setNavDropdownOpen(true);
		} else if (index === null) {
			// Only close if explicitly cleared (not just moving between items)
			setNavDropdownOpen(false);
			setActiveNavItem(null);
		}
	};

	const handleDropdownClose = () => {
		// Delay closing to allow smooth movement between nav and dropdown
		closeTimeoutRef.current = setTimeout(() => {
			setNavDropdownOpen(false);
			setActiveNavItem(null);
		}, 150);
	};

	const handleKeepOpen = () => {
		// Cancel any pending close timeout when hovering over dropdown
		if (closeTimeoutRef.current) {
			clearTimeout(closeTimeoutRef.current);
			closeTimeoutRef.current = null;
		}
	};

	// Cleanup timeout on unmount
	React.useEffect(() => {
		return () => {
			if (closeTimeoutRef.current) {
				clearTimeout(closeTimeoutRef.current);
			}
		};
	}, []);
	return (
		<>
			<header className="sticky top-0 z-50 w-full bg-[#faf6f1] border-b-2 border-[#191016] font-sans">
				{/* Announcement Bar */}
				<div className="bg-[#d6006e] text-white text-center py-2 px-4 text-[11px] sm:text-xs font-semibold tracking-[0.06em] uppercase">
					Free delivery in Dhaka on orders over ৳2,000 · Cash on delivery nationwide
				</div>
				{/* Top Header */}
				<div className="bg-[#faf6f1] border-b border-[#191016]/10 py-3 md:py-4">
					<div className="container">
						<div className="w-full flex items-center justify-between gap-4">
							{/* Mobile Menu Button */}
							<button
								className="md:hidden p-3 rounded-full hover:bg-[#191016]/5 transition-colors"
								onClick={onMobileMenuToggle}>
								<svg
									className="w-6 h-6 text-[#191016]"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24">
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d={isMobileMenuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
									/>
								</svg>
							</button>

							{/* Logo */}
							<div className="flex-shrink-0">
								<MainLogo />
							</div>

							{/* Desktop Search */}
							<div className="hidden md:flex flex-1 max-w-2xl mx-6">
								<div className="relative w-full group">
									<input
										type="text"
										placeholder="Search styles…"
										className="w-full px-5 py-3 pl-12 text-sm border-[1.5px] border-[#191016] rounded-full focus:outline-none focus:ring-2 focus:ring-[#d6006e]/25 focus:border-[#d6006e] transition-all duration-200 bg-white text-[#191016] placeholder:text-[#8a7a6c]"
										onKeyPress={(e) => {
											if (e.key === "Enter") {
												onSearch(e.currentTarget.value);
											}
										}}
									/>
									<svg
										className="absolute left-4 top-3.5 w-5 h-5 text-[#8a7a6c] group-hover:text-[#191016] transition-colors"
										fill="none"
										stroke="currentColor"
										viewBox="0 0 24 24">
										<circle cx="11" cy="11" r="8"></circle>
										<path d="m21 21-4.35-4.35"></path>
									</svg>
								</div>
							</div>

							{/* Mobile Search Button */}
							<button
								onClick={onSearchToggle}
								className="md:hidden p-3 rounded-full hover:bg-[#191016]/5 transition-colors">
								<svg
									className="w-5 h-5 text-[#191016]"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24">
									<circle cx="11" cy="11" r="8"></circle>
									<path d="m21 21-4.35-4.35"></path>
								</svg>
							</button>

							{/* Action Buttons */}
							<div className="flex items-center gap-3 md:gap-4">
								{/* Language Switcher */}
								<div className="hidden md:block">
									<LanguageSwitcher compact showFlags />
								</div>

								{/* Cart Button */}
								<button
									onClick={onCartClick}
									className="hidden md:flex items-center gap-2 relative px-4 py-2.5 lg:px-5 lg:py-3 bg-[#191016] hover:bg-[#2c1f27] text-white rounded-full font-semibold transition-all duration-200">
									<svg
										className="w-5 h-5"
										fill="currentColor"
										viewBox="0 0 24 24">
										<path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
									</svg>
									<span className="hidden lg:inline text-sm font-semibold">Bag</span>
									{cartCount > 0 && (
										<span className="absolute -top-2 -right-2 bg-[#d6006e] text-white text-xs rounded-full w-6 h-6 flex items-center justify-center font-bold">
											{cartCount}
										</span>
									)}
								</button>

								{/* User Dropdown */}
								<div
									className="relative hidden md:block"
									onMouseEnter={() => onUserDropdownToggle()}
									onMouseLeave={() => onUserDropdownToggle()}>
									<button
										onClick={
											!isLoggedIn ? onLogin : undefined
										}
										className="flex items-center gap-2 px-4 py-2.5 lg:px-5 lg:py-3 border-2 border-[#191016] text-[#191016] hover:bg-[#191016] hover:text-white rounded-full font-semibold transition-all duration-200">
										{user?.avatar ? (
											<img
												src={user.avatar}
												alt="Avatar"
												className="w-6 h-6 rounded-full border-2 border-current"
											/>
										) : (
											<svg
												className="w-5 h-5"
												fill="currentColor"
												viewBox="0 0 24 24">
												<path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
											</svg>
										)}
										<span className="hidden lg:inline text-sm font-semibold">
											{isLoggedIn ? user?.firstName || "Account" : "Account"}
										</span>
									</button>

									{/* Enhanced User Dropdown */}
									<UserDropdown
										user={user || null}
										isOpen={isLoggedIn && isUserDropdownOpen}
										onClose={() => onUserDropdownToggle()}
										onNavigate={onNavigate}
										onLogout={onLogout}
									/>
								</div>
							</div>
						</div>
					</div>
				</div>

				{/* Bottom Header - Desktop Navigation */}
				<div
					className="hidden md:block bg-[#faf6f1] text-[#191016] relative"
					onMouseLeave={handleDropdownClose}
				>
					<div className="container">
						<div className="flex items-center gap-6 py-2">
							{/* Categories Button */}
							<button
								className="flex items-center gap-3 px-5 py-2 bg-[#191016] hover:bg-[#2c1f27] text-white rounded-full font-semibold transition-colors"
								onMouseEnter={onMobileMenuToggle}>
								<svg
									className="w-5 h-5 text-white"
									fill="none"
									stroke="currentColor"
									viewBox="0 0 24 24">
									<path
										strokeLinecap="round"
										strokeLinejoin="round"
										strokeWidth={2}
										d="M4 6h16M4 12h16M4 18h16"
									/>
								</svg>
								<span className="text-sm font-medium">All Categories</span>
							</button>

							{/* Navigation Links */}
							<PageLinks
								links={navItems || []}
								className="flex-1"
								onItemHover={handleNavItemHover}
								dropdownOpen={navDropdownOpen}
							/>

							{/* Phone Number */}
							{phoneNumber && (
								<button
									onClick={() => onCall(phoneNumber)}
									className="hidden lg:flex items-center gap-3 text-sm font-semibold text-white bg-[#d6006e] hover:bg-[#b80560] px-5 py-2 rounded-full transition-colors">
									<svg
										className="w-5 h-5 text-white"
										fill="currentColor"
										viewBox="0 0 24 24">
										<path d="M6.62 10.79C8.06 13.62 10.38 15.94 13.21 17.38L15.41 15.18C15.69 14.9 16.08 14.82 16.43 14.93C17.55 15.3 18.75 15.5 20 15.5C20.55 15.5 21 15.95 21 16.5V20C21 20.55 20.55 21 20 21C10.61 21 3 13.39 3 4C3 3.45 3.45 3 4 3H7.5C8.05 3 8.5 3.45 8.5 4C8.5 5.25 8.7 6.45 9.07 7.57C9.18 7.92 9.1 8.31 8.82 8.59L6.62 10.79Z" />
									</svg>
									<span>{phoneNumber}</span>
								</button>
							)}
						</div>
					</div>

					{/* Enhanced Navigation Dropdown - Inside navigation container */}
					{navDropdownOpen && activeNavItem && (
						<MenuDropdown
							menuItems={activeNavItem.children || []}
							onClose={() => {
								setNavDropdownOpen(false);
								setActiveNavItem(null);
							}}
							onKeepOpen={handleKeepOpen}
							activeItem={activeNavItem}
						/>
					)}
				</div>

				{/* Enhanced Mobile Drawer */}
				<MobileDrawer
					isOpen={isMobileMenuOpen}
					onClose={() => onMobileMenuToggle()}
					menuItems={menuItems || []}
					navItems={navItems || []}
					user={user}
					isLoggedIn={isLoggedIn}
					onLogin={onLogin}
					onLogout={onLogout}
					onNavigate={onNavigate}
					cartCount={cartCount}
				/>
			</header>

			{/* Search Modal */}
			{isSearchOpen && (
				<div className="fixed inset-0 z-50 bg-[#faf6f1] animate-fade-in font-sans">
					<div className="p-4 border-b-2 border-[#191016] bg-[#faf6f1]">
						<div className="flex items-center gap-4">
							<button
								onClick={onSearchToggle}
								className="p-2 hover:bg-[#191016]/5 rounded-full transition-colors">
								<svg className="w-6 h-6 text-[#191016]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
								</svg>
							</button>
							<div className="flex-1">
								<div className="relative">
									<input
										type="text"
										placeholder="Search sarees, kurtis, three-piece…"
										className="w-full px-5 py-4 pl-12 text-lg border-[1.5px] border-[#191016] rounded-full focus:outline-none focus:ring-2 focus:ring-[#d6006e]/25 focus:border-[#d6006e] bg-white text-[#191016] placeholder:text-[#8a7a6c]"
										autoFocus
										onKeyPress={(e) => {
											if (e.key === "Enter") {
												onSearch(e.currentTarget.value);
											}
										}}
									/>
									<svg className="absolute left-4 top-4.5 w-6 h-6 text-[#8a7a6c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<circle cx="11" cy="11" r="8"></circle>
										<path d="m21 21-4.35-4.35"></path>
									</svg>
								</div>
							</div>
						</div>
					</div>
					<div className="p-4">
						<h3 className="text-lg font-semibold text-[#191016] mb-4">Popular Searches</h3>
						<div className="flex flex-wrap gap-2">
							{["Sarees", "Three-Piece", "Kurtis", "Western", "Modest"].map((term) => (
								<button
									key={term}
									onClick={() => onSearch(term)}
									className="px-4 py-2 border-[1.5px] border-[#191016] text-[#191016] rounded-full text-sm font-semibold hover:bg-[#d6006e] hover:text-white hover:border-[#d6006e] transition-colors">
									{term}
								</button>
							))}
						</div>
					</div>
				</div>
			)}
		</>
	);
};

// Mobile Footer Component
export const MobileFooter = ({
	cartCount,
	phoneNumber,
	isLoggedIn,
	onSearchToggle,
	onNavigate,
	onCall,
	onCartClick,
}: HeaderProps) => {
	const footerButtons = [
		{
			icon: (
				<svg
					className="w-6 h-6"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24">
					<path
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeWidth={2}
						d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"
					/>
					<polyline points="9,22 9,12 15,12 15,22" />
				</svg>
			),
			label: "Home",
			action: () => onNavigate("/"),
			isActive: false,
		},
		{
			icon: (
				<svg
					className="w-6 h-6"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24">
					<circle cx="11" cy="11" r="8"></circle>
					<path d="m21 21-4.35-4.35"></path>
				</svg>
			),
			label: "Search",
			action: onSearchToggle,
			isActive: false,
		},
		{
			icon: (
				<div className="relative">
					<svg
						className="w-6 h-6"
						fill="currentColor"
						viewBox="0 0 24 24">
						<path d="M7 18c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12L8.1 13h7.45c.75 0 1.41-.41 1.75-1.03L21.7 4H5.21l-.94-2H1zm16 16c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z" />
					</svg>
					{cartCount > 0 && (
						<span className="absolute -top-2 -right-2 bg-[#d6006e] text-white text-xs rounded-full w-5 h-5 flex items-center justify-center font-bold">
							{cartCount}
						</span>
					)}
				</div>
			),
			label: "Cart",
			action: onCartClick,
			isActive: false,
		},
		{
			icon: (
				<svg
					className="w-6 h-6"
					fill="currentColor"
					viewBox="0 0 24 24">
					<path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z" />
				</svg>
			),
			label: isLoggedIn ? "Profile" : "Login",
			action: () => onNavigate(isLoggedIn ? "/user/profile" : "/auth/login"),
			isActive: false,
		},
	];

	return (
		<div className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#faf6f1] border-t-2 border-[#191016]">
			<div className="grid grid-cols-4 gap-1 px-1 py-2">
				{footerButtons.map((button, index) => (
					<button
						key={index}
						onClick={button.action}
						className={`py-3 px-2 flex flex-col items-center gap-1.5 rounded-xl transition-all duration-200 ${
							button.isActive
								? "bg-[#d6006e]/10 text-[#d6006e]"
								: "text-[#191016] hover:text-[#d6006e] hover:bg-[#191016]/5"
						}`}>
						{button.icon}
						<span className="text-xs font-medium truncate">
							{button.label}
						</span>
					</button>
				))}
			</div>
			{/* Safe area for phones with home indicator */}
			<div className="h-safe-area-inset-bottom bg-[#faf6f1]"></div>
		</div>
	);
};

// Landing Page Header Variant
export const HeaderLanding = ({
	shopData,
	onBuyNow,
}: {
	shopData?: ShopData;
	onBuyNow: () => void;
}) => (
	<header className="bg-[#faf6f1] border-b-2 border-[#191016] font-sans">
		<div className="container mx-auto px-4 py-3">
			<div className="flex items-center justify-between">
				<div className="flex-1">
					{shopData?.logo ? (
						<img
							src={shopData.logo}
							alt="Logo"
							className="h-8 md:h-10 w-auto"
						/>
					) : (
						<div className="text-xl md:text-2xl font-display tracking-tight text-[#191016]">
							RANGEEN<span className="text-[#d6006e]">.</span>
						</div>
					)}
				</div>
				<button
					onClick={onBuyNow}
					className="bg-[#d6006e] hover:bg-[#b80560] text-white px-5 md:px-7 py-2.5 rounded-full font-semibold transition-colors">
					Buy Now
				</button>
			</div>
		</div>
	</header>
);

export default Header;
