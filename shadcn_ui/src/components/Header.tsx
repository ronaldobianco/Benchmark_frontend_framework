import React from 'react';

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
      <div className="flex items-center gap-1.5 text-sm leading-5">
        <div className="w-4 h-4 flex items-center justify-center">
          <span className="text-[#A8A4AE] text-[16.667px]">🏠</span>
        </div>
        {breadcrumbs.map((crumb, index) => (
          <React.Fragment key={index}>
            <span className="text-[#A8A4AE] text-[10.667px]">›</span>
            <span
              className={
                index === breadcrumbs.length - 1
                  ? 'text-[#6934BC] font-semibold'
                  : 'text-[#777180] font-semibold'
              }
            >
              {crumb.label}
            </span>
          </React.Fragment>
        ))}
      </div>

      {/* Action Icons */}
      <div className="flex gap-1 items-center">
        <button className="flex items-center justify-center w-10 h-10 rounded-md bg-white border border-[#EAECF0] hover:bg-gray-50">
          🔔
        </button>
        <button className="flex items-center justify-center w-10 h-10 rounded-md bg-white border border-[#EAECF0] hover:bg-gray-50">
          ⚙️
        </button>
        <div className="w-10 h-10 rounded-full border-2 border-white bg-gray-300 cursor-pointer" />
      </div>
    </div>
  );
};

export default Header;

