'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import { Shield, Zap, Clock, FileCheck } from 'lucide-react'
import { FileUpload } from '@/components/file-upload'
import { DetectionResult } from '@/components/detection-result'
import { WebcamCapture } from '@/components/webcam-capture'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { useStore } from '@/lib/store'

export default function Home() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [activeTab, setActiveTab] = useState<'upload' | 'webcam'>('upload')
  const { detectionResults, isProcessing, addDetectionResult, setProcessing } = useStore()

  const handleFileSelect = (file: File) => {
    setSelectedFile(file)
  }

  const handleAnalyze = async () => {
    if (!selectedFile) return

    setProcessing(true)
    
    // Simulate API call
    setTimeout(() => {
      const mockResult = {
        id: Math.random().toString(36).substr(2, 9),
        fileName: selectedFile.name,
        verdict: Math.random() > 0.5 ? 'real' : 'fake',
        confidence: Math.random() * 30 + 70,
        processingTime: Math.floor(Math.random() * 1000) + 500,
        timestamp: new Date(),
      }
      
      addDetectionResult(mockResult as any)
      setProcessing(false)
      setSelectedFile(null)
    }, 2000)
  }

  const handleWebcamCapture = (blob: Blob) => {
    const file = new File([blob], 'webcam-recording.webm', { type: 'video/webm' })
    setSelectedFile(file)
    setActiveTab('upload')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-neutral-50 to-neutral-100 dark:from-neutral-950 dark:to-neutral-900">
      {/* Header */}
      <header className="border-b border-neutral-200 dark:border-neutral-800 bg-white/80 dark:bg-neutral-950/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-neutral-900 dark:bg-neutral-50 rounded-xl">
                <Shield className="w-6 h-6 text-white dark:text-neutral-900" />
              </div>
              <h1 className="text-2xl font-bold">Verity</h1>
            </div>
            <nav className="flex gap-6">
              <a href="#" className="text-sm font-medium hover:text-neutral-600 dark:hover:text-neutral-400 transition-colors">
                Dashboard
              </a>
              <a href="#" className="text-sm font-medium hover:text-neutral-600 dark:hover:text-neutral-400 transition-colors">
                History
              </a>
              <a href="#" className="text-sm font-medium hover:text-neutral-600 dark:hover:text-neutral-400 transition-colors">
                API
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-12">
        {/* Hero Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold mb-4 bg-gradient-to-r from-neutral-900 to-neutral-600 dark:from-neutral-50 dark:to-neutral-400 bg-clip-text text-transparent">
            Detect Deepfakes in Seconds
          </h2>
          <p className="text-xl text-neutral-600 dark:text-neutral-400 max-w-2xl mx-auto">
            Advanced AI-powered detection for images and videos. Real-time analysis with 90%+ accuracy.
          </p>
        </motion.div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-green-100 dark:bg-green-950/50 rounded-xl">
                  <Zap className="w-6 h-6 text-green-600 dark:text-green-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold">90%+</p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">Accuracy Rate</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-blue-100 dark:bg-blue-950/50 rounded-xl">
                  <Clock className="w-6 h-6 text-blue-600 dark:text-blue-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold">&lt;2s</p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">Processing Time</p>
                </div>
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardContent className="p-6">
              <div className="flex items-start gap-4">
                <div className="p-3 bg-purple-100 dark:bg-purple-950/50 rounded-xl">
                  <FileCheck className="w-6 h-6 text-purple-600 dark:text-purple-400" />
                </div>
                <div>
                  <p className="text-2xl font-bold">{detectionResults.length}</p>
                  <p className="text-sm text-neutral-600 dark:text-neutral-400">Files Analyzed</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Tab Navigation */}
        <div className="flex gap-3 mb-6">
          <Button
            variant={activeTab === 'upload' ? 'default' : 'outline'}
            onClick={() => setActiveTab('upload')}
          >
            Upload File
          </Button>
          <Button
            variant={activeTab === 'webcam' ? 'default' : 'outline'}
            onClick={() => setActiveTab('webcam')}
          >
            Real-time Camera
          </Button>
        </div>

        {/* Upload Section */}
        {activeTab === 'upload' && (
          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Upload & Analyze</CardTitle>
                <CardDescription>
                  Upload a video or image to check for deepfake manipulation
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <FileUpload onFileSelect={handleFileSelect} />
                
                {selectedFile && (
                  <div className="flex items-center justify-between p-4 bg-neutral-50 dark:bg-neutral-900 rounded-xl">
                    <div>
                      <p className="font-medium">{selectedFile.name}</p>
                      <p className="text-sm text-neutral-500">
                        {(selectedFile.size / (1024 * 1024)).toFixed(2)} MB
                      </p>
                    </div>
                    <Button 
                      onClick={handleAnalyze}
                      disabled={isProcessing}
                    >
                      {isProcessing ? 'Analyzing...' : 'Analyze'}
                    </Button>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>
        )}

        {/* Webcam Section */}
        {activeTab === 'webcam' && (
          <WebcamCapture onCapture={handleWebcamCapture} />
        )}

        {/* Results Section */}
        {detectionResults.length > 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-12 space-y-6"
          >
            <h3 className="text-2xl font-bold">Detection Results</h3>
            <div className="space-y-4">
              {detectionResults.map((result) => (
                <DetectionResult
                  key={result.id}
                  verdict={result.verdict}
                  confidence={result.confidence}
                  fileName={result.fileName}
                  processingTime={result.processingTime}
                />
              ))}
            </div>
          </motion.div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-200 dark:border-neutral-800 mt-20">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="text-center text-sm text-neutral-600 dark:text-neutral-400">
            <p>Verity © 2026 - Advanced Deepfake Detection Platform</p>
            <p className="mt-2">Built with Next.js 15, React 19, and PyTorch</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
