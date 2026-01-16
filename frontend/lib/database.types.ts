export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string
          email: string
          full_name: string | null
          avatar_url: string | null
          tier: 'free' | 'pro' | 'enterprise'
          created_at: string
          updated_at: string
        }
        Insert: {
          id: string
          email: string
          full_name?: string | null
          avatar_url?: string | null
          tier?: 'free' | 'pro' | 'enterprise'
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          email?: string
          full_name?: string | null
          avatar_url?: string | null
          tier?: 'free' | 'pro' | 'enterprise'
          created_at?: string
          updated_at?: string
        }
      }
      detections: {
        Row: {
          id: string
          user_id: string
          file_name: string
          file_size: number
          file_type: string
          verdict: 'real' | 'fake' | 'uncertain'
          confidence: number
          processing_time: number
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          file_name: string
          file_size?: number
          file_type?: string
          verdict: 'real' | 'fake' | 'uncertain'
          confidence: number
          processing_time: number
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          file_name?: string
          file_size?: number
          file_type?: string
          verdict?: 'real' | 'fake' | 'uncertain'
          confidence?: number
          processing_time?: number
          created_at?: string
        }
      }
      usage_stats: {
        Row: {
          id: string
          user_id: string
          detections_count: number
          period_start: string
          period_end: string
          created_at: string
        }
        Insert: {
          id?: string
          user_id: string
          detections_count?: number
          period_start: string
          period_end: string
          created_at?: string
        }
        Update: {
          id?: string
          user_id?: string
          detections_count?: number
          period_start?: string
          period_end?: string
          created_at?: string
        }
      }
    }
  }
}
