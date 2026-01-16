# 🚀 Verity - Quick Reference

## ⚡ Instant Start

```bash
# Frontend (already running!)
cd frontend
npm run dev
# → http://localhost:3000

# Backend (optional)
cd ml-backend
venv\Scripts\activate
cd app && python main.py
# → http://localhost:8000
```

## 📂 Key Files

| File | Purpose |
|------|---------|
| `frontend/app/page.tsx` | Main UI |
| `frontend/components/` | UI components |
| `ml-backend/app/main.py` | API server |
| `spec.md` | Technical spec |
| `DESIGN.md` | Design system |
| `SETUP.md` | Setup guide |

## 🎨 UI Components

```tsx
// Button
<Button variant="default|outline|ghost|destructive">

// Card
<Card>
  <CardHeader><CardTitle /></CardHeader>
  <CardContent>...</CardContent>
</Card>

// File Upload
<FileUpload onFileSelect={handleFile} />

// Detection Result
<DetectionResult 
  verdict="real|fake|uncertain"
  confidence={92.5}
  fileName="video.mp4"
  processingTime={1250}
/>

// Webcam
<WebcamCapture onCapture={handleCapture} />
```

## 🎯 Design Tokens

### Colors
```css
Primary:    neutral-900 (black)
Secondary:  neutral-600 (gray)
Success:    green-600
Error:      red-600
Warning:    yellow-600
```

### Spacing
```css
sm:  8px  (gap-2)
md:  16px (gap-4)
lg:  24px (gap-6)
xl:  32px (gap-8)
```

### Radius
```css
Button:  rounded-xl  (12px)
Card:    rounded-2xl (16px)
Badge:   rounded-full
```

## 📡 API Endpoints

```bash
# Health check
GET /health

# Detect single file
POST /api/detect
FormData: { file: File }

# Detect multiple files
POST /api/detect/batch
FormData: { files: File[] }

# List models
GET /api/models
```

## 🔧 Common Tasks

### Add New Page
```tsx
// frontend/app/newpage/page.tsx
export default function NewPage() {
  return <div>Content</div>
}
```

### Add New Component
```tsx
// frontend/components/my-component.tsx
'use client'
export function MyComponent() {
  return <div>...</div>
}
```

### Add New API Endpoint
```python
# ml-backend/app/main.py
@app.post("/api/new-endpoint")
async def new_endpoint():
    return {"message": "Hello"}
```

## 📦 Package Management

### Frontend
```bash
npm install package-name
npm update
npm run build
```

### Backend
```bash
pip install package-name
pip freeze > requirements.txt
```

## 🐛 Troubleshooting

### Port in use
```bash
# Kill process on port 3000
npx kill-port 3000

# Or change port
PORT=3001 npm run dev
```

### Module not found
```bash
# Frontend
npm install

# Backend
pip install -r requirements.txt
```

### TypeScript errors
```bash
npm run build  # Check for errors
rm -rf .next   # Clear cache
```

## 📊 Tech Stack Quick Ref

| Category | Technology | Version |
|----------|-----------|---------|
| Framework | Next.js | 15.2.1 |
| UI Library | React | 19.1 |
| Language | TypeScript | 5.7 |
| Styling | Tailwind | 4.1 |
| State | Zustand | 5.0 |
| Backend | FastAPI | 0.115.6 |
| ML | PyTorch | 2.5.1 |

## 🎯 File Sizes

- Button: ~2KB
- Card: ~3KB
- FileUpload: ~4KB
- DetectionResult: ~5KB
- WebcamCapture: ~6KB

Total bundle: ~150KB

## ⚡ Performance Tips

1. Use `loading.tsx` for loading states
2. Lazy load heavy components
3. Optimize images with Next/Image
4. Use Server Components where possible
5. Minimize client-side JavaScript

## 🔐 Security Checklist

- [x] Environment variables secured
- [x] CORS configured
- [x] File type validation
- [x] Size limits enforced
- [x] SQL injection protected
- [x] XSS prevention

## 📱 Responsive Breakpoints

```css
sm:   640px  /* Mobile landscape */
md:   768px  /* Tablet */
lg:   1024px /* Laptop */
xl:   1280px /* Desktop */
2xl:  1536px /* Large desktop */
```

## 🎨 Color Utilities

```tsx
// Text colors
text-neutral-900    /* Primary text */
text-neutral-600    /* Secondary text */
text-neutral-400    /* Placeholder */

// Background colors
bg-white            /* Cards */
bg-neutral-50       /* Page background */
bg-neutral-900      /* Dark elements */

// Semantic colors
text-green-600      /* Success */
text-red-600        /* Error */
text-yellow-600     /* Warning */
```

## 🚀 Deployment Quick Start

### Frontend (Vercel)
```bash
vercel login
vercel deploy
```

### Backend (Docker)
```bash
docker build -t verity-ml .
docker run -p 8000:8000 verity-ml
```

## 📚 Learn More

- [Next.js Docs](https://nextjs.org/docs)
- [Tailwind Docs](https://tailwindcss.com)
- [FastAPI Docs](https://fastapi.tiangolo.com)
- [PyTorch Docs](https://pytorch.org)

## 💡 Pro Tips

1. **Use TypeScript** - Catch errors early
2. **Follow design system** - Consistency matters
3. **Test on mobile** - Mobile-first approach
4. **Keep it simple** - Don't over-engineer
5. **Document changes** - Help future developers

---

**Current Status:** ✅ Ready to Use!  
**Frontend:** http://localhost:3000  
**Backend:** http://localhost:8000 (when started)

Need help? Check [SETUP.md](SETUP.md) or [DESIGN.md](DESIGN.md)
