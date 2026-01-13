
export type DecisionType = 'QUESTION' | 'RESULT' | 'JUMP';

export interface DecisionNode {
  id: string;
  type: DecisionType;
  title?: string;
  question?: string;
  description?: string;
  options?: {
    label: string;
    nextId: string;
    style?: string;
  }[];
  result?: {
    status: 'SUCCESS' | 'WARNING' | 'DANGER';
    title: string;
    content: string;
    tips?: string;
    checklist?: string[];
  };
}
