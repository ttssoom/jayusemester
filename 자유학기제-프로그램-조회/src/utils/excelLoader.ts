import * as XLSX from 'xlsx';
import { StudentProgram } from '../types';
import { SAMPLE_STUDENTS } from '../data/sampleStudents';

export interface LoadResult {
  students: StudentProgram[];
  source: 'file' | 'sample';
  fileName?: string;
  totalCount: number;
  error?: string;
}

export function normalizeNumber(val: any): string {
  if (val === undefined || val === null) return '';
  const str = String(val).trim();
  // Extract number if formatted like "1반", "1번", "01"
  const digits = str.replace(/[^0-9]/g, '');
  if (digits) {
    return String(parseInt(digits, 10));
  }
  return str;
}

export function normalizeName(val: any): string {
  if (!val) return '';
  return String(val).replace(/\s+/g, '').toLowerCase();
}

export function parseExcelRows(data: any[][]): StudentProgram[] {
  if (!data || data.length === 0) return [];

  const results: StudentProgram[] = [];
  
  // Detect if row 0 is a header
  let startRow = 0;
  if (data.length > 0) {
    const firstCell = String(data[0][0] ?? '').trim();
    const secondCell = String(data[0][1] ?? '').trim();
    const thirdCell = String(data[0][2] ?? '').trim();
    
    // Check if header contains words like 반, 번호, 이름, 학급, etc.
    if (
      firstCell.includes('반') ||
      firstCell.includes('학급') ||
      secondCell.includes('번') ||
      thirdCell.includes('이름') ||
      thirdCell.includes('성명') ||
      isNaN(Number(firstCell.replace(/[^0-9]/g, '') || 'NaN'))
    ) {
      startRow = 1;
    }
  }

  for (let i = startRow; i < data.length; i++) {
    const row = data[i];
    if (!row || row.length < 3) continue;

    const rawClass = row[0];
    const rawNum = row[1];
    const rawName = row[2];

    if (rawClass === undefined || rawClass === null || rawClass === '' ||
        rawNum === undefined || rawNum === null || rawNum === '' ||
        !rawName) {
      continue;
    }

    const classNum = normalizeNumber(rawClass);
    const studentNum = normalizeNumber(rawNum);
    const name = String(rawName).trim();

    if (!classNum || !studentNum || !name) continue;

    results.push({
      classNum,
      studentNum,
      name,
      term1Subject1: String(row[3] ?? '').trim() || '-',
      term1Subject2: String(row[4] ?? '').trim() || '-',
      term1Career: String(row[5] ?? '').trim() || '-',
      term2Subject1: String(row[6] ?? '').trim() || '-',
      term2Subject2: String(row[7] ?? '').trim() || '-',
      term2Career: String(row[8] ?? '').trim() || '-',
    });
  }

  return results;
}

export async function loadStudentData(): Promise<LoadResult> {
  const fileCandidates = ['/students.xlsx', '/data.xlsx', '/학생명단.xlsx', '/students.xls'];

  for (const filePath of fileCandidates) {
    try {
      const response = await fetch(filePath, { cache: 'no-cache' });
      if (response.ok) {
        const arrayBuffer = await response.arrayBuffer();
        const workbook = XLSX.read(arrayBuffer, { type: 'array' });
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        const jsonData = XLSX.utils.sheet_to_json<any[]>(worksheet, { header: 1 });
        
        const parsed = parseExcelRows(jsonData);
        if (parsed.length > 0) {
          return {
            students: parsed,
            source: 'file',
            fileName: filePath.replace('/', ''),
            totalCount: parsed.length,
          };
        }
      }
    } catch {
      // ignore and try next
    }
  }

  // Fallback to sample students
  return {
    students: SAMPLE_STUDENTS,
    source: 'sample',
    totalCount: SAMPLE_STUDENTS.length,
  };
}

export function findStudent(
  students: StudentProgram[],
  classInput: string,
  numInput: string,
  nameInput: string
): StudentProgram | null {
  const cNorm = normalizeNumber(classInput);
  const nNorm = normalizeNumber(numInput);
  const nameNorm = normalizeName(nameInput);

  if (!cNorm || !nNorm || !nameNorm) return null;

  const found = students.find((s) => {
    const sCNorm = normalizeNumber(s.classNum);
    const sNNorm = normalizeNumber(s.studentNum);
    const sNameNorm = normalizeName(s.name);

    return sCNorm === cNorm && sNNorm === nNorm && sNameNorm === nameNorm;
  });

  return found || null;
}
