"""
Video and image preprocessing utilities
"""

import cv2
import numpy as np
from PIL import Image
from typing import Union, List
import io

def preprocess_image(image_data: bytes, target_size=(224, 224)) -> np.ndarray:
    """
    Preprocess image for model inference
    
    Args:
        image_data: Raw image bytes
        target_size: Target dimensions (width, height)
        
    Returns:
        Preprocessed image array
    """
    # Open image
    image = Image.open(io.BytesIO(image_data))
    
    # Convert to RGB
    if image.mode != 'RGB':
        image = image.convert('RGB')
    
    # Resize
    image = image.resize(target_size, Image.Resampling.LANCZOS)
    
    # Convert to numpy array and normalize
    img_array = np.array(image) / 255.0
    
    return img_array

def extract_faces(image: np.ndarray) -> List[np.ndarray]:
    """
    Extract faces from image using face detection
    
    Args:
        image: Input image array
        
    Returns:
        List of face crops
    """
    # Placeholder - implement with MediaPipe or MTCNN
    faces = []
    
    # Load face cascade
    face_cascade = cv2.CascadeClassifier(
        cv2.data.haarcascades + 'haarcascade_frontalface_default.xml'
    )
    
    # Convert to grayscale for detection
    gray = cv2.cvtColor((image * 255).astype(np.uint8), cv2.COLOR_RGB2GRAY)
    
    # Detect faces
    detected_faces = face_cascade.detectMultiScale(
        gray, scaleFactor=1.1, minNeighbors=5, minSize=(30, 30)
    )
    
    # Extract face regions
    for (x, y, w, h) in detected_faces:
        face = image[y:y+h, x:x+w]
        faces.append(face)
    
    return faces if faces else [image]  # Return full image if no faces detected

def preprocess_video(video_path: str, fps: int = 1) -> List[np.ndarray]:
    """
    Extract and preprocess frames from video
    
    Args:
        video_path: Path to video file
        fps: Frames per second to extract
        
    Returns:
        List of preprocessed frames
    """
    frames = []
    cap = cv2.VideoCapture(video_path)
    
    video_fps = cap.get(cv2.CAP_PROP_FPS)
    frame_interval = int(video_fps / fps)
    
    frame_count = 0
    while cap.isOpened():
        ret, frame = cap.read()
        if not ret:
            break
        
        if frame_count % frame_interval == 0:
            # Convert BGR to RGB
            frame_rgb = cv2.cvtColor(frame, cv2.COLOR_BGR2RGB)
            # Normalize
            frame_normalized = frame_rgb / 255.0
            frames.append(frame_normalized)
        
        frame_count += 1
    
    cap.release()
    return frames
