type BilingualText = {
  en: string;
  ar: string;
};

export type Language = 'en' | 'ar';

export interface HistoricalPlace {
  name: BilingualText;
  coords: [number, number];
  desc: BilingualText;
  photo: string;
  generatedAncient?: string;
  generatedFuturistic?: string;
}

export interface Event {
  title: BilingualText;
  date: string;
  neighborhood: string;
  type: string;
}

export interface Service {
  type: 'hospital' | 'pharmacy';
  name: string;
  addr: string;
  coords: [number, number];
  phone: string;
}

export interface NewsItem {
  title: BilingualText;
  date: string;
  summary: BilingualText;
  image: string;
}

// Fix: Add missing Workflow and NodeData types.
export interface NodeData {
  id: string;
  name: string;
  position: [number, number];
  type?: string;
}

export interface Workflow {
  nodes: NodeData[];
  connections: Record<string, {
    main: ({ node: string })[][];
  }>;
}