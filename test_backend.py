#!/usr/bin/env python3
"""
Test script to verify the Flask backend is working correctly
"""

import requests
import json
import time

def test_backend_health():
    """Test the health endpoint"""
    print("🔍 Testing backend health...")
    
    try:
        response = requests.get("http://localhost:5000/health", timeout=10)
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Backend is healthy!")
            print(f"   Status: {data.get('status')}")
            print(f"   Model: {data.get('model')}")
            print(f"   Timestamp: {data.get('timestamp')}")
            return True
        else:
            print(f"❌ Backend health check failed: {response.status_code}")
            print(f"   Response: {response.text}")
            return False
    except requests.exceptions.ConnectionError:
        print("❌ Cannot connect to backend. Is it running on port 5000?")
        return False
    except Exception as e:
        print(f"❌ Error testing backend: {e}")
        return False

def test_model_prediction():
    """Test the prediction endpoint with a sample image"""
    print("\n🔍 Testing model prediction...")
    
    # Check if we have a test image
    import os
    test_image_path = "test/O- blood group.BMP"
    
    if not os.path.exists(test_image_path):
        print("❌ Test image not found. Skipping prediction test.")
        return False
    
    try:
        with open(test_image_path, 'rb') as f:
            files = {'file': f}
            response = requests.post("http://localhost:5000/predict", files=files, timeout=30)
            
        if response.status_code == 200:
            data = response.json()
            print(f"✅ Prediction successful!")
            print(f"   Blood Group: {data.get('blood_group')}")
            print(f"   Confidence: {data.get('confidence')}%")
            return True
        else:
            print(f"❌ Prediction failed: {response.status_code}")
            print(f"   Response: {response.text}")
            return False
    except Exception as e:
        print(f"❌ Error testing prediction: {e}")
        return False

def main():
    """Main test function"""
    print("🚀 Blood Group Detection Backend Test")
    print("=" * 50)
    
    # Wait a bit for backend to start
    print("⏳ Waiting for backend to be ready...")
    time.sleep(2)
    
    # Test health endpoint
    health_ok = test_backend_health()
    
    if health_ok:
        # Test prediction endpoint
        prediction_ok = test_model_prediction()
        
        if prediction_ok:
            print("\n🎉 All tests passed! Backend is working correctly.")
        else:
            print("\n⚠️  Health check passed but prediction failed.")
    else:
        print("\n❌ Backend health check failed. Please check the backend.")
    
    print("\n" + "=" * 50)
    print("💡 To start the backend manually, run: python app.py")
    print("💡 To start the frontend, run: cd 'web interface' && npm run dev")

if __name__ == "__main__":
    main()
