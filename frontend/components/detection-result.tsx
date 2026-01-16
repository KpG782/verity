'use client'

import { motion } from 'framer-motion'
import { Shield, AlertTriangle, HelpCircle } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'

interface DetectionResultProps {
  verdict: 'real' | 'fake' | 'uncertain'
  confidence: number
  fileName: string
  processingTime: number
}

export function DetectionResult({ 
  verdict, 
  confidence, 
  fileName, 
  processingTime 
}: DetectionResultProps) {
  const getVerdictConfig = () => {
    switch (verdict) {
      case 'real':
        return {
          icon: Shield,
          color: 'text-green-600 dark:text-green-400',
          bgColor: 'bg-green-50 dark:bg-green-950/50',
          borderColor: 'border-green-200 dark:border-green-900',
          badge: 'success',
          title: 'Authentic Content',
          description: 'This content appears to be genuine and unmanipulated.'
        }
      case 'fake':
        return {
          icon: AlertTriangle,
          color: 'text-red-600 dark:text-red-400',
          bgColor: 'bg-red-50 dark:bg-red-950/50',
          borderColor: 'border-red-200 dark:border-red-900',
          badge: 'error',
          title: 'Deepfake Detected',
          description: 'This content shows signs of AI manipulation or generation.'
        }
      default:
        return {
          icon: HelpCircle,
          color: 'text-yellow-600 dark:text-yellow-400',
          bgColor: 'bg-yellow-50 dark:bg-yellow-950/50',
          borderColor: 'border-yellow-200 dark:border-yellow-900',
          badge: 'warning',
          title: 'Uncertain Result',
          description: 'Unable to determine authenticity with high confidence.'
        }
    }
  }

  const config = getVerdictConfig()
  const Icon = config.icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className={`${config.bgColor} border-2 ${config.borderColor}`}>
        <CardContent className="p-8">
          <div className="flex items-start gap-6">
            <div className={`p-4 rounded-2xl ${config.bgColor}`}>
              <Icon className={`w-8 h-8 ${config.color}`} />
            </div>
            
            <div className="flex-1 space-y-4">
              <div className="space-y-2">
                <div className="flex items-center gap-3">
                  <h3 className="text-2xl font-semibold">{config.title}</h3>
                  <Badge variant={config.badge as any}>
                    {verdict.toUpperCase()}
                  </Badge>
                </div>
                <p className="text-neutral-600 dark:text-neutral-400">
                  {config.description}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-neutral-200 dark:border-neutral-800">
                <div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">Confidence</p>
                  <p className="text-xl font-semibold mt-1">{confidence.toFixed(1)}%</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">File Name</p>
                  <p className="text-sm font-medium mt-1 truncate">{fileName}</p>
                </div>
                <div>
                  <p className="text-sm text-neutral-500 dark:text-neutral-400">Processing Time</p>
                  <p className="text-xl font-semibold mt-1">{processingTime}ms</p>
                </div>
              </div>

              {/* Confidence Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs text-neutral-500">
                  <span>Low</span>
                  <span>High</span>
                </div>
                <div className="h-2 bg-neutral-200 dark:bg-neutral-800 rounded-full overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${confidence}%` }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className={`h-full rounded-full ${
                      verdict === 'real' 
                        ? 'bg-green-500' 
                        : verdict === 'fake' 
                        ? 'bg-red-500' 
                        : 'bg-yellow-500'
                    }`}
                  />
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  )
}
