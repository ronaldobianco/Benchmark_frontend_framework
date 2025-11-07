import React from 'react';

interface EnerseeIntelligenceCardProps {
  title: string;
  description: string;
  confidence: string;
  dailyImpact: { value: number; unit: string };
  totalImpact: { value: number; unit: string };
  aboveBaseline: { value: number; unit?: string };
}

const EnerseeIntelligenceCard: React.FC<EnerseeIntelligenceCardProps> = ({
  title,
  description,
  confidence,
  dailyImpact,
  totalImpact,
  aboveBaseline,
}) => {
  return (
    <div className="mb-6 bg-white border border-[#EAECF0] shadow-[0px_1px_2px_rgba(16,24,40,0.05)] rounded-2xl p-5">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-1">
          <span className="text-[20px] text-[#7F56D9]">🧠</span>
          <span className="text-sm font-medium text-[#522B89]">Enersee Intelligence</span>
          <span className="px-1.5 py-0.5 text-xs font-semibold rounded-md bg-[#F9F6FE] text-[#6934BC] border border-[#E4D9FB] h-[22px] flex items-center">
            BETA
          </span>
        </div>
        <button className="px-2 h-8 text-sm font-semibold rounded-lg bg-gradient-to-r from-[#F9F6FE] to-[#F0EAFD] text-[#6934BC] border border-[#9566E6] hover:opacity-90 flex items-center gap-1.5">
          <span className="text-[20px]">🧠</span>
          Ask Enersee
        </button>
      </div>

      {/* Content */}
      <div className="mb-2">
        <h3 className="text-base font-semibold text-[#1E1827] mb-1">{title}</h3>
        <p className="text-base font-normal text-[#474151] mb-2">{description}</p>
        <div className="flex justify-between items-center">
          <p className="text-xs font-normal italic text-[#777180]">{confidence}</p>
          <div className="flex gap-0">
            <button className="p-1 text-[#777180] hover:bg-gray-50 rounded">
              <span className="text-base">👍</span>
            </button>
            <button className="p-1 text-[#777180] hover:bg-gray-50 rounded">
              <span className="text-base">👎</span>
            </button>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="h-px bg-[#EAECF0] my-4" />

      {/* Impact Metrics */}
      <div className="flex justify-around gap-5">
        {/* Daily Impact */}
        <div className="text-center flex-1">
          <div className="flex items-center justify-center gap-1 mb-1">
            <span className="text-sm font-medium leading-5 text-[#595362]">Daily impact</span>
            <span className="text-base text-[#98A2B3]">❓</span>
          </div>
          <div className="text-xl font-semibold leading-[30px] text-[#D92D20]">
            +{dailyImpact.value} EUR
            <span className="text-sm font-semibold leading-5 text-[#D92D20]">
              /{dailyImpact.unit}
            </span>
          </div>
        </div>

        {/* Total Impact */}
        <div className="text-center flex-1">
          <div className="flex items-center justify-center gap-1 mb-1">
            <span className="text-sm font-medium leading-5 text-[#595362]">Total impact</span>
            <span className="text-base text-[#98A2B3]">❓</span>
          </div>
          <div className="text-xl font-semibold leading-[30px] text-[#D92D20]">
            +{totalImpact.value.toLocaleString()} EUR
            <span className="text-sm font-semibold leading-5 text-[#D92D20]">
              /{totalImpact.unit}
            </span>
          </div>
        </div>

        {/* Above Baseline */}
        <div className="text-center flex-1">
          <div className="flex items-center justify-center gap-1 mb-1">
            <span className="text-sm font-medium leading-5 text-[#595362]">Above baseline</span>
            <span className="text-base text-[#98A2B3]">❓</span>
          </div>
          <div className="flex items-center justify-center gap-1">
            <span className="text-xl text-[#D92D20]">📈</span>
            <span className="text-xl font-semibold leading-[30px] text-[#D92D20]">
              +{aboveBaseline.value}%
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnerseeIntelligenceCard;

