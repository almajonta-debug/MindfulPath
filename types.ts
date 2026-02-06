export interface Quote {
  text: string;
  author: string;
}

export enum ExerciseType {
  CBT = 'КПТ',
  ACT = 'ACT',
}

export interface ExerciseData {
  id: string;
  type: ExerciseType;
  title: string;
  description: string;
  inputs: {
    label: string;
    placeholder: string;
    key: string;
    rows?: number;
  }[];
}

export interface SavedProgress {
  count: number;
  lastUpdated: string; // ISO Date string
  notes: Record<string, any>; // Stores user inputs by exercise ID
}