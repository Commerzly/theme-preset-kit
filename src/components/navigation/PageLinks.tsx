import React from 'react';
import { MenuItem } from '../../types/header';

interface PageLinksProps {
  links: MenuItem[];
  className?: string;
  onItemHover?: (index: number | null, item?: MenuItem) => void;
  dropdownOpen?: boolean;
}

const PageLinks: React.FC<PageLinksProps> = ({
  links,
  className = '',
  onItemHover,
  dropdownOpen
}) => {
  return (
    <nav className={`hidden md:flex items-center space-x-6 ${className}`}>
      {links.map((link, index) => (
        <div 
          key={index}
          className="relative group"
          onMouseEnter={() => onItemHover?.(index, link)}
        >
          <a
            href={link.url || link.href || '#'}
            className="text-white hover:text-blue-100 transition-colors duration-200 font-medium py-2 px-3 rounded-md hover:bg-blue-700/50"
          >
            {link.name || link.title}
          </a>
        </div>
      ))}
    </nav>
  );
};

export default PageLinks;