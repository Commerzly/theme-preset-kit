import React from 'react';
import { User } from '../../types/header';

interface UserDropdownProps {
  user?: User | null;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (path: string) => void;
  onLogout: () => void;
}

const UserDropdown: React.FC<UserDropdownProps> = ({
  user,
  isOpen,
  onClose,
  onNavigate,
  onLogout
}) => {
  if (!isOpen || !user) return null;

  const menuItems = [
    { label: 'Dashboard', path: '/user' },
    { label: 'Profile', path: '/user/profile' },
    { label: 'Orders', path: '/user/orders' },
    { label: 'Addresses', path: '/user/addresses' },
  ];

  return (
    <div className="absolute right-0 top-full mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
      {/* User Info */}
      <div className="px-4 py-3 border-b border-gray-200">
        <div className="flex items-center space-x-3">
          {user.avatar && (
            <img
              src={user.avatar}
              alt="Avatar"
              className="w-8 h-8 rounded-full"
            />
          )}
          <div>
            <p className="text-sm font-medium text-gray-900">{user.name}</p>
            <p className="text-xs text-gray-500">{user.email || user.phone}</p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="py-1">
        {menuItems.map((item, index) => (
          <button
            key={index}
            onClick={() => {
              onNavigate(item.path);
              onClose();
            }}
            className="w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100 transition-colors duration-200"
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Logout */}
      <div className="border-t border-gray-200 py-1">
        <button
          onClick={() => {
            onLogout();
            onClose();
          }}
          className="w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-gray-100 transition-colors duration-200"
        >
          Sign out
        </button>
      </div>
    </div>
  );
};

export default UserDropdown;