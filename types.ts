
export interface VocabularyItem {
  hanzi: string;
  pinyin: string;
  english: string;
  category: string;
}

export type TestStage = 'pre' | 'practice' | 'post';
export type QuestionType = 'mcq' | 'scramble';

export interface QuestionItem {
  id: number;
  stage: TestStage;
  type?: QuestionType; // Optional for backward compatibility, default to mcq if undefined
  question: string;
  options?: string[]; // For MCQ
  words?: string[];   // For Scramble
  correct: string;
  feedback_fr: string;
}

export type GroupType = 'A' | 'B'; // A = Experimental (Detailed Feedback), B = Control (Basic Feedback)

export interface UserState {
  studentId: string | null;
  groupType: GroupType | null;
  badges: string[];
  examStage: number; 
  scores: {
    pre: number;
    post: number;
  };
  startTime: number | null;
  isLoggedIn: boolean;
  viewedVocabCards: Set<string>; 
  syntaxTestCompleted: boolean;
  completedWorkbookLessons: number[]; 
}

export type ViewState = 'LOGIN' | 'DASHBOARD' | 'VOCABULARY' | 'SYNTAX_TEST' | 'WORKBOOK' | 'GRAMMAR';

export type WorkbookQuestionType = 'match' | 'fill'; 

export interface WorkbookQuestion {
  id: string;
  lesson: number;
  type: WorkbookQuestionType;
  question: string; 
  pinyin?: string;
  options: { label: string; value: string; pinyin?: string }[]; 
  correctAnswer: string; 
}

export interface GrammarExample {
  hanzi: string;
  pinyin: string;
  translation: string;
}

export interface GrammarPoint {
  title: string;
  explanation: string; 
  examples: GrammarExample[];
}

export interface GrammarLesson {
  lesson: number;
  title: string;
  points: GrammarPoint[];
}
