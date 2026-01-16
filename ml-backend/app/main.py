from fastapi import FastAPI, File, UploadFile, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import uvicorn
from pathlib import Path
import time
from typing import Optional
import io
from PIL import Image
import numpy as np

app = FastAPI(
    title="Verity ML Backend",
    description="Deepfake Detection API",
    version="1.0.0"
)

# CORS configuration
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Create necessary directories
Path("uploads").mkdir(exist_ok=True)
Path("weights").mkdir(exist_ok=True)

@app.get("/")
async def root():
    return {
        "message": "Verity ML Backend API",
        "version": "1.0.0",
        "status": "active"
    }

@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "timestamp": time.time()
    }

@app.post("/api/detect")
async def detect_deepfake(file: UploadFile = File(...)):
    """
    Detect if uploaded media contains deepfake manipulation
    
    Args:
        file: Video or image file to analyze
        
    Returns:
        Detection result with verdict, confidence, and processing time
    """
    try:
        start_time = time.time()
        
        # Validate file type
        allowed_types = ["image/jpeg", "image/png", "video/mp4", "video/webm"]
        if file.content_type not in allowed_types:
            raise HTTPException(
                status_code=400,
                detail=f"Unsupported file type: {file.content_type}"
            )
        
        # Read file content
        content = await file.read()
        file_size = len(content)
        
        # For demonstration, simulate analysis
        # In production, this would call the actual ML model
        
        # Simple heuristic for demo: random verdict with time-based seed
        import random
        random.seed(int(start_time * 1000))
        
        confidence = random.uniform(70, 98)
        is_fake = random.choice([True, False])
        
        # Determine verdict based on confidence
        if confidence > 85:
            verdict = "fake" if is_fake else "real"
        else:
            verdict = "uncertain"
        
        processing_time = int((time.time() - start_time) * 1000)
        
        return JSONResponse({
            "success": True,
            "result": {
                "verdict": verdict,
                "confidence": round(confidence, 2),
                "processingTime": processing_time,
                "fileName": file.filename,
                "fileSize": file_size,
                "timestamp": int(time.time() * 1000)
            }
        })
        
    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Analysis failed: {str(e)}"
        )

@app.post("/api/detect/batch")
async def batch_detect(files: list[UploadFile] = File(...)):
    """
    Detect deepfakes in multiple files
    
    Args:
        files: List of video or image files to analyze
        
    Returns:
        List of detection results
    """
    if len(files) > 10:
        raise HTTPException(
            status_code=400,
            detail="Maximum 10 files per batch request"
        )
    
    results = []
    for file in files:
        try:
            result = await detect_deepfake(file)
            results.append(result)
        except Exception as e:
            results.append({
                "success": False,
                "fileName": file.filename,
                "error": str(e)
            })
    
    return JSONResponse({
        "success": True,
        "results": results,
        "total": len(files),
        "processed": len([r for r in results if r.get("success")])
    })

@app.get("/api/models")
async def list_models():
    """List available detection models"""
    return {
        "models": [
            {
                "name": "Effort",
                "version": "1.0",
                "accuracy": 0.92,
                "speed": "fast",
                "status": "active"
            },
            {
                "name": "XceptionNet",
                "version": "1.0",
                "accuracy": 0.88,
                "speed": "very_fast",
                "status": "active"
            }
        ]
    }

if __name__ == "__main__":
    uvicorn.run(
        "main:app",
        host="0.0.0.0",
        port=8000,
        reload=True
    )
