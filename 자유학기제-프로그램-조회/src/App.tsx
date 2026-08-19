import React, { useState, useEffect } from 'react';
import { SearchForm } from './components/SearchForm';
import { SearchResult } from './components/SearchResult';
import { loadStudentData, findStudent, LoadResult } from './utils/excelLoader';
import { StudentProgram } from './types';
import { AlertCircle, RefreshCw, FileSpreadsheet, Sparkles } from 'lucide-react';

export default function App() {
  const [dataState, setDataState] = useState<LoadResult>({
    students: [],
    source: 'sample',
    totalCount: 0,
  });
  const [isLoadingData, setIsLoadingData] = useState(true);

  // Form State
  const [classNum, setClassNum] = useState('');
  const [studentNum, setStudentNum] = useState('');
  const [name, setName] = useState('');

  // Search Results State
  const [hasSearched, setHasSearched] = useState(false);
  const [foundStudent, setFoundStudent] = useState<StudentProgram | null>(null);

  // Initial Data Loading
  const initData = async () => {
    setIsLoadingData(true);
    try {
      const result = await loadStudentData();
      setDataState(result);
    } catch {
      // ignore
    } finally {
      setIsLoadingData(false);
    }
  };

  useEffect(() => {
    initData();
  }, []);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!classNum.trim() || !studentNum.trim() || !name.trim()) return;

    setHasSearched(true);
    const result = findStudent(dataState.students, classNum, studentNum, name);
    setFoundStudent(result);
  };

  const handleReset = () => {
    setClassNum('');
    setStudentNum('');
    setName('');
    setHasSearched(false);
    setFoundStudent(null);
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 flex flex-col justify-between font-sans antialiased">
      {/* Top Header */}
      <header className="bg-white border-b border-slate-200 px-6 sm:px-8 py-4 flex justify-between items-center shrink-0 shadow-xs">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 sm:w-10 sm:h-10 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg sm:text-xl shadow-sm">
            S
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-slate-800 tracking-tight">
              자유학기제 수강 신청 조회 시스템
            </h1>
            <p className="text-xs text-slate-500 font-medium hidden sm:block">
              학생별 1기 및 2기 배정 프로그램 확인
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-xs sm:text-sm text-slate-600 font-semibold bg-slate-100 px-3 py-1.5 rounded-lg border border-slate-200">
            자유학기제 프로그램
          </span>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 max-w-5xl w-full mx-auto p-4 sm:p-6 md:p-8 flex flex-col gap-6">
        {/* Search Section */}
        <SearchForm
          classNum={classNum}
          studentNum={studentNum}
          name={name}
          onChangeClass={(val) => {
            setClassNum(val);
            if (hasSearched) setHasSearched(false);
          }}
          onChangeStudentNum={(val) => {
            setStudentNum(val);
            if (hasSearched) setHasSearched(false);
          }}
          onChangeName={(val) => {
            setName(val);
            if (hasSearched) setHasSearched(false);
          }}
          onSubmit={handleSearch}
          onReset={handleReset}
          isLoading={isLoadingData}
        />

        {/* Search Results Display */}
        {hasSearched ? (
          <div>
            {foundStudent ? (
              <SearchResult student={foundStudent} onReset={handleReset} />
            ) : (
              <div
                id="search-not-found"
                className="bg-white rounded-xl shadow-sm border border-slate-200 p-8 text-center flex flex-col items-center gap-3"
              >
                <div className="w-12 h-12 rounded-full bg-rose-50 text-rose-600 flex items-center justify-center">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-800">
                    일치하는 학생 정보가 없습니다.
                  </h3>
                  <p className="text-sm text-slate-500 mt-1">
                    입력하신 <span className="font-semibold text-slate-700">{classNum}반 {studentNum}번 {name}</span> 정보가 맞는지 다시 확인해주세요.
                  </p>
                </div>
                <button
                  id="btn-retry"
                  onClick={() => {
                    setHasSearched(false);
                    const nameInput = document.getElementById('input-name');
                    nameInput?.focus();
                  }}
                  className="mt-2 px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold rounded-lg transition-colors cursor-pointer"
                >
                  다시 입력하기
                </button>
              </div>
            )}
          </div>
        ) : (
          /* Guide card when not searched yet */
          <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <div className="w-9 h-9 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center shrink-0">
                <Sparkles className="w-5 h-5" />
              </div>
              <div className="text-left">
                <h3 className="text-sm font-bold text-slate-800">
                  반, 번호, 성명을 입력 후 [조회하기]를 누르세요.
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  1기와 2기의 주제선택(월 3,4교시 / 월 5,6교시) 및 진로탐색(5,6교시) 배정 현황이 표시됩니다.
                </p>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="px-6 sm:px-8 py-3.5 bg-slate-100 text-slate-500 text-xs flex flex-col sm:flex-row justify-between items-center gap-2 shrink-0 border-t border-slate-200">
        <div className="flex items-center gap-2">
          <FileSpreadsheet className="w-3.5 h-3.5 text-slate-500" />
          <span>
            데이터 상태:{' '}
            <strong className="text-slate-700">
              {dataState.source === 'file'
                ? `엑셀 파일 적용 (${dataState.fileName})`
                : '기본 데이터'}
            </strong>{' '}
            (총 {dataState.totalCount}명)
          </span>
          <button
            onClick={initData}
            disabled={isLoadingData}
            className="ml-2 hover:text-slate-700 inline-flex items-center gap-1 transition-colors cursor-pointer text-slate-400"
            title="새로고침"
          >
            <RefreshCw className={`w-3 h-3 ${isLoadingData ? 'animate-spin' : ''}`} />
          </button>
        </div>

        <span className="text-[11px] text-slate-400">
          정보 오류 시 교무실 자유학기제 담당 선생님께 문의하세요.
        </span>
      </footer>
    </div>
  );
}
