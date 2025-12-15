export type CategoryId = 
  | 'general' 
  | 'cat1' 
  | 'cat2' 
  | 'cat3' 
  | 'cat4' 
  | 'cat5' 
  | 'cat6' 
  | 'cat7' 
  | 'cat8' 
  | 'cat9' 
  | 'transitional' 
  | 'all';

export interface VocabularyItem {
  id: string;
  term: string; // English
  definition: string; // Thai
  category: CategoryId;
}

export interface Question {
  target: VocabularyItem;
  options: VocabularyItem[]; // 4 options including target
}

export interface AnswerRecord {
  question: VocabularyItem;
  selectedDefinition: string;
  isCorrect: boolean;
}

export interface GameState {
  status: 'menu' | 'playing' | 'summary';
  currentCategory: CategoryId | null;
  questions: Question[];
  currentIndex: number;
  score: number;
  history: AnswerRecord[];
}