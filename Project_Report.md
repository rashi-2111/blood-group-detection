# Project Report: Blood Group Detection Web Application

## 1. Introduction

This report provides a detailed overview of the Blood Group Detection Web Application, a project that leverages deep learning to predict blood groups from fingerprint images. The application is designed with a modern, user-friendly interface and a robust backend to deliver fast and accurate results. The primary goal of this project is to provide a non-invasive, quick, and accessible method for blood group determination, which can be particularly useful in emergency situations or in areas with limited access to medical facilities.

## 2. Project Architecture

The application is built on a client-server architecture, with a distinct separation between the frontend and backend. This is a modern and scalable approach to web development that allows for a clear separation of concerns.

*   **Frontend (Client-Side):** A Next.js application that provides the user interface. The frontend is responsible for all user interactions, from displaying the landing page to handling file uploads and presenting the final results. It is a single-page application (SPA) that communicates with the backend via API calls.
*   **Backend (Server-Side):** A Flask application that handles the business logic and machine learning model. The backend is responsible for processing the uploaded images, running the deep learning model, and returning the prediction results. It exposes a set of API endpoints that the frontend can consume.

This separation of concerns allows for independent development and scaling of the frontend and backend. For example, the frontend can be updated with a new design without affecting the backend, and the backend can be scaled to handle more requests without affecting the frontend.

## 3. Frontend Details

The frontend is a modern web application built with a carefully selected stack of technologies to ensure a high-quality user experience.

*   **Next.js:** A React framework for building server-side rendered and statically generated web applications. It provides features like file-based routing, automatic code splitting, and server-side rendering, which contribute to a fast and SEO-friendly application.
*   **React:** A JavaScript library for building user interfaces. It allows for the creation of reusable UI components, which makes the code more modular and easier to maintain.
*   **TypeScript:** A typed superset of JavaScript that compiles to plain JavaScript. It adds static types to JavaScript, which helps to catch errors early in the development process and improves the overall code quality.
*   **Tailwind CSS:** A utility-first CSS framework for rapidly building custom designs. It provides a set of low-level utility classes that can be composed to build any design, directly in the markup.
*   **Shadcn UI:** A collection of re-usable components built with Radix UI and Tailwind CSS. It provides a set of accessible and customizable components that can be used to build a consistent and professional-looking UI.

### Key Frontend Components:

*   **`web interface/app/page.tsx`:** The landing page of the application, which provides an overview of the project and its features.
*   **`web interface/app/test/page.tsx`:** The main application page where users can upload a fingerprint image for analysis. This page handles the file upload, sends the image to the backend, and redirects to the results page.
*   **`web interface/app/results/page.tsx`:** The page that displays the blood group prediction results, including the predicted blood group and the confidence score.
*   **`web interface/app/documentation/page.tsx`:** A page that provides technical documentation about the project, including the tech stack and developer information.
*   **`web interface/app/privacy/page.tsx`:** A page that outlines the privacy policy of the application.

## 4. Backend Details

The backend is a Python-based web application built with the following technologies:

*   **Flask:** A lightweight WSGI web application framework in Python. It is used to build the backend API that the frontend consumes.
*   **TensorFlow/Keras:** An open-source machine learning platform used for building and deploying the deep learning model.

### Key Backend Components:

*   **`app.py`:** The main Flask application file. It defines the API endpoints, handles file uploads, and interacts with the machine learning model.
*   **`code/blood_group_detection.py`:** This file contains the code for the deep learning model, including the model architecture, training, and prediction functions.
*   **`test/model_blood_group_detection_resnet.h5`:** The pre-trained ResNet50 model used for blood group prediction.

### API Endpoints:

*   **`GET /`:** Serves the main web interface.
*   **`POST /predict`:** The endpoint for uploading an image and getting a blood group prediction. It accepts a multipart/form-data request with a file and returns a JSON response with the predicted blood group and confidence score.
*   **`GET /health`:** A health check endpoint to verify that the backend is running and the model is loaded correctly.

## 5. Deep Learning Model

The core of the application is a deep learning model based on the ResNet50 architecture.

*   **Architecture:** ResNet50, a convolutional neural network that is 50 layers deep. It is a pre-trained model that has been trained on the ImageNet dataset, and it has been fine-tuned for the task of blood group classification.
*   **Input Size:** The model accepts images with a size of 256x256 pixels.
*   **Classes:** The model is trained to classify images into 8 different blood groups (A+, A-, B+, B-, AB+, AB-, O+, O-).
*   **Training:** The model was trained on a dataset of blood sample images with data augmentation techniques to improve its accuracy and robustness. Data augmentation techniques used include random rotations, shifts, and flips, which help the model to generalize better to new, unseen images.

## 6. Project Workflow

1.  The user navigates to the web application in their browser.
2.  The user uploads a fingerprint image using the interface on the `/test` page.
3.  The frontend sends the image to the backend's `/predict` endpoint.
4.  The Flask backend receives the image, preprocesses it (resizes it to 256x256), and feeds it to the ResNet50 model.
5.  The model predicts the blood group and returns the result to the backend.
6.  The backend sends the prediction results (blood group and confidence score) back to the frontend as a JSON response.
7.  The frontend receives the results and redirects the user to the `/results` page to display the prediction.

## 7. Developer

This project was developed by **Rashi D**.
