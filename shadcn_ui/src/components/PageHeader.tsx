import React from 'react';

interface Badge {
  icon: string;
  label: string;
}

interface PageHeaderProps {
  label: string;
  title: string;
  badges: Badge[];
  currentDate: string;
  onPrevious?: () => void;
  onNext?: () => void;
  onViewAll?: () => void;
}

const PageHeader: React.FC<PageHeaderProps> = ({
  label,
  title,
  badges,
  currentDate,
  onPrevious,
  onNext,
  onViewAll,
}) => {
  return (
    <div className="flex justify-between items-end mb-6">
      {/* Left Side */}
      <div>
        <div className="relative pt-3">
          <p className="absolute -top-3 left-0 text-xs font-normal text-[#777180] leading-[18px]">
            {label}
          </p>
          <h1 className="text-xl font-semibold text-[#1E1827] leading-[30px] mb-2">
            {title}
          </h1>
        </div>
        <div className="flex gap-4 items-center">
          {badges.map((badge, index) => (
            <div key={index} className="flex items-center gap-1">
              <span className="text-[20px] text-[#A8A4AE] leading-5">{badge.icon}</span>
              <span className="text-sm font-medium leading-5 text-[#474151]">
                {badge.label}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Right Side - Navigation */}
      <div className="flex gap-2 items-center">
        <button
          onClick={onPrevious}
          className="flex items-center justify-center w-9 h-9 bg-white border border-[#D7D5DA] rounded-lg text-base hover:bg-gray-50 shadow-[inset_0px_0px_0px_1px_rgba(13,10,18,0.18),inset_0px_-2px_0px_0px_rgba(13,10,18,0.05)]"
        >
          ←
        </button>
        <button className="flex items-center gap-1 px-3 py-2 bg-white border border-[#D7D5DA] rounded-lg text-sm font-medium text-[#474151] hover:bg-gray-50 shadow-[inset_0px_0px_0px_1px_rgba(13,10,18,0.18),inset_0px_-2px_0px_0px_rgba(13,10,18,0.05)]">
          {currentDate}
          <span className="text-xs">▼</span>
        </button>
        <button
          onClick={onNext}
          className="flex items-center justify-center w-9 h-9 bg-white border border-[#D7D5DA] rounded-lg text-base hover:bg-gray-50 shadow-[inset_0px_0px_0px_1px_rgba(13,10,18,0.18),inset_0px_-2px_0px_0px_rgba(13,10,18,0.05)]"
        >
          →
        </button>
        <button
          onClick={onViewAll}
          className="px-3 py-2 bg-white border border-[#D7D5DA] rounded-lg text-sm font-medium text-[#474151] ml-2 hover:bg-gray-50 shadow-[inset_0px_0px_0px_1px_rgba(13,10,18,0.18),inset_0px_-2px_0px_0px_rgba(13,10,18,0.05)]"
        >
          View all
        </button>
      </div>
    </div>
  );
};

export default PageHeader;

