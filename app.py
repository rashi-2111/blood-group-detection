import os
import numpy as np
import datetime
from flask import Flask, request, jsonify, render_template
from flask_cors import CORS
from werkzeug.utils import secure_filename
from tensorflow.keras.models import load_model # type: ignore
from tensorflow.keras.preprocessing import image # type: ignore
from tensorflow.keras.applications.imagenet_utils import preprocess_input # type: ignore
import base64
from io import BytesIO
from PIL import Image

app = Flask(__name__)
CORS(app)  # Enable CORS for all routes
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Create uploads directory if it doesn't exist
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)

# Load the pre-trained model
MODEL_PATH = 'test/model_blood_group_detection_resnet.h5'
model = None

def load_blood_group_model():
    global model
    try:
        model = load_model(MODEL_PATH)
        print("Model loaded successfully!")
    except Exception as e:
        print(f"Error loading model: {e}")
        model = None

# Load model on startup
load_blood_group_model()

# Define the class labels
BLOOD_GROUP_LABELS = {0: 'A+', 1: 'A-', 2: 'AB+', 3: 'AB-', 4: 'B+', 5: 'B-', 6: 'O+', 7: 'O-'}

def allowed_file(filename):
    ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'bmp', 'gif'}
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def predict_blood_group(img_path):
    """Predict blood group from image path"""
    if model is None:
        return None, 0
    
    try:
        # Load and preprocess the image
        img = image.load_img(img_path, target_size=(256, 256))
        x = image.img_to_array(img)
        x = np.expand_dims(x, axis=0)
        x = preprocess_input(x)
        
        # Make prediction
        result = model.predict(x)
        predicted_class = np.argmax(result)
        confidence = result[0][predicted_class] * 100
        
        # Higher confidence threshold to reject uncertain predictions
        if confidence < 75:  # Require at least 75% confidence
            return "LOW_CONFIDENCE", confidence
        
        # Map to blood group label
        predicted_label = BLOOD_GROUP_LABELS[int(predicted_class)]
        
        return predicted_label, confidence
    except Exception as e:
        print(f"Error in prediction: {e}")
        return None, 0

def image_to_base64(img_path):
    """Convert image to base64 for display in HTML"""
    try:
        with open(img_path, "rb") as img_file:
            return base64.b64encode(img_file.read()).decode('utf-8')
    except:
        return None

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({'error': 'No file uploaded'})
    
    file = request.files['file']
    if file.filename == '':
        return jsonify({'error': 'No file selected'})
    
    if file and allowed_file(file.filename):
        # Save the uploaded file
        filename = secure_filename(file.filename or 'unknown.jpg')
        filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
        file.save(filepath)
        
        # Make prediction
        blood_group, confidence = predict_blood_group(filepath)
        
        # Clean up uploaded file
        try:
            os.remove(filepath)
        except:
            pass
        
        if blood_group is None:
            return jsonify({'error': 'Error in prediction. Please try again.'})
        elif blood_group == "LOW_CONFIDENCE":
            return jsonify({
                'error': f'Low confidence prediction ({confidence:.1f}%). The uploaded image may not be a blood sample or the image quality is poor.',
                'suggestion': 'Please upload a clear image of a blood sample test result.'
            })
        
        return jsonify({
            'blood_group': blood_group,
            'confidence': float(round(confidence, 2))
        })
    
    return jsonify({'error': 'Invalid file type. Please upload PNG, JPG, JPEG, BMP, or GIF files.'})

@app.route('/health')
def health():
    """Health check endpoint"""
    try:
        if model is None:
            return jsonify({'status': 'unhealthy', 'model': 'not loaded', 'error': 'Model failed to load'}), 500
        
        # Test model with a simple prediction to ensure it's working
        test_input = np.random.random((1, 256, 256, 3))
        test_input = preprocess_input(test_input)
        
        try:
            _ = model.predict(test_input, verbose=0)
            model_status = "loaded and functional"
        except Exception as e:
            model_status = f"loaded but prediction failed: {str(e)}"
            return jsonify({'status': 'unhealthy', 'model': model_status, 'error': 'Model prediction test failed'}), 500
        
        return jsonify({
            'status': 'healthy', 
            'model': model_status,
            'timestamp': str(datetime.datetime.now()),
            'model_path': str(MODEL_PATH)
        })
    except Exception as e:
        return jsonify({'status': 'unhealthy', 'model': 'error', 'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=5000)
