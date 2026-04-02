export const config = {
  // Backend API Configuration
  backendUrl: process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5000',
  
  // API Endpoints
  endpoints: {
    predict: '/predict',
    health: '/health'
  },
  
  // File upload settings
  maxFileSize: 10 * 1024 * 1024, // 10MB
  allowedFileTypes: ['image/jpeg', 'image/png', 'image/bmp', 'image/gif'],
  
  // UI Settings
  scanDuration: 4, // seconds
  progressUpdateInterval: 60, // milliseconds
}
