// themes/default/user-layout.tsx
'use client';

import {
	useState,
	UserLayoutProps,
	UserNavItem,
	Image,
} from '../imports';

// User Navigation Sidebar
const UserSidebar = ({ 
  user, 
  navItems, 
  activeItem, 
  onNavigate, 
  onLogout,
  isMobileOpen,
  onMobileClose,
}: {
  user: any;
  navItems: UserNavItem[];
  activeItem?: string;
  onNavigate: (href: string) => void;
  onLogout: () => void;
  isMobileOpen: boolean;
  onMobileClose: () => void;
}) => {
  return (
    <>
      {/* Mobile Overlay */}
      {isMobileOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
          onClick={onMobileClose}
        />
      )}

      {/* Sidebar */}
      <div className={`
        fixed lg:static inset-y-0 left-0 z-50 w-64 bg-ink text-cream border-r-2 border-ink transform transition-transform duration-300 ease-in-out
        ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
      `}>
        <div className="flex flex-col h-full">
          {/* User Profile Header */}
          <div className="p-6 border-b border-secondary-700">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                {user?.avatar ? (
                  <Image
                    src={user.avatar}
                    alt="Profile"
                    width={48}
                    height={48}
                    className="w-12 h-12 rounded-full object-cover border-2 border-magenta"
                  />
                ) : (
                  <div className="w-12 h-12 bg-magenta rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-lg">
                      {user?.name?.charAt(0) || '👤'}
                    </span>
                  </div>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold text-white truncate">
                  {user?.name || 'User'}
                </p>
                <p className="text-xs text-secondary-200 truncate">
                  {user?.email || user?.phone}
                </p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 px-3 py-4 space-y-1">
            {navItems.map((item) => {
              const isActive = activeItem === item.id || (!activeItem && item.active);
              
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.href);
                    onMobileClose();
                  }}
                  className={`
                    w-full flex items-center justify-between px-3 py-2 text-sm font-bold rounded-full transition-colors
                    ${isActive
                      ? 'bg-magenta text-white'
                      : 'text-secondary-100 hover:bg-secondary-700 hover:text-white'
                    }
                  `}
                >
                  <div className="flex items-center space-x-3">
                    <span className="text-lg">{item.icon}</span>
                    <span>{item.title}</span>
                  </div>
                  {item.count !== undefined && item.count > 0 && (
                    <span className="bg-cream text-ink text-xs font-bold px-2 py-0.5 rounded-full">
                      {item.count}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          {/* Logout Button */}
          <div className="p-3 border-t border-secondary-700">
            <button
              onClick={onLogout}
              className="w-full flex items-center space-x-3 px-3 py-2 text-sm font-bold text-red-300 hover:bg-secondary-700 hover:text-white rounded-full transition-colors"
            >
              <span className="text-lg">🚪</span>
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>
    </>
  );
};

// User Layout Component
const UserLayout = ({
  user,
  navItems,
  activeItem,
  onNavigate,
  onLogout,
  children,
}: UserLayoutProps) => {
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);

  const handleMobileMenuToggle = () => {
    setIsMobileSidebarOpen(!isMobileSidebarOpen);
  };

  const handleMobileMenuClose = () => {
    setIsMobileSidebarOpen(false);
  };

  return (
    <div className="user-layout min-h-screen bg-cream">
      {/* Mobile Header */}
      <div className="lg:hidden bg-cream border-b-2 border-ink px-4 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-3">
            <button
              onClick={handleMobileMenuToggle}
              className="p-2 rounded-full text-ink hover:bg-secondary-100"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
            <h1 className="text-lg font-display text-ink">My Account</h1>
          </div>

          <div className="flex items-center space-x-2">
            {user?.avatar ? (
              <Image
                src={user.avatar}
                alt="Profile"
                width={32}
                height={32}
                className="w-8 h-8 rounded-full object-cover border-2 border-ink"
              />
            ) : (
              <div className="w-8 h-8 bg-magenta rounded-full flex items-center justify-center">
                <span className="text-white font-bold text-sm">
                  {user?.name?.charAt(0) || '👤'}
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      <div className="flex">
        {/* Sidebar */}
        <UserSidebar
          user={user}
          navItems={navItems}
          activeItem={activeItem}
          onNavigate={onNavigate}
          onLogout={onLogout}
          isMobileOpen={isMobileSidebarOpen}
          onMobileClose={handleMobileMenuClose}
        />

        {/* Main Content */}
        <div className="flex-1 lg:ml-0">
          <main className="py-6 px-4 lg:px-8">
            <div className="max-w-7xl mx-auto">
              {children}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
};

export default UserLayout;