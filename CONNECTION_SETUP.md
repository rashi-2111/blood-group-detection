# Blood Group Detection - Backend Connection Setup

## Overview
This document explains how the Flask backend (with the trained model) connects to the Next.js frontend for blood group detection.

## Architecture
```
┌─────────────────┐    HTTP API    ┌─────────────────┐
│   Next.js       │ ◄────────────► │   Flask         │
│   Frontend      │                │   Backend       │
│                 │                │   + Model       │
└─────────────────┘                └─────────────────┘
```

## Connection Components

### 1. Flask Backend (`app.py`)
- **Model Loading**: Loads the trained ResNet model from `test/model_blood_group_detection_resnet.h5`
- **API Endpoints**:
  - `POST /predict` - Processes image and returns blood group prediction
  - `GET /health` - Health check with model status
- **CORS Enabled**: Allows cross-origin requests from frontend
- **Port**: Runs on `http://localhost:5000`

### 2. Next.js Frontend (`web interface/`)
- **Backend Service**: Uses `lib/backend-service.ts` for API communication
- **Configuration**: Backend URL configurable via `lib/config.ts`
- **Connection Status**: Real-time backend availability indicator
- **Port**: Runs on `http://localhost:3000`

## Setup Instructions

### Prerequisites
1. Python 3.7+ with required packages
2. Node.js 18+ with npm/pnpm
3. The trained model file: `test/model_blood_group_detection_resnet.h5`

### Quick Start

#### Option 1: Use Startup Scripts (Windows)
```bash
# Run the batch file
start_services.bat

# Or use PowerShell
.\start_services.ps1
```

#### Option 2: Manual Setup
```bash
# Terminal 1: Start Flask Backend
python app.py

# Terminal 2: Start Next.js Frontend
cd "web interface"
npm run dev
```

### Verify Connection
1. **Backend Health Check**: Visit `http://localhost:5000/health`
   - Should return: `{"status": "healthy", "model": "loaded and functional"}`
2. **Frontend Status**: Check the "Backend Connected" indicator on the test page
3. **Test Prediction**: Upload an image to test the full pipeline

## Configuration

### Backend URL
The frontend connects to the backend using the URL defined in `web interface/lib/config.ts`:
```typescript
export const config = {
  backendUrl: process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000',
  // ... other config
}
```

### Environment Variables
Create `web interface/.env.local` to override the default backend URL:
```bash
NEXT_PUBLIC_BACKEND_URL=http://your-backend-url:5000
```

## Troubleshooting

### Common Issues

#### 1. Backend Not Starting
- Check if port 5000 is available
- Verify all Python dependencies are installed: `pip install -r requirements.txt`
- Check if the model file exists: `test/model_blood_group_detection_resnet.h5`

#### 2. Frontend Can't Connect
- Ensure Flask backend is running on port 5000
- Check browser console for CORS errors
- Verify the backend URL in `lib/config.ts`

#### 3. Model Loading Issues
- Check the health endpoint: `http://localhost:5000/health`
- Verify model file size (~94MB for ResNet model)
- Check TensorFlow version compatibility

#### 4. Prediction Failures
- Ensure uploaded images are valid (JPG, PNG, BMP, GIF)
- Check image size (max 10MB)
- Verify image dimensions (will be resized to 256x256)

### Debug Endpoints
- **Health Check**: `GET /health` - Model status and functionality
- **Prediction**: `POST /predict` - Blood group detection (requires image file)

## API Response Format

### Successful Prediction
```json
{
  "blood_group": "A+",
  "confidence": 95.67
}
```

### Error Response
```json
{
  "error": "Error message describing the issue"
}
```

### Health Check Response
```json
{
  "status": "healthy",
  "model": "loaded and functional",
  "timestamp": "2024-01-01 12:00:00",
  "model_path": "test/model_blood_group_detection_resnet.h5"
}
```

## Security Notes
- CORS is enabled for development
- File uploads are limited to 16MB
- Only image files are accepted
- Uploaded files are automatically cleaned up after processing

## Performance
- Model prediction time: ~1-2 seconds
- Image preprocessing: ~0.5 seconds
- Total response time: ~2-3 seconds
- Model size: ~94MB (ResNet architecture)
