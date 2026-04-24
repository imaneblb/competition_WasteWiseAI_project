import { Trash2, Clock, CheckCircle, AlertTriangle, XCircle } from "lucide-react";
import { Button } from "@/components/ui/button";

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

interface HistoryPanelProps {
  history: AnalysisRecord[];
  onSelect: (record: AnalysisRecord) => void;
  onClear: () => void;
}

// Map category to display style
const getCategoryStyle = (category: string) => {
  const lowerCat = category.toLowerCase();
  if (lowerCat.includes('fertilizer') || lowerCat.includes('compost')) {
    return {
      bg: 'bg-green-100',
      text: 'text-green-700',
      icon: <CheckCircle className="h-3.5 w-3.5 text-green-600" />,
      emoji: '✅',
    };
  } else if (lowerCat.includes('treatment') || lowerCat.includes('need')) {
    return {
      bg: 'bg-yellow-100',
      text: 'text-yellow-700',
      icon: <AlertTriangle className="h-3.5 w-3.5 text-yellow-600" />,
      emoji: '⚠️',
    };
  } else {
    return {
      bg: 'bg-red-100',
      text: 'text-red-700',
      icon: <XCircle className="h-3.5 w-3.5 text-red-600" />,
      emoji: '❌',
    };
  }
};

const HistoryPanel = ({ history, onSelect, onClear }: HistoryPanelProps) => {
  if (history.length === 0) {
    return (
      <div className="bg-white rounded-2xl p-6 text-center border border-gray-100 shadow-sm">
        <Clock className="h-10 w-10 text-gray-300 mx-auto mb-3" />
        <p className="text-gray-400 text-sm">No analyses yet</p>
        <p className="text-gray-300 text-xs mt-1">Upload an image to get started</p>
      </div>
    );
  }

  // Format the date nicely
  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} min ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
  };

  return (
    <div className="bg-white rounded-2xl p-4 border border-gray-100 shadow-sm">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-800 flex items-center gap-2">
          <Clock className="h-4 w-4 text-gray-500" /> 
          Recent Analyses
        </h3>
        <Button 
          variant="ghost" 
          size="sm" 
          onClick={onClear} 
          className="text-gray-400 hover:text-red-500 hover:bg-red-50 h-8 px-2"
        >
          <Trash2 className="h-3.5 w-3.5" />
          <span className="text-xs ml-1 hidden sm:inline">Clear</span>
        </Button>
      </div>
      
      <div className="space-y-2 max-h-96 overflow-y-auto">
        {history.map((record) => {
          const style = getCategoryStyle(record.category);
          return (
            <button
              key={record.id}
              onClick={() => onSelect(record)}
              className="w-full flex items-center gap-3 p-2.5 rounded-xl hover:bg-gray-50 transition-colors text-left border border-transparent hover:border-gray-100"
            >
              <img
                src={record.imageDataUrl}
                alt="Analysis"
                className="w-12 h-12 rounded-lg object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-sm">{style.emoji}</span>
                  <span className={`text-sm font-medium truncate ${style.text}`}>
                    {record.category}
                  </span>
                </div>
                <div className="flex items-center gap-2 mt-0.5">
                  <span className="text-xs text-gray-400">
                    {formatDate(record.timestamp)}
                  </span>
                  <span className="text-xs text-gray-300">•</span>
                  <span className="text-xs text-gray-400">
                    {Math.round(record.confidence * 100)}%
                  </span>
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
};

export default HistoryPanel;