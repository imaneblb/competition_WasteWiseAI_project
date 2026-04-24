import { useState, useCallback, useEffect } from "react";
import { Leaf, Loader2, Recycle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";
import Header from "@/components/Header";
import ImageUpload from "@/components/ImageUpload";
import ResultCard from "@/components/ResultCard";
import HistoryPanel from "@/components/HistoryPanel";
import TipsSection from "@/components/TipsSection";
import { classifyImage, loadModel, isModelLoaded, type ClassificationResult } from "@/lib/aiService";
import { getHistory, saveAnalysis, clearHistory, type AnalysisRecord } from "@/lib/analysisStorage";

const Index = () => {
  const [preview, setPreview] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [result, setResult] = useState<ClassificationResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState<AnalysisRecord[]>(getHistory());

  // Load AI model on startup
  useEffect(() => {
    loadModel()
      .then(() => {
        console.log("✅ AI Model loaded successfully");
      })
      .catch((error) => {
        console.error("Failed to load model:", error);
        toast.error("Failed to load AI model. Please check that model files exist in /public/models/");
      });
  }, []);

  const handleImageSelected = useCallback((f: File, dataUrl: string) => {
    setFile(f);
    setPreview(dataUrl);
    setResult(null);
  }, []);

  const handleClear = useCallback(() => {
    setFile(null);
    setPreview(null);
    setResult(null);
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!preview) {
      toast.error("Please upload an image first");
      return;
    }
    
    if (!isModelLoaded()) {
      toast.error("AI Model not loaded yet. Please wait or refresh the page.");
      return;
    }
    
    setLoading(true);

    try {
      const img = new Image();
      img.src = preview;
      await new Promise((resolve) => (img.onload = resolve));
      const classResult = await classifyImage(img);
      
      setResult(classResult);

      // Save to history with ALL fields
      const record = saveAnalysis({
        imageDataUrl: preview,
        category: classResult.category,
        categoryIndex: classResult.categoryIndex,
        confidence: classResult.confidence,
        isCompostable: classResult.isCompostable,
        explanation: classResult.explanation,
      });
      setHistory(getHistory());

      // Show different messages based on result
      const messages = {
        Fertilizer: "✅ Great! This waste will become fertilizer for vertical farming!",
        "Needs Treatment": "⚠️ This can be composted but needs treatment first",
        "Cannot Compost": "❌ This waste cannot become compost. Please recycle."
      };
      toast.success(messages[classResult.category as keyof typeof messages] || `Analysis complete: ${classResult.category}`);
      
    } catch (error) {
      console.error(error);
      toast.error("Analysis failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }, [preview]);

  const handleHistorySelect = useCallback((record: AnalysisRecord) => {
    setPreview(record.imageDataUrl);
    setResult({
      category: record.category,
      categoryIndex: record.categoryIndex,
      confidence: record.confidence,
      isCompostable: record.isCompostable || (record.category === "Fertilizer" ? "yes" : record.category === "Needs Treatment" ? "treatment" : "no"),
      explanation: record.explanation || "",
    });
    toast.success("Loaded previous analysis");
  }, []);

  const handleClearHistory = useCallback(() => {
    clearHistory();
    setHistory([]);
    toast.success("History cleared");
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      <Header />

      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Main content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Upload area */}
            <ImageUpload
              onImageSelected={handleImageSelected}
              preview={preview}
              onClear={handleClear}
            />

            {/* Analyze button - ONLY appears when an image is uploaded AND no result yet */}
            {preview && !result && !loading && (
              <div className="flex justify-center animate-slide-up">
                <Button
                  size="lg"
                  onClick={handleAnalyze}
                  className="gap-2 px-8 py-6 text-lg rounded-xl shadow-lg hover:shadow-xl transition-all bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white"
                >
                  <Recycle className="h-5 w-5" />
                  Classify with AI
                </Button>
              </div>
            )}

            {/* Loading state */}
            {loading && (
              <div className="flex justify-center">
                <div className="bg-white rounded-xl p-4 shadow-sm flex items-center gap-3">
                  <Loader2 className="h-5 w-5 animate-spin text-green-600" />
                  <span className="text-gray-600">AI is analyzing your waste...</span>
                </div>
              </div>
            )}

            {/* Result */}
            {result && <ResultCard result={result} />}

            {/* Analyze another button - appears after result */}
            {result && (
              <div className="flex justify-center">
                <Button 
                  variant="outline" 
                  onClick={handleClear} 
                  className="gap-2 border-gray-300 hover:border-green-400 hover:bg-green-50"
                >
                  <Leaf className="h-4 w-4 text-green-600" /> 
                  Analyze Another Waste
                </Button>
              </div>
            )}
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            <HistoryPanel
              history={history}
              onSelect={handleHistorySelect}
              onClear={handleClearHistory}
            />
            <TipsSection />
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-gray-100 mt-12 py-4 text-center">
        <div className="container mx-auto px-4">
          <div className="flex flex-col items-center gap-1">
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <span>♻️</span>
              <span className="font-medium text-gray-500">WasteWiseAI</span>
              <span>•</span>
              <span>AI-Powered</span>
              <span>•</span>
              <span>Zero Waste</span>
            </div>
            <p className="text-gray-400 text-xs">
              École Nationale Supérieure des Energies Renouvelables | 14 Avril 2026
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Index;