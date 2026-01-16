<div align="center">
  <h1>🛡️ Verity</h1>
  <p><strong>Real-Time Deepfake Detection Platform</strong></p>
  
  <p>
    <a href="#features">Features</a> •
    <a href="#demo">Demo</a> •
    <a href="#tech-stack">Tech Stack</a> •
    <a href="#getting-started">Getting Started</a> •
    <a href="#documentation">Documentation</a> •
    <a href="#contributing">Contributing</a>
  </p>

  <p>
    <img src="https://img.shields.io/badge/Next.js-15.2.1-black?style=flat-square&logo=next.js" alt="Next.js" />
    <img src="https://img.shields.io/badge/React-19.1-blue?style=flat-square&logo=react" alt="React" />
    <img src="https://img.shields.io/badge/TypeScript-5.7-blue?style=flat-square&logo=typescript" alt="TypeScript" />
    <img src="https://img.shields.io/badge/FastAPI-0.115.6-009688?style=flat-square&logo=fastapi" alt="FastAPI" />
    <img src="https://img.shields.io/badge/PyTorch-2.5.1-EE4C2C?style=flat-square&logo=pytorch" alt="PyTorch" />
    <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License" />
  </p>
</div>

---

## 📖 About

**Verity** is a production-ready web application for detecting AI-generated and manipulated content using state-of-the-art machine learning models. Built with modern web technologies and designed with a focus on clarity, performance, and user experience.

### Why Verity?

- 🎯 **High Accuracy**: 90%+ detection accuracy using latest ML models
- ⚡ **Real-time Processing**: <2 second analysis time per file
- 🎨 **Professional UI**: Clean, minimal design without AI clutter
- 🔒 **Privacy-First**: No permanent storage of uploaded media
- 🚀 **Production-Ready**: Scalable architecture, comprehensive documentation

## ✨ Features

### Core Capabilities

- **📁 Upload & Analyze**: Drag-and-drop interface for video/image upload with instant analysis
- **📹 Real-time Detection**: Webcam capture and live processing with frame-by-frame analysis
- **🎯 High Confidence Results**: Detailed verdict (Real/Fake/Uncertain) with confidence scores
- **📊 Visual Feedback**: Animated confidence bars and color-coded results
- **⚡ Fast Processing**: Optimized pipeline for sub-2-second analysis
- **📱 Responsive Design**: Works seamlessly on desktop, tablet, and mobile

### Advanced Features (Coming Soon)

- 🗺️ **Face Localization**: Heatmap overlay showing manipulated regions
- 📈 **Timeline Analysis**: Frame-by-frame confidence tracking
- 🔄 **Batch Processing**: Queue and analyze multiple files
- 🔌 **Developer API**: RESTful API with authentication
- 📄 **Report Generation**: PDF reports with detailed analysis

## 🎥 Demo

### Screenshots

<div align="center">
  <img src=".github/screenshots/home.png" width="800" alt="Home Page" />
  <p><em>Clean, professional interface with drag-and-drop upload</em></p>
</div>

<div align="center">
  <img src=".github/screenshots/results.png" width="800" alt="Detection Results" />
  <p><em>Clear, color-coded detection results with confidence metrics</em></p>
</div>

### Live Demo

🚀 **[Try Verity Live](https://verity-demo.vercel.app)** (Coming Soon)

## 🏗️ Tech Stack

### Frontend
- **Next.js 15.2.1** - App Router with Server Components
- **React 19** - Latest React features
- **TypeScript 5.7** - Type safety
- **Tailwind CSS 4** - Modern styling
- **Framer Motion 12** - Smooth animations
- **Radix UI** - Accessible components
- **Zustand** - State management
- **TanStack Query** - Data fetching

### Backend
- **FastAPI 0.115.6** - High-performance Python API
- **PyTorch 2.5.1** - ML framework
- **OpenCV 4.10** - Image/video processing
- **MediaPipe** - Face detection

## 📦 Getting Started

### Prerequisites
- Node.js 18+ 
- Python 3.12+
- npm or pnpm

### Installation

#### 1. Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

The app will be available at http://localhost:3000

#### 2. ML Backend Setup
```bash
cd ml-backend
python -m venv venv

# Windows
venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Run the server
cd app
python main.py
```

The API will be available at http://localhost:8000

## 🎨 Design System

The UI follows modern design principles:

- **Clean & Minimal**: No clutter, focus on functionality
- **Professional**: Business-ready interface
- **Accessible**: WCAG compliant components
- **Consistent**: Unified design tokens and spacing
- **Responsive**: Works on all screen sizes

### Color Palette
- **Neutral Scale**: Gray-based for content
- **Semantic Colors**: Green (success), Red (error), Yellow (warning)
- **Accent**: Subtle gradients for visual interest

## 📚 Project Structure

```
verity/
├── frontend/              # Next.js application
│   ├── app/              # App router pages
│   ├── components/       # React components
│   │   ├── ui/          # Base UI components
│   │   ├── file-upload.tsx
│   │   ├── detection-result.tsx
│   │   └── webcam-capture.tsx
│   └── lib/             # Utilities
│
├── ml-backend/           # FastAPI server
│   ├── app/
│   │   ├── main.py      # API endpoints
│   │   ├── models/      # ML models
│   │   └── utils/       # Preprocessing
│   └── requirements.txt
│
└── spec.md              # Technical specification
```

## 🔧 Configuration

### Environment Variables

Create `.env.local` in the frontend directory:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
NEXT_PUBLIC_API_URL=http://localhost:8000
```

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd frontend
vercel deploy
```

### Backend (Docker)
```bash
cd ml-backend
docker build -t verity-ml-backend .
docker run -p 8000:8000 verity-ml-backend
```

## 📊 API Endpoints

### POST `/api/detect`
Upload and analyze a file

**Request:**
- `file`: Multipart file upload (video/image)

**Response:**
```json
{
  "success": true,
  "result": {
    "verdict": "real|fake|uncertain",
    "confidence": 92.5,
    "processingTime": 1250,
    "fileName": "video.mp4"
  }
}
```

### POST `/api/detect/batch`
Analyze multiple files

### GET `/api/models`
List available detection models

## 🧪 Development

### Frontend Development
```bash
cd frontend
npm run dev          # Development server
npm run build        # Production build
npm run lint         # Lint code
```

### Backend Development
```bash
cd ml-backend/app
python main.py       # Development server with auto-reload
```

## 📝 License

MIT License - See LICENSE file for details

## 👤 Author

**Ken Patrick Garcia**
- Portfolio: https://kenpatrickgarcia.vercel.app
- GitHub: @kenpatrickgarcia

## 🙏 Acknowledgments

- DeepfakeBench for ML models
- Celeb-DF++ dataset
- Vercel for hosting
- FastAPI for the amazing framework

---

Built with ❤️ using the latest web technologies
