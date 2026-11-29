export type ModuleId = 'beranda' | 'misteri' | 'kenali' | 'rancang' | 'kuis';

export type LearningPartId = Exclude<ModuleId, 'beranda'>;

export interface ColorSector {
  id: 'merah' | 'jingga' | 'kuning' | 'hijau' | 'biru' | 'ungu';
  name: string;
  category: 'Primer' | 'Sekunder';
  angle: number;
  hex: string;
  textHex: string;
  formula: string;
  ratio: string;
  scienceNote: string;
  cheapMaterial: string;
  visualCharacter: string;
}

export interface BudgetKit {
  id: 'poster-ekonomis' | 'pewarna-alami' | 'cat-air-siswa';
  name: string;
  subtitle: string;
  totalCost: number;
  commercialSixColorCost: number;
  materials: {
    merah: string;
    kuning: string;
    biru: string;
    media: string;
  };
  pros: string;
  dryingTime: string;
}

export interface QuizQuestion {
  id: number;
  topic: string;
  question: string;
  swatchPair?: [string, string];
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface PartMeta {
  id: LearningPartId;
  number: string;
  title: string;
  subtitle: string;
  stemFocus: string;
  description: string;
}
