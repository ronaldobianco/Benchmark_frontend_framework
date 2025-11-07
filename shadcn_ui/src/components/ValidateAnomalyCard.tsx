import React, { useState } from 'react';

interface ValidateAnomalyCardProps {
  onMarkValidated?: () => void;
  onCloseAnomaly?: () => void;
}

const ValidateAnomalyCard: React.FC<ValidateAnomalyCardProps> = ({
  onMarkValidated,
  onCloseAnomaly,
}) => {
  const [assignChecked, setAssignChecked] = useState(false);

  return (
    <div className="mb-6 bg-white border border-[#EAECF0] shadow-[0px_4px_6px_-1px_rgba(13,10,18,0.1),0px_2px_4px_-2px_rgba(13,10,18,0.06)] rounded-2xl p-5">
      <div className="flex gap-4 mb-5">
        {/* Featured Icon */}
        <div className="w-12 h-12 rounded-full bg-[#F9F6FE] flex items-center justify-center shrink-0">
          <span className="text-2xl text-[#7F56D9]">✓</span>
        </div>

        {/* Content */}
        <div className="flex-1">
          {/* Header */}
          <div className="h-12 flex flex-col justify-center">
            <p className="text-xs font-medium text-[#522B89]">Recommended next step</p>
            <h3 className="text-base font-semibold text-[#1E1827]">Validate anomaly</h3>
          </div>

          {/* Description */}
          <p className="text-sm font-normal text-[#595362] mb-4">
            Check the data to confirm if it's an anomaly. If so, assign someone to identify the
            issue. If not, close the anomaly.
          </p>

          {/* Todo Checkbox */}
          <div className="bg-[#FAFAFA] border border-[#EAE9EB] rounded-lg p-2 mb-0">
            <label className="flex items-start gap-2 cursor-pointer">
              <input
                type="checkbox"
                checked={assignChecked}
                onChange={(e) => setAssignChecked(e.target.checked)}
                className="w-4 h-4 mt-0.5 text-[#7F56D9] border-[#D7D5DA] rounded focus:ring-[#7F56D9] shrink-0"
              />
              <span className="text-sm font-normal leading-5 text-[#595362]">
                Assign someone to identify the issue
              </span>
            </label>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col gap-3">
        <button
          onClick={onMarkValidated}
          className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 bg-[#7D46D7] text-white text-base font-semibold rounded-lg border-2 border-white/12 shadow-[inset_0px_0px_0px_1px_rgba(13,10,18,0.18),inset_0px_-2px_0px_0px_rgba(13,10,18,0.05)] hover:bg-[#6941C6]"
        >
          <span className="text-xl">✓</span>
          Mark as validated
        </button>
        <button
          onClick={onCloseAnomaly}
          className="w-full flex items-center justify-center gap-1.5 py-2.5 px-4 bg-white text-[#474151] text-base font-semibold rounded-lg border border-[#D7D5DA] shadow-[inset_0px_0px_0px_1px_rgba(13,10,18,0.18),inset_0px_-2px_0px_0px_rgba(13,10,18,0.05)] hover:bg-[#F9FAFB]"
        >
          <span className="text-xl">✕</span>
          Close anomaly
        </button>
      </div>
    </div>
  );
};

export default ValidateAnomalyCard;

