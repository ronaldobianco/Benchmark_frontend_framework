import React from 'react';

interface AnomalyManagementCardProps {
  status: string;
  responsible: string;
  rootCause: string;
  statusDuration?: string;
  onStatusChange?: (value: string) => void;
  onResponsibleChange?: (value: string) => void;
  onRootCauseChange?: (value: string) => void;
}

const AnomalyManagementCard: React.FC<AnomalyManagementCardProps> = ({
  status,
  responsible,
  rootCause,
  statusDuration = 'In this status for 4 days',
  onStatusChange,
  onResponsibleChange,
  onRootCauseChange,
}) => {
  const statusOptions = [
    { value: 'new', label: 'New', color: '#1570EF' },
    { value: 'in_progress', label: 'In Progress', color: '#F79009' },
    { value: 'validated', label: 'Validated', color: '#17B26A' },
    { value: 'closed', label: 'Closed', color: '#667085' },
  ];

  const currentStatus = statusOptions.find((opt) => opt.value === status) || statusOptions[0];

  return (
    <div className="mb-6 bg-white border border-[#EAECF0] shadow-[0px_4px_6px_-1px_rgba(13,10,18,0.1),0px_2px_4px_-2px_rgba(13,10,18,0.06)] rounded-2xl p-5">
      {/* Header */}
      <div className="mb-6">
        <h3 className="text-base font-semibold text-[#1E1827] mb-1">Anomaly management</h3>
        <p className="text-sm font-normal text-[#595362]">
          Track status, assign a responsible person
          <br />
          and the root cause
        </p>
      </div>

      {/* Status Field */}
      <div className="mb-4">
        <div className="flex justify-between items-center mb-1.5">
          <label className="text-sm font-medium text-[#474151]">Status</label>
          <div className="flex items-center gap-1">
            <span className="text-base">⏱</span>
            <span className="text-xs text-[#777180]">{statusDuration}</span>
          </div>
        </div>
        <div className="relative">
          <select
            value={status}
            onChange={(e) => onStatusChange?.(e.target.value)}
            className="w-full px-3.5 py-2.5 bg-white border border-[#D0D5DD] rounded-lg text-base font-medium appearance-none cursor-pointer"
            style={{ color: currentStatus.color }}
          >
            {statusOptions.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
          <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none flex items-center gap-2">
            <div
              className="w-2 h-2 rounded-full"
              style={{ backgroundColor: currentStatus.color }}
            />
            <span className="text-base text-[#667085]">▼</span>
          </div>
        </div>
      </div>

      {/* Responsible Field */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-[#474151] mb-1.5">Responsible</label>
        <select
          value={responsible}
          onChange={(e) => onResponsibleChange?.(e.target.value)}
          className="w-full px-3.5 py-2.5 bg-white border border-[#D0D5DD] rounded-lg text-base font-normal text-[#667085] appearance-none cursor-pointer"
        >
          <option value="">Select a responsible</option>
          <option value="john_doe">John Doe</option>
          <option value="jane_smith">Jane Smith</option>
          <option value="bob_johnson">Bob Johnson</option>
        </select>
      </div>

      {/* Root Cause Field */}
      <div>
        <label className="block text-sm font-medium text-[#474151] mb-1.5">Root cause</label>
        <select
          value={rootCause}
          onChange={(e) => onRootCauseChange?.(e.target.value)}
          className="w-full px-3.5 py-2.5 bg-white border border-[#D0D5DD] rounded-lg text-base font-normal text-[#667085] appearance-none cursor-pointer"
        >
          <option value="">Select a root cause</option>
          <option value="equipment_failure">Equipment Failure</option>
          <option value="operational_issue">Operational Issue</option>
          <option value="data_error">Data Error</option>
          <option value="external_factor">External Factor</option>
        </select>
      </div>
    </div>
  );
};

export default AnomalyManagementCard;

