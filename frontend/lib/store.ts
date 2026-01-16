import { create } from 'zustand'

interface DetectionResult {
  id: string
  fileName: string
  verdict: 'real' | 'fake' | 'uncertain'
  confidence: number
  processingTime: number
  timestamp: Date
}

interface AppState {
  detectionResults: DetectionResult[]
  isProcessing: boolean
  addDetectionResult: (result: DetectionResult) => void
  setProcessing: (processing: boolean) => void
  clearResults: () => void
}

export const useStore = create<AppState>((set) => ({
  detectionResults: [],
  isProcessing: false,
  addDetectionResult: (result) =>
    set((state) => ({
      detectionResults: [result, ...state.detectionResults],
    })),
  setProcessing: (processing) => set({ isProcessing: processing }),
  clearResults: () => set({ detectionResults: [] }),
}))
