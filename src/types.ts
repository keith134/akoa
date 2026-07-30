export interface SlideData {
  id: number;
  step: string;
  title: string;
  presenter?: string;
}

export interface BallCounts {
  red: number;
  blue: number;
  green: number;
}

export type BallColor = 'red' | 'blue' | 'green';
