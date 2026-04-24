import * as tf from '@tensorflow/tfjs';

let model: tf.LayersModel | null = null;
let modelLabels: string[] = ['Fertilizer', 'Need treateament', 'not fertilizer'];

/**
 * Load TensorFlow.js model from your downloaded files
 */
export async function loadModel(): Promise<tf.LayersModel> {
  if (model) return model;
  
  const modelURL = '/models/model.json';
  const metadataURL = '/models/metadata.json';
  
  try {
    const metadataResponse = await fetch(metadataURL);
    if (metadataResponse.ok) {
      const metadata = await metadataResponse.json();
      console.log('📋 Full metadata:', metadata);
      if (metadata.labels) {
        modelLabels = metadata.labels;
        console.log('📋 Labels from metadata:', modelLabels);
      }
    }
    
    model = await tf.loadLayersModel(modelURL);
    console.log('✅ WasteWiseAI model loaded successfully');
    console.log('📊 Categories:', modelLabels);
    return model;
  } catch (error) {
    console.error('❌ Failed to load model from /models/', error);
    throw error;
  }
}

export interface ClassificationResult {
  category: string;
  categoryIndex: number;
  confidence: number;
  isCompostable: 'yes' | 'treatment' | 'no';
  explanation: string;
}

export function getCategories(): string[] {
  return ['Fertilizer', 'Needs Treatment', 'Cannot Compost'];
}

function getExplanation(category: string): string {
  if (category === 'Fertilizer') {
    return '✅ This waste is perfect for composting! It will become nutrient-rich fertilizer for vertical farming.';
  } else if (category === 'Needs Treatment') {
    return '⚠️ This waste can be composted but needs special treatment first (shredding, mixing, or pre-decomposition).';
  } else {
    return '❌ This waste cannot become compost. Please dispose of it in recycling or general waste bin.';
  }
}

function getCompostableStatus(category: string): 'yes' | 'treatment' | 'no' {
  if (category === 'Fertilizer') {
    return 'yes';
  } else if (category === 'Needs Treatment') {
    return 'treatment';
  } else {
    return 'no';
  }
}

/**
 * Map model's raw labels to display labels
 */
function mapToDisplayCategory(rawCategory: string, index: number): string {
  console.log('Mapping raw category:', rawCategory, 'index:', index);
  
  // Check by index first (most reliable)
  if (index === 0) {
    return 'Fertilizer';
  } else if (index === 1) {
    return 'Needs Treatment';
  } else if (index === 2) {
    return 'Cannot Compost';
  }
  
  // Fallback: check by text
  const lower = rawCategory.toLowerCase();
  if (lower.includes('fertilizer')) {
    return 'Fertilizer';
  } else if (lower.includes('treateament') || lower.includes('treatment')) {
    return 'Needs Treatment';
  } else {
    return 'Cannot Compost';
  }
}

/**
 * Classify an image using the loaded model
 */
export async function classifyImage(imageElement: HTMLImageElement | HTMLCanvasElement): Promise<ClassificationResult> {
  if (!model) {
    throw new Error('Model not loaded. Call loadModel() first.');
  }
  
  // Preprocess image to 224x224
  const tensor = tf.browser
    .fromPixels(imageElement)
    .resizeNearestNeighbor([224, 224])
    .toFloat()
    .div(tf.scalar(255))
    .expandDims(0);
  
  const predictions = await (model.predict(tensor) as tf.Tensor).data();
  tensor.dispose();
  
  // Get the highest confidence index
  const predictionsArray = Array.from(predictions);
  const maxIndex = predictionsArray.indexOf(Math.max(...predictionsArray));
  const confidence = predictionsArray[maxIndex];
  
  // Get raw category from model
  const rawCategory = modelLabels[maxIndex];
  
  console.log('🔬 MODEL PREDICTION:', {
    rawCategory,
    maxIndex,
    confidence: (confidence * 100).toFixed(1) + '%',
    allPredictions: predictionsArray.map((p, i) => `${modelLabels[i]}: ${(p * 100).toFixed(1)}%`)
  });
  
  // Map to display category
  const displayCategory = mapToDisplayCategory(rawCategory, maxIndex);
  
  console.log('✅ Display category:', displayCategory);
  
  return {
    category: displayCategory,
    categoryIndex: maxIndex,
    confidence: confidence,
    isCompostable: getCompostableStatus(displayCategory),
    explanation: getExplanation(displayCategory),
  };
}

export function isModelLoaded(): boolean {
  return model !== null;
}