import React, { useState } from 'react';
import { StudentProgram } from '../types';
import { ProgramCard } from './ProgramCard';
import { Check, Copy, UserCheck, ArrowLeft } from 'lucide-react';

interface SearchResultProps {
  student: StudentProgram;
  onReset: () => void;
}

export const SearchResult: React.FC<SearchResultProps> = ({ student, onReset }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const text = `[자유학기제 수강 배정 결과]\n학생: ${student.classNum}반 ${student.studentNum}번 ${student.name}\n\n[1기 (1학기)]\n- 주제선택(월 3,4교시): ${student.term1Subject1}\n- 주제선택(월 5,6교시): ${student.term1Subject2}\n- 진로탐색(5,6교시): ${student.term1Career}\n\n[2기 (2학기)]\n- 주제선택(월 3,4교시): ${student.term2Subject1}\n- 주제선택(월 5,6교시): ${student.term2Subject2}\n- 진로탐색(5,6교시): ${student.term2Career}`;

    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  return (
    <div id="search-result" className="flex flex-col gap-6">
      {/* Student Badge Banner */}
      <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3.5">
          <div className="w-10 h-10 rounded-lg bg-indigo-600 text-white flex items-center justify-center font-bold text-lg shadow-sm">
            <UserCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-[11px] font-bold text-indigo-600 uppercase tracking-wider">
              수강 배정 확인
            </div>
            <h2 className="text-xl font-bold text-slate-800 tracking-tight">
              {student.classNum}반 {student.studentNum}번{' '}
              <span className="text-indigo-600">{student.name}</span> 학생
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            id="btn-copy-result"
            onClick={handleCopy}
            className="h-9 px-3.5 rounded-lg bg-slate-50 hover:bg-slate-100 active:bg-slate-200 border border-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" />
                <span className="text-emerald-600 font-bold">복사 완료</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-slate-500" />
                <span>결과 복사</span>
              </>
            )}
          </button>

          <button
            id="btn-search-again"
            onClick={onReset}
            className="h-9 px-3.5 rounded-lg bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white text-xs font-semibold flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm shadow-indigo-100"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>다른 학생 조회</span>
          </button>
        </div>
      </div>

      {/* 1기 and 2기 Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <ProgramCard
          termTitle="1기 (1학기) 수강 정보"
          theme="indigo"
          subject1={student.term1Subject1}
          subject2={student.term1Subject2}
          career={student.term1Career}
        />

        <ProgramCard
          termTitle="2기 (2학기) 수강 정보"
          theme="emerald"
          subject1={student.term2Subject1}
          subject2={student.term2Subject2}
          career={student.term2Career}
        />
      </div>
    </div>
  );
};
