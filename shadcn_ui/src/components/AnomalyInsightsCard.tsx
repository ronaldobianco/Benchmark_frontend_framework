import React, { useState } from 'react';

interface AnomalyInsightsCardProps {
  onViewChange?: (view: 'timeline' | 'heatmap') => void;
}

const AnomalyInsightsCard: React.FC<AnomalyInsightsCardProps> = ({ onViewChange }) => {
  const [activeView, setActiveView] = useState<'timeline' | 'heatmap'>('timeline');
  const [activeFilter, setActiveFilter] = useState<string>('measured');

  const filters = [
    { id: 'measured', label: 'Measured vs Expected' },
    { id: 'overconsumption', label: 'Overconsumption' },
    { id: 'cusum', label: 'Overconsumption (CuSUM)' },
  ];

  const handleViewChange = (view: 'timeline' | 'heatmap') => {
    setActiveView(view);
    onViewChange?.(view);
  };

  const legends = [
    { color: '#F04438', label: 'Selected anomaly' },
    { color: '#FDA29B', label: 'Anomaly period' },
    { color: '#E4D9FB', label: 'Other anomalies' },
    { color: '#59F1C4', label: 'Measured' },
    { color: '#1E1827', label: 'Expected consumption', isLine: true },
  ];

  return (
    <div className="mb-6 bg-white border border-[#EAECF0] shadow-[0px_1px_2px_rgba(16,24,40,0.05)] rounded-2xl p-5">
      {/* Header */}
      <div className="mb-4">
        <h3 className="text-base font-semibold text-[#101828] mb-1">Anomaly Insights</h3>
        <p className="text-sm font-normal text-[#475467]">
          View energy patterns and other anomalies to identify unusual consumption
        </p>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 p-1 bg-[#F9FAFB] rounded-xl mb-4">
        <button
          onClick={() => handleViewChange('timeline')}
          className={`flex-1 py-2 px-2 text-sm font-semibold rounded-lg transition-all ${
            activeView === 'timeline'
              ? 'bg-white text-[#7F56D9] shadow-[0px_1px_2px_rgba(16,24,40,0.05)]'
              : 'text-[#595362] hover:bg-[#F2F4F7]'
          }`}
        >
          Timeline
        </button>
        <button
          onClick={() => handleViewChange('heatmap')}
          className={`flex-1 py-2 px-2 text-sm font-semibold rounded-lg transition-all ${
            activeView === 'heatmap'
              ? 'bg-white text-[#7F56D9] shadow-[0px_1px_2px_rgba(16,24,40,0.05)]'
              : 'text-[#595362] hover:bg-[#F2F4F7]'
          }`}
        >
          Heatmap
        </button>
      </div>

      {/* Filters */}
      <div className="flex gap-2 mb-5 items-center">
        <span className="text-sm font-medium text-[#595362] mr-1">View</span>
        {filters.map((filter) => (
          <button
            key={filter.id}
            onClick={() => setActiveFilter(filter.id)}
            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-sm font-medium text-[#344054] border border-[#D0D5DD] h-8 ${
              activeFilter === filter.id ? 'bg-white' : 'bg-transparent'
            }`}
          >
            <span className="text-sm text-[#98A2B3]">❓</span>
            {filter.label}
          </button>
        ))}
      </div>

      {/* Chart Area */}
      <div className="h-[350px] bg-[#FAFAFA] border border-[#EAECF0] rounded-xl flex items-center justify-center mb-4">
        <div className="text-center">
          <span className="text-[#667085] text-sm">
            Chart visualization ({activeView} - {activeFilter})
          </span>
          <br />
          <span className="text-xs text-[#98A2B3]">
            Placeholder for actual chart implementation
          </span>
        </div>
      </div>

      {/* Legend */}
      <div className="flex flex-wrap gap-4 justify-end">
        {legends.map((legend, index) => (
          <div key={index} className="flex items-center gap-2">
            {legend.isLine ? (
              <div className="w-2 h-0.5" style={{ backgroundColor: legend.color }} />
            ) : (
              <div
                className="w-2 h-2 rounded-full border border-black/10"
                style={{ backgroundColor: legend.color }}
              />
            )}
            <span className="text-xs font-normal text-[#595362]">{legend.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AnomalyInsightsCard;

