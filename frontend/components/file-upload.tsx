'use client'

import { useState, useCallback } from 'react'
import { Upload, FileVideo, Image as ImageIcon } from 'lucide-react'
import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'

interface FileUploadProps {
  onFileSelect: (file: File) => void
  accept?: string
  maxSize?: number
}

export function FileUpload({ 
  onFileSelect, 
  accept = 'video/*,image/*',
  maxSize = 100 * 1024 * 1024 // 100MB
}: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false)
  const [error, setError] = useState<string>('')

  const validateFile = (file: File) => {
    if (file.size > maxSize) {
      setError(`File size must be less than ${maxSize / (1024 * 1024)}MB`)
      return false
    }
    setError('')
    return true
  }

  const handleDrop = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault()
    setIsDragging(false)
    
    const file = e.dataTransfer.files[0]
    if (file && validateFile(file)) {
      onFileSelect(file)
    }
  }, [onFileSelect])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file && validateFile(file)) {
      onFileSelect(file)
    }
  }

  return (
    <div className="w-full">
      <div
        onDragOver={(e) => {
          e.preventDefault()
          setIsDragging(true)
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        className={cn(
          "relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-2xl transition-all cursor-pointer hover:border-neutral-400",
          isDragging 
            ? "border-neutral-900 bg-neutral-50 dark:border-neutral-50 dark:bg-neutral-900" 
            : "border-neutral-200 dark:border-neutral-800",
          error && "border-red-300 dark:border-red-900"
        )}
      >
        <input
          type="file"
          accept={accept}
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        />
        
        <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
          <div className="flex gap-3">
            <div className="p-3 rounded-full bg-neutral-100 dark:bg-neutral-800">
              <FileVideo className="w-6 h-6 text-neutral-600 dark:text-neutral-400" />
            </div>
            <div className="p-3 rounded-full bg-neutral-100 dark:bg-neutral-800">
              <ImageIcon className="w-6 h-6 text-neutral-600 dark:text-neutral-400" />
            </div>
          </div>
          
          <div className="space-y-2">
            <p className="text-base font-medium text-neutral-700 dark:text-neutral-300">
              Drop your file here, or <span className="text-neutral-900 dark:text-neutral-50">browse</span>
            </p>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Supports MP4, MOV, AVI, JPG, PNG up to 100MB
            </p>
          </div>
        </div>
      </div>
      
      {error && (
        <p className="mt-2 text-sm text-red-600 dark:text-red-400">{error}</p>
      )}
    </div>
  )
}
