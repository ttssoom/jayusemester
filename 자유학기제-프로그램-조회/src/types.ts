export interface StudentProgram {
  classNum: number | string;
  studentNum: number | string;
  name: string;
  term1Subject1: string; // 1기 주제선택 (월 3,4교시)
  term1Subject2: string; // 1기 주제선택 (월 5,6교시)
  term1Career: string;   // 1기 진로탐색 (5,6교시)
  term2Subject1: string; // 2기 주제선택 (월 3,4교시)
  term2Subject2: string; // 2기 주제선택 (월 5,6교시)
  term2Career: string;   // 2기 진로탐색 (5,6교시)
}

export interface SearchQuery {
  classNum: string;
  studentNum: string;
  name: string;
}
