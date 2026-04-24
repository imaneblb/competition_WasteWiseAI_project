import { CheckCircle, AlertTriangle, XCircle, Leaf, Recycle, Trash2 } from "lucide-react";

interface ResultCardProps {
  result: {
    category: string;
    confidence: number;
    isCompostable: 'yes' | 'treatment' | 'no';
    explanation: string;
  } | null;
  isLoading?: boolean;
}

const ResultCard = ({ result, isLoading = false }: ResultCardProps) => {
  if (isLoading) {
    return (
      <div className="bg-gray-50 rounded-2xl p-8 text-center animate-pulse">
        <div className="w-16 h-16 bg-gray-200 rounded-full mx-auto mb-4"></div>
        <div className="h-4 bg-gray-200 rounded w-3/4 mx-auto mb-2"></div>
        <div className="h-3 bg-gray-200 rounded w-1/2 mx-auto"></div>
      </div>
    );
  }

  if (!result) {
    return (
      <div className="bg-gray-50 rounded-2xl p-8 text-center">
        <div className="w-20 h-20 bg-gray-100 rounded-full mx-auto flex items-center justify-center mb-4">
          <Leaf className="h-10 w-10 text-gray-300" />
        </div>
        <p className="text-gray-500">No analyses yet</p>
        <p className="text-gray-400 text-sm mt-1">Upload an image to get started</p>
      </div>
    );
  }

  const getResultStyle = () => {
    switch (result.isCompostable) {
      case 'yes':
        return {
          bg: 'bg-green-50 border-green-200',
          icon: <CheckCircle className="h-8 w-8 text-green-500" />,
          titleColor: 'text-green-700',
          badge: 'bg-green-100 text-green-700',
          badgeText: '✅ FERTILIZER'
        };
      case 'treatment':
        return {
          bg: 'bg-yellow-50 border-yellow-200',
          icon: <AlertTriangle className="h-8 w-8 text-yellow-500" />,
          titleColor: 'text-yellow-700',
          badge: 'bg-yellow-100 text-yellow-700',
          badgeText: '⚠️ NEEDS TREATMENT'
        };
      default:
        return {
          bg: 'bg-red-50 border-red-200',
          icon: <XCircle className="h-8 w-8 text-red-500" />,
          titleColor: 'text-red-700',
          badge: 'bg-red-100 text-red-700',
          badgeText: '❌ CANNOT COMPOST'
        };
    }
  };

  const style = getResultStyle();

  return (
    <div className={`rounded-2xl p-6 border ${style.bg} transition-all`}>
      <div className="flex items-start gap-4">
        <div className="flex-shrink-0">{style.icon}</div>
        <div className="flex-1">
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <span className={`text-sm font-semibold px-3 py-1 rounded-full ${style.badge}`}>
              {style.badgeText}
            </span>
            <span className="text-xs text-gray-500">
              Confidence: {(result.confidence * 100).toFixed(1)}%
            </span>
          </div>
          <p className={`text-sm ${style.titleColor} mt-1`}>
            {result.explanation}
          </p>
        </div>
      </div>
    </div>
  );
};

export default ResultCard;