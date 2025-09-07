import React from 'react';
import { MenuItem, User } from '../../types/header';

interface MobileDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  menuItems: MenuItem[];
  navItems: MenuItem[];
  user?: User | null;
  isLoggedIn: boolean;
  onLogin: () => void;
  onLogout: () => void;
  onNavigate: (path: string) => void;
  cartCount: number;
}

const MobileDrawer: React.FC<MobileDrawerProps> = ({
  isOpen,
  onClose,
  menuItems,
  navItems,
  user,
  isLoggedIn,
  onLogin,
  onLogout,
  onNavigate,
  cartCount
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 md:hidden">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black bg-opacity-50"
        onClick={onClose}
      />
      
      {/* Drawer */}
      <div className="fixed inset-y-0 left-0 w-80 bg-white shadow-xl">
        <div className="flex items-center justify-between p-4 border-b border-gray-200">
          <h2 className="text-lg font-semibold text-gray-900">Menu</h2>
          <button
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-gray-100"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        
        <div className="flex-1 overflow-y-auto p-4">
          {/* User Section */}
          {isLoggedIn ? (
            <div className="mb-6 p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                {user?.avatar && (
                  <img
                    src={user.avatar}
                    alt="Avatar"
                    className="w-10 h-10 rounded-full"
                  />
                )}
                <div>
                  <p className="font-medium text-gray-900">{user?.name}</p>
                  <button
                    onClick={onLogout}
                    className="text-sm text-blue-600 hover:text-blue-700"
                  >
                    Sign out
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="mb-6">
              <button
                onClick={onLogin}
                className="w-full bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
              >
                Sign In
              </button>
            </div>
          )}

          {/* Navigation Items */}
          <div className="space-y-2">
            {navItems.map((item, index) => (
              <div key={index}>
                <a
                  href={item.url || item.href || '#'}
                  className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md"
                  onClick={() => {
                    onNavigate(item.url || item.href || '#');
                    onClose();
                  }}
                >
                  {item.name || item.title}
                </a>
                {(item.submenu || item.children)?.map((subItem, subIndex) => (
                  <a
                    key={subIndex}
                    href={subItem.url || subItem.href || '#'}
                    className="block px-6 py-2 text-sm text-gray-600 hover:bg-gray-100 rounded-md"
                    onClick={() => {
                      onNavigate(subItem.url || subItem.href || '#');
                      onClose();
                    }}
                  >
                    {subItem.name || subItem.title}
                  </a>
                ))}
              </div>
            ))}
          </div>

          {/* Categories */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Categories</h3>
            <div className="space-y-2">
              {menuItems.slice(0, 8).map((item, index) => (
                <a
                  key={index}
                  href={item.url || item.href || '#'}
                  className="block px-3 py-2 text-gray-700 hover:bg-gray-100 rounded-md"
                  onClick={() => {
                    onNavigate(item.url || item.href || '#');
                    onClose();
                  }}
                >
                  {item.name || item.title}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileDrawer;