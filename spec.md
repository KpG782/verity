# Verity - Real-Time Deepfake Detection Platform
**Production-Ready Technical Specification**  
Senior Software Engineer Architecture | January 2026 (Updated)

---

## 🎯 Project Overview

**Verity** is a web-based deepfake detection platform that analyzes videos and images in real-time to identify AI-generated or manipulated content. Built with modern web technologies and state-of-the-art ML models.

**Target Accuracy:** 90%+  
**Processing:** Real-time + Batch  
**Deployment:** Web-first (PWA later)

---

## 🏗️ System Architecture

### Three-Tier Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                     FRONTEND LAYER                          │
│  Next.js 15 + React 19 + TypeScript + TailwindCSS 4       │
│  WebRTC for real-time video processing                     │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                      API LAYER                              │
│  Next.js API Routes + Server Actions + Edge Functions      │
│  Rate Limiting + Authentication + WebSocket                │
└─────────────────────────────────────────────────────────────┘
                            ↓
┌─────────────────────────────────────────────────────────────┐
│                    ML BACKEND LAYER                         │
│  Python FastAPI + PyTorch 2.2 + GPU Acceleration          │
│  Model Serving + Batch Processing + OpenCV                 │
└─────────────────────────────────────────────────────────────┘
```

---

## 💻 Complete Tech Stack

### Frontend
```json
{
  "framework": "Next.js 15.2.1 (App Router + Server Components)",
  "ui-library": "React 19.1",
  "language": "TypeScript 5.7",
  "styling": "TailwindCSS 4.1 + CSS Variables",
  "video": "WebRTC API + MediaRecorder + WebCodecs",
  "state": "Zustand 5.0 + TanStack Query v5",
  "charts": "Recharts 2.13",
  "ui-components": "Radix UI + shadcn/ui v2",
  "forms": "React Hook Form v7 + Zod v3",
  "animation": "Framer Motion 12",
  "design-system": "Custom Design Tokens + Radix Themes"
}
```

### Backend & ML
```json
{
  "ml-server": "FastAPI 0.115.6",
  "ml-framework": "PyTorch 2.5.1",
  "database": "Supabase (PostgreSQL 16)",
  "storage": "Supabase Storage",
  "auth": "Supabase Auth + NextAuth.js v5",
  "cv-library": "OpenCV 4.10.0",
  "face-detection": "MediaPipe Face Detector + MTCNN",
  "model-serving": "TorchServe 0.11 / ONNX Runtime 1.19",
  "async": "Python 3.12 async/await patterns"
}
```

### DevOps & Deployment
```json
{
  "frontend-host": "Vercel",
  "ml-backend": "AWS Lambda + API Gateway / Google Cloud Run",
  "cdn": "CloudFlare",
  "monitoring": "Sentry + Vercel Analytics",
  "ci-cd": "GitHub Actions",
  "container": "Docker"
}
```

---

## 📊 Training Datasets (2025 SOTA)

### ⭐ Recommended Primary Dataset
**Celeb-DF++ (2025 Edition)**
- **Size:** 53,196 videos
- **Why:** Latest generation techniques, best real-world generalization
- **Quality:** Highest quality deepfakes available
- **Download:** https://github.com/yuezunli/celeb-deepfakeforensics
- **Use Case:** Primary training set (70% train, 15% val, 15% test)

---

### 🎯 All Available Datasets

#### 1. **Celeb-DF++ (2025)** ⭐ START HERE
- **Videos:** 53,196
- **Techniques:** Multiple latest generation methods
- **Quality:** Highest fidelity deepfakes
- **Best for:** Generalization to real-world scenarios
- **Download:** GitHub - Celeb-DF Repository
- **Training Split:** 70/15/15

#### 2. **IJCAI DDL Dataset (2025)** 🔥 NEWEST
- **Images:** 1.2M
- **Videos:** 200K
- **Special:** Pixel-level mask annotations for localization
- **Includes:** Audio-video multimodal data
- **Best for:** Face region localization (heatmaps)
- **Download:** IJCAI 2025 Deepfake Detection Workshop
- **Use Case:** Fine-tuning for localization features

#### 3. **DF40 Dataset (2025)** 🎨 COMPREHENSIVE
- **Techniques:** 40 different deepfake methods
- **Coverage:** Most comprehensive method diversity
- **Integration:** Works with DeepfakeBench
- **Best for:** Testing model robustness across techniques
- **Download:** DeepfakeBench GitHub
- **Use Case:** Validation and robustness testing

#### 4. **FaceForensics++ (Updated)** 📚 BASELINE
- **Videos:** 1,000 sequences
- **Manipulations:** 4 types (Deepfakes, Face2Face, FaceSwap, NeuralTextures)
- **Status:** Industry standard benchmark
- **Best for:** Baseline comparisons
- **Download:** https://github.com/ondyari/FaceForensics
- **Use Case:** Benchmarking and baseline evaluation

#### 5. **DFDC (Deepfake Detection Challenge)** 🏆 OPTIONAL
- **Videos:** 100,000+
- **Source:** Facebook/Meta competition dataset
- **Quality:** Variable (includes low-quality samples)
- **Best for:** Large-scale training if needed
- **Download:** Kaggle DFDC
- **Use Case:** Secondary dataset for data augmentation

---

### 📋 Dataset Training Strategy

```
Phase 1: Foundation (Week 1-2)
├── Train on Celeb-DF++ (53K videos)
├── Split: 70% train, 15% val, 15% test
└── Target: 85%+ accuracy on test set

Phase 2: Diversification (Week 3)
├── Fine-tune on DF40 (40 techniques)
├── Improve robustness across methods
└── Target: Maintain accuracy across all 40 methods

Phase 3: Validation (Week 4)
├── Test on IJCAI DDL (200K videos)
├── Real-world generalization check
└── Target: 90%+ accuracy on unseen data

Phase 4: Production (Ongoing)
└── Continuous evaluation on FaceForensics++ benchmark
```

---

## 🤖 Detection Models (2025 SOTA)

### ⭐ Recommended Model Architecture
**Effort (ICML 2025 Spotlight)** - Best balance of accuracy and efficiency

---

### Model Options (Priority Order)

#### 1. **Effort (ICML 2025)** ⭐ PRIMARY
- **Status:** Latest breakthrough (ICML Spotlight)
- **Accuracy:** SOTA generalization
- **Speed:** Efficient inference
- **Coverage:** Face deepfakes + synthetic images
- **Source:** DeepfakeBench GitHub
- **Why:** Best performance/efficiency trade-off
- **Use Case:** Main production model

#### 2. **D³ Framework (CVPR 2025)** 🎯 ENSEMBLE
- **Accuracy Boost:** +5.3% over baseline
- **Approach:** Multiple generator discrepancy learning
- **Strength:** Out-of-distribution robustness
- **Source:** CVPR 2025 proceedings
- **Why:** Best for multi-technique detection
- **Use Case:** High-accuracy mode (ensemble)

#### 3. **LSDA (CVPR 2024)** 🔧 PROVEN
- **Architecture:** Transformer-based
- **Approach:** Latent space data augmentation
- **Strength:** Strong generalization
- **Status:** Production-ready
- **Source:** DeepfakeBench
- **Why:** Reliable fallback option
- **Use Case:** Alternative primary model

#### 4. **XceptionNet (Baseline)** ⚡ FAST
- **Speed:** Real-time capable
- **Compute:** Low resource usage
- **Status:** Industry standard
- **Source:** PyTorch Hub
- **Why:** Fast inference for real-time mode
- **Use Case:** Real-time webcam detection

---

### Model Implementation Strategy

```
Implementation Priority:

1️⃣ Start: Effort Model
   └── Train on Celeb-DF++
   └── Target: 90%+ accuracy
   └── Inference: <200ms per frame

2️⃣ Add: XceptionNet
   └── For real-time webcam mode
   └── Target: <50ms per frame
   └── Acceptable: 85%+ accuracy

3️⃣ Ensemble: Effort + D³
   └── For maximum accuracy mode
   └── Target: 93%+ accuracy
   └── Use case: Critical verification
```

---

## 🎨 Core Features

### MVP Features (Week 1-4) ✅

**Upload & Detection**
- Drag-and-drop video/image upload
- Support: MP4, MOV, AVI, JPG, PNG
- Max size: 100MB per file
- Batch upload: Up to 10 files

**Real-time Analysis**
- Webcam capture and analysis
- Frame-by-frame processing
- Live confidence scores
- Recording capability

**Results Dashboard**
- Confidence score (0-100%)
- Verdict: Real / Fake / Uncertain
- Processing time stats
- Detection history

**User System**
- Email/password authentication
- Google OAuth integration
- Usage tracking
- Detection limits (free tier)

---

### Advanced Features (Week 5-8) 🔥

**Face Localization**
- Heatmap overlay on manipulated regions
- Bounding boxes for detected faces
- Per-face confidence scores
- Export annotated images

**Timeline Analysis**
- Frame-by-frame timeline
- Confidence graph over time
- Identify manipulation segments
- Export timeline data

**Batch Processing**
- Queue multiple videos
- Background processing
- Email notifications
- CSV export of results

**Developer API**
- REST API endpoints
- API key management
- Rate limiting
- Webhook support

**Report Generation**
- PDF reports with metadata
- Detailed analysis breakdown
- Shareable verification links
- Forensic-grade documentation

---

### Future/Enterprise Features 🚀

**Browser Extension**
- Right-click analyze on any image/video
- Social media integration
- Real-time page scanning
- Chrome + Firefox support

**Model Explainability**
- XAI (Explainable AI) visualizations
- Grad-CAM heatmaps
- Feature importance scores
- Trust score breakdown

**Custom Training**
- Upload custom datasets
- Fine-tune models
- Private model hosting
- Transfer learning interface

**White-label Solution**
- Custom branding
- Self-hosted option
- Enterprise SLA
- Dedicated support

---

## 🚀 Deployment Architecture

### Production Setup

```
Frontend: Vercel
├── Edge Network CDN
├── Automatic HTTPS
├── Preview deployments
└── Analytics built-in

ML Backend: AWS Lambda + API Gateway
├── GPU instances (g4dn.xlarge)
├── Auto-scaling
├── Cold start optimization
└── CloudWatch monitoring

Alternative: Google Cloud Run
├── Serverless containers
├── GPU support
├── Auto-scaling
└── Regional deployment

Database: Supabase
├── PostgreSQL 15
├── Row-level security
├── Real-time subscriptions
└── Built-in auth

Storage: Supabase Storage / S3
├── Video/image uploads
├── Processed results
├── CDN distribution
└── Automatic backups
```

---

## 📁 Project Structure

```
verity/
├── frontend/                    # Next.js app
│   ├── app/
│   │   ├── (auth)/
│   │   │   ├── login/
│   │   │   └── register/
│   │   ├── (dashboard)/
│   │   │   ├── detect/
│   │   │   ├── history/
│   │   │   └── settings/
│   │   ├── api/                # API routes
│   │   │   ├── detect/
│   │   │   └── upload/
│   │   └── layout.tsx
│   ├── components/
│   │   ├── ui/                 # shadcn components
│   │   ├── detection/
│   │   └── dashboard/
│   ├── lib/
│   │   ├── supabase.ts
│   │   └── utils.ts
│   └── package.json
│
├── ml-backend/                  # Python FastAPI
│   ├── app/
│   │   ├── main.py
│   │   ├── models/
│   │   │   ├── effort.py
│   │   │   ├── xception.py
│   │   │   └── ensemble.py
│   │   ├── routers/
│   │   │   └── detect.py
│   │   ├── services/
│   │   │   ├── inference.py
│   │   │   └── preprocessing.py
│   │   └── utils/
│   ├── weights/                # Model weights
│   ├── requirements.txt
│   └── Dockerfile
│
├── training/                    # Model training scripts
│   ├── datasets/
│   │   ├── download_celeb_df.py
│   │   ├── download_df40.py
│   │   └── preprocess.py
│   ├── train_effort.py
│   ├── train_xception.py
│   └── evaluate.py
│
├── scripts/
│   └── deploy.sh
│
└── README.md
```

---

## 🛠️ Development Roadmap

### Week 1-2: Foundation
- [x] Setup Next.js 15 project
- [x] Configure Supabase
- [x] Design database schema
- [ ] Build authentication flow
- [ ] Create upload interface
- [ ] Setup FastAPI backend
- [ ] Download Celeb-DF++ dataset

### Week 3-4: Core Detection
- [ ] Train Effort model
- [ ] Implement inference pipeline
- [ ] Build detection API
- [ ] Create results dashboard
- [ ] Add webcam capture
- [ ] Real-time processing

### Week 5-6: Advanced Features
- [ ] Face localization heatmaps
- [ ] Timeline analysis
- [ ] Batch processing
- [ ] Export functionality
- [ ] Performance optimization

### Week 7-8: Polish & Deploy
- [ ] UI/UX refinement
- [ ] Error handling
- [ ] Documentation
- [ ] Deploy to production
- [ ] Beta testing
- [ ] Launch 🚀

---

## 📦 Quick Start Commands (2026 Updated)

```bash
# Frontend setup with latest Next.js 15
npx create-next-app@latest frontend --typescript --tailwind --app --turbopack
cd frontend
pnpm install @supabase/ssr @supabase/supabase-js
pnpm install zustand @tanstack/react-query@latest
pnpm install @radix-ui/themes @radix-ui/react-icons
pnpm install framer-motion recharts
pnpm install react-hook-form zod @hookform/resolvers
pnpm install class-variance-authority clsx tailwind-merge

# ML Backend setup with Python 3.12
mkdir ml-backend && cd ml-backend
python -m venv venv
venv\Scripts\activate
pip install fastapi[standard]==0.115.6 uvicorn[standard]
pip install torch torchvision --index-url https://download.pytorch.org/whl/cu121
pip install opencv-python-headless mediapipe
pip install python-multipart pillow numpy

# Initialize project structure
pnpm create turbo@latest
```

---

## 🎯 Success Metrics

### Technical KPIs
- **Accuracy:** ≥90% on test set
- **Inference Speed:** <200ms per frame (GPU)
- **Uptime:** 99.9%
- **API Response Time:** <500ms

### User Metrics
- **Free tier:** 10 detections/day
- **Pro tier:** Unlimited
- **Target users:** 1,000 in first month
- **Conversion rate:** 5% free → paid

---

## 🔐 Security & Ethics

### Data Privacy
- No permanent storage of uploaded media (auto-delete after 24h)
- End-to-end encryption for uploads
- GDPR compliant
- Clear privacy policy

### Ethical Use
- Watermark all detection results
- Terms of Service prohibiting malicious use
- Educational resources on deepfakes
- Responsible disclosure policy

---

## 📚 Resources

### Dataset Downloads
- Celeb-DF++: https://github.com/yuezunli/celeb-deepfakeforensics
- DF40: https://github.com/SCLBD/DeepfakeBench
- FaceForensics++: https://github.com/ondyari/FaceForensics
- IJCAI DDL: https://sites.google.com/view/ijcai-2025-ddl

### Model Sources
- DeepfakeBench: https://github.com/SCLBD/DeepfakeBench
- Effort Model: Available in DeepfakeBench
- Pre-trained weights: DeepfakeBench model zoo

### Documentation
- Next.js 15: https://nextjs.org/docs
- Supabase: https://supabase.com/docs
- FastAPI: https://fastapi.tiangolo.com
- PyTorch: https://pytorch.org/docs

---

## 💡 Next Steps

1. **Setup Development Environment**
   - Install Node.js 18+, Python 3.10+
   - Setup Supabase account
   - Get GPU access (local or cloud)

2. **Download Primary Dataset**
   - Start with Celeb-DF++ (53K videos)
   - Setup data pipeline
   - Verify dataset integrity

3. **Build MVP**
   - Frontend upload interface
   - Basic detection API
   - Simple results display

4. **Train First Model**
   - Start with XceptionNet (faster training)
   - Validate on test set
   - Deploy to production

5. **Iterate and Improve**
   - Add Effort model
   - Implement advanced features
   - Gather user feedback

---

**Built by Ken Patrick Garcia**  
AI Full-Stack Engineer | Computer Science Student  
Portfolio: https://kenpatrickgarcia.vercel.app

---

*Last Updated: January 2025*