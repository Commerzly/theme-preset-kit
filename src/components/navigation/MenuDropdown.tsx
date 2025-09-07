import React from 'react';
import { MenuItem } from '../../types/header';

interface MenuDropdownProps {
  menuItems: MenuItem[];
  onClose: () => void;
  onKeepOpen: () => void;
  activeItem?: MenuItem;
}

const MenuDropdown: React.FC<MenuDropdownProps> = ({
  menuItems,
  onClose,
  onKeepOpen,
  activeItem
}) => {
  return (
    <div 
      className="absolute top-full left-0 right-0 bg-white shadow-lg border-t border-gray-200 py-4 z-50"
      onMouseEnter={onKeepOpen}
      onMouseLeave={onClose}
    >
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-4 gap-6">
          {menuItems.slice(0, 12).map((item, index) => (
            <div key={index} className="space-y-2">
              <a
                href={item.url || item.href || '#'}
                className="block font-semibold text-gray-900 hover:text-blue-600 transition-colors duration-200"
              >
                {item.name || item.title}
              </a>
              {(item.submenu || item.children)?.slice(0, 4).map((subItem, subIndex) => (
                <a
                  key={subIndex}
                  href={subItem.url || subItem.href || '#'}
                  className="block text-sm text-gray-600 hover:text-blue-600 transition-colors duration-200 pl-2"
                >
                  {subItem.name || subItem.title}
                </a>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default MenuDropdown;