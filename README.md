<<<<<<< HEAD
# blood-group-detection
=======
# Blood Group Detection Web Application

A web-based blood group detection system that uses deep learning to analyze blood sample images and predict blood groups (A+, A-, B+, B-, AB+, AB-, O+, O-).

## Features

- **AI-Powered Detection**: Uses a ResNet50-based deep learning model for accurate blood group classification
- **User-Friendly Interface**: Modern, responsive web interface with drag-and-drop file upload
- **Real-time Analysis**: Instant blood group prediction with confidence scores
- **Multiple Image Formats**: Supports PNG, JPG, JPEG, BMP, and GIF files
- **Visual Feedback**: Interactive UI with loading animations and result visualization

## Project Structure

```
Blood Group Detection/
├── app.py                          # Flask web application
├── templates/
│   └── index.html                  # Frontend HTML template
├── code/
│   └── blood_group_detection.py    # Model training and prediction code
├── test/
│   └── model_blood_group_detection_resnet.h5  # Pre-trained model
├── dataset/                        # Training dataset
│   ├── A+/
│   ├── A-/
│   ├── AB+/
│   ├── AB-/
│   ├── B+/
│   ├── B-/
│   ├── O+/
│   └── O-/
├── requirements.txt                # Original project dependencies
├── web_requirements.txt           # Web application dependencies
└── README.md                      # This file
```

## Installation

1. **Clone or download the project**
   ```bash
   cd "Blood Group Detection"
   ```

2. **Install dependencies**
   ```bash
   pip install -r web_requirements.txt
   ```

3. **Verify model file exists**
   Make sure the model file `test/model_blood_group_detection_resnet.h5` is present.

## Usage

1. **Start the web application**
   ```bash
   python app.py
   ```

2. **Open your browser**
   Navigate to `http://localhost:5000`

3. **Upload and analyze**
   - Drag and drop an image or click "Choose File"
   - Click "Analyze Blood Group" to get predictions
   - View results with confidence scores

## Model Information

- **Architecture**: ResNet50 with custom classification layers
- **Input Size**: 256x256 pixels
- **Classes**: 8 blood groups (A+, A-, B+, B-, AB+, AB-, O+, O-)
- **Training**: Trained on blood sample images with data augmentation

## API Endpoints

- `GET /` - Main web interface
- `POST /predict` - Image upload and prediction endpoint
- `GET /health` - Health check endpoint

## Technical Details

### Backend (Flask)
- Image preprocessing and validation
- Model loading and prediction
- Base64 image encoding for display
- Error handling and logging

### Frontend (HTML/CSS/JavaScript)
- Responsive design with modern UI
- Drag-and-drop file upload
- Real-time preview and validation
- Interactive result display with confidence bars

### Model Pipeline
1. Image upload and validation
2. Resize to 256x256 pixels
3. Preprocessing with ResNet50 preprocess_input
4. Model prediction
5. Confidence calculation and result mapping

## Supported File Formats

- PNG
- JPG/JPEG
- BMP
- GIF

## File Size Limits

- Maximum file size: 16MB

## Browser Compatibility

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Troubleshooting

### Model Loading Issues
- Ensure `test/model_blood_group_detection_resnet.h5` exists
- Check TensorFlow version compatibility

### Dependency Issues
- Use Python 3.7-3.9 for best compatibility
- Install exact versions from `web_requirements.txt`

### Performance Issues
- Ensure sufficient RAM (4GB+ recommended)
- Use CPU or GPU based on TensorFlow installation

## Development

To retrain the model or modify the detection algorithm, see `code/blood_group_detection.py`.

To customize the web interface, modify `templates/index.html` and `app.py`.

## License

This project is for educational and research purposes.
>>>>>>> 462a368 (commit)
