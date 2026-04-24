export interface AnalysisRecord {
  id: string;
  imageDataUrl: string;
  category: string;
  categoryIndex: number;
  confidence: number;
  timestamp: string;
  isCompostable: 'yes' | 'treatment' | 'no';
  explanation: string;
}

const STORAGE_KEY = 'wastewiseai_history';
const MAX_RECORDS = 10;

export function getHistory(): AnalysisRecord[] {
  try {
    const data = localStorage.getItem(STORAGE_KEY);
    return data ? JSON.parse(data) : [];
  } catch {
    return [];
  }
}

export function saveAnalysis(record: Omit<AnalysisRecord, 'id' | 'timestamp'>): AnalysisRecord {
  const newRecord: AnalysisRecord = {
    ...record,
    id: crypto.randomUUID(),
    timestamp: new Date().toISOString(),
  };
  const history = getHistory();
  history.unshift(newRecord);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(history.slice(0, MAX_RECORDS)));
  return newRecord;
}

export function clearHistory(): void {
  localStorage.removeItem(STORAGE_KEY);
}