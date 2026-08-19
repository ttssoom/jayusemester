import React from 'react';
import { Search, RotateCcw } from 'lucide-react';

interface SearchFormProps {
  classNum: string;
  studentNum: string;
  name: string;
  onChangeClass: (val: string) => void;
  onChangeStudentNum: (val: string) => void;
  onChangeName: (val: string) => void;
  onSubmit: (e: React.FormEvent) => void;
  onReset: () => void;
  isLoading: boolean;
}

export const SearchForm: React.FC<SearchFormProps> = ({
  classNum,
  studentNum,
  name,
  onChangeClass,
  onChangeStudentNum,
  onChangeName,
  onSubmit,
  onReset,
  isLoading,
}) => {
  return (
    <form
      id="search-form"
      onSubmit={onSubmit}
      className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col md:flex-row md:items-end gap-5 shrink-0"
    >
      <div className="flex-1 grid grid-cols-1 sm:grid-cols-3 gap-5">
        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="input-class"
            className="text-xs font-bold text-slate-500 uppercase tracking-wider"
          >
            반
          </label>
          <div className="relative">
            <input
              id="input-class"
              type="text"
              inputMode="numeric"
              placeholder="예: 1"
              value={classNum}
              onChange={(e) => onChangeClass(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all placeholder:text-slate-400"
              required
              autoFocus
            />
            <span className="absolute right-3.5 top-3.5 text-xs font-semibold text-slate-400 pointer-events-none">
              반
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="input-number"
            className="text-xs font-bold text-slate-500 uppercase tracking-wider"
          >
            번호
          </label>
          <div className="relative">
            <input
              id="input-number"
              type="text"
              inputMode="numeric"
              placeholder="예: 15"
              value={studentNum}
              onChange={(e) => onChangeStudentNum(e.target.value)}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all placeholder:text-slate-400"
              required
            />
            <span className="absolute right-3.5 top-3.5 text-xs font-semibold text-slate-400 pointer-events-none">
              번
            </span>
          </div>
        </div>

        <div className="flex flex-col gap-1.5">
          <label
            htmlFor="input-name"
            className="text-xs font-bold text-slate-500 uppercase tracking-wider"
          >
            성명
          </label>
          <input
            id="input-name"
            type="text"
            placeholder="예: 홍길동"
            value={name}
            onChange={(e) => onChangeName(e.target.value)}
            className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg text-slate-700 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:bg-white transition-all placeholder:text-slate-400"
            required
          />
        </div>
      </div>

      <div className="flex items-center gap-2.5">
        <button
          id="btn-search-submit"
          type="submit"
          disabled={isLoading}
          className="flex-1 md:flex-none px-8 py-3 bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold rounded-lg transition-colors shadow-md shadow-indigo-100 flex items-center justify-center gap-2 cursor-pointer text-sm whitespace-nowrap disabled:opacity-50"
        >
          <Search className="w-4 h-4" />
          <span>조회하기</span>
        </button>

        {(classNum || studentNum || name) && (
          <button
            id="btn-search-reset"
            type="button"
            onClick={onReset}
            className="px-3.5 py-3 bg-slate-100 hover:bg-slate-200 text-slate-600 rounded-lg transition-colors cursor-pointer text-sm flex items-center justify-center"
            title="초기화"
          >
            <RotateCcw className="w-4 h-4" />
          </button>
        )}
      </div>
    </form>
  );
};
