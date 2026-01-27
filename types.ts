
export interface VocabularyItem {
  hanzi: string;
  pinyin: string;
  english: string;
  category: string;
}

export type TestStage = 'pre' | 'practice' | 'post';

export interface QuestionItem {
  id: number;
  stage: TestStage;
  question: string;
  options: string[];
  correct: string;
  feedback_fr: string;
}

export type GroupType = 'A' | 'B'; // A = Experimental (Detailed Feedback), B = Control (Basic Feedback)

export interface UserState {
  studentId: string | null;
  groupType: GroupType | null;
  badges: string[];
  examStage: number; // For tracking progress within the Syntax Test module flow
  scores: {
    pre: number;
    post: number;
  };
  startTime: number | null;
  isLoggedIn: boolean;
  viewedVocabCards: Set<string>; // Track hanzi of viewed cards
  syntaxTestCompleted: boolean;
  completedWorkbookLessons: number[]; // Track completed workbook lessons
}

export type ViewState = 'LOGIN' | 'DASHBOARD' | 'VOCABULARY' | 'SYNTAX_TEST' | 'WORKBOOK' | 'GRAMMAR';

// New Types for Workbook
export type WorkbookQuestionType = 'match' | 'fill'; // Match sentence or Fill blank

export interface WorkbookQuestion {
  id: string;
  lesson: number;
  type: WorkbookQuestionType;
  question: string; // The prompt or sentence with blank
  pinyin?: string;
  options: { label: string; value: string; pinyin?: string }[]; // Label: A,B,C... Value: content
  correctAnswer: string; // The label (A, B, C...) or the word
}

// New Types for Grammar Module
export interface GrammarExample {
  hanzi: string;
  pinyin: string;
  translation: string;
}

export interface GrammarPoint {
  title: string;
  explanation: string; // Explanation in French
  examples: GrammarExample[];
}

export interface GrammarLesson {
  lesson: number;
  title: string;
  points: GrammarPoint[];
}
