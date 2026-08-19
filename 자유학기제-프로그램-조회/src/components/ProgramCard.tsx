import React from 'react';

interface ProgramCardProps {
  termTitle: string;
  theme: 'indigo' | 'emerald';
  subject1: string;
  subject2: string;
  career: string;
}

export const ProgramCard: React.FC<ProgramCardProps> = ({
  termTitle,
  theme,
  subject1,
  subject2,
  career,
}) => {
  const isIndigo = theme === 'indigo';
  const pillClass = isIndigo ? 'bg-indigo-500' : 'bg-emerald-500';
  const labelClass = isIndigo ? 'text-indigo-600' : 'text-emerald-600';

  return (
    <div className="bg-white rounded-xl shadow-sm border border-slate-200 flex flex-col overflow-hidden">
      {/* Card Header */}
      <div className="p-5 border-b border-slate-100 bg-slate-50/50 rounded-t-xl flex items-center justify-between">
        <h2 className="font-bold text-slate-800 flex items-center gap-2.5 text-base">
          <span className={`w-2 h-6 ${pillClass} rounded-full`}></span>
          {termTitle}
        </h2>
        <span className="text-[11px] font-semibold text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md">
          3개 강좌
        </span>
      </div>

      {/* Card Content */}
      <div className="p-6 flex flex-col gap-6 justify-center flex-1">
        {/* Item 1 */}
        <div className="flex flex-col gap-1">
          <span className={`text-[10px] sm:text-[11px] font-bold ${labelClass} uppercase tracking-widest`}>
            주제선택 (월 3, 4교시)
          </span>
          <p className="text-lg font-medium text-slate-800 break-keep">
            {subject1 || '-'}
          </p>
        </div>

        <div className="border-t border-slate-100"></div>

        {/* Item 2 */}
        <div className="flex flex-col gap-1">
          <span className={`text-[10px] sm:text-[11px] font-bold ${labelClass} uppercase tracking-widest`}>
            주제선택 (월 5, 6교시)
          </span>
          <p className="text-lg font-medium text-slate-800 break-keep">
            {subject2 || '-'}
          </p>
        </div>

        <div className="border-t border-slate-100"></div>

        {/* Item 3 */}
        <div className="flex flex-col gap-1">
          <span className={`text-[10px] sm:text-[11px] font-bold ${labelClass} uppercase tracking-widest`}>
            진로탐색 (5, 6교시)
          </span>
          <p className="text-lg font-medium text-slate-800 break-keep">
            {career || '-'}
          </p>
        </div>
      </div>
    </div>
  );
};
