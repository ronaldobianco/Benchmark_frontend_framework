import React from 'react';

const Sidebar: React.FC = () => {
  const [activeItem, setActiveItem] = React.useState<string>('electricity');

  const navItems = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'electricity', icon: '⚡', label: 'Electricity' },
    { id: 'analytics', icon: '📊', label: 'Analytics' },
    { id: 'documents', icon: '📄', label: 'Documents' },
    { id: 'settings', icon: '⚙️', label: 'Settings' },
  ];

  return (
    <div className="w-[68px] bg-[#7F56D9] flex flex-col items-center py-6 gap-4 fixed left-0 top-0 bottom-0 z-50">
      {/* Avatar */}
      <div className="w-10 h-10 rounded-full bg-[#6941C6] flex items-center justify-center text-white text-base font-semibold">
        E
      </div>

      {/* Navigation Items */}
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => setActiveItem(item.id)}
          className={`w-10 h-10 rounded-lg flex items-center justify-center text-[20px] border-none cursor-pointer transition-all ${
            activeItem === item.id
              ? 'bg-white/16 text-white'
              : 'bg-transparent text-[#D9C6F5] hover:bg-white/8'
          }`}
          title={item.label}
        >
          {item.icon}
        </button>
      ))}
    </div>
  );
};

export default Sidebar;

