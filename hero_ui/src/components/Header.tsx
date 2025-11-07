import React from 'react';
import { Breadcrumbs, BreadcrumbItem, Avatar } from '@heroui/react';

interface Breadcrumb {
  label: string;
  href?: string;
}

interface HeaderProps {
  breadcrumbs: Breadcrumb[];
}

const Header: React.FC<HeaderProps> = ({ breadcrumbs }) => {
  return (
    <div className="flex justify-between items-center py-[14px] mb-2">
      {/* Breadcrumbs */}
      <Breadcrumbs className="text-sm">
        {breadcrumbs.map((crumb, index) => (
          <BreadcrumbItem
            key={index}
            className={
              index === breadcrumbs.length - 1
                ? 'text-[#6934BC] font-medium'
                : 'text-[#777180] font-normal'
            }
          >
            {crumb.label}
          </BreadcrumbItem>
        ))}
      </Breadcrumbs>

      {/* Action Icons */}
      <div className="flex gap-1 items-center">
        <button className="flex items-center justify-center w-10 h-10 rounded-md bg-white border border-[#EAECF0] hover:bg-gray-50">
          🔔
        </button>
        <button className="flex items-center justify-center w-10 h-10 rounded-md bg-white border border-[#EAECF0] hover:bg-gray-50">
          ⚙️
        </button>
        <Avatar size="sm" className="w-10 h-10 border-2 border-white cursor-pointer" />
      </div>
    </div>
  );
};

export default Header;

