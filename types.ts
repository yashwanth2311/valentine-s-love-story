
export type AppPhase = 'asking' | 'celebrating' | 'memories';

export interface Memory {
  id: number;
  imageUrl: string;
  caption: string;
  date?: string;
}
