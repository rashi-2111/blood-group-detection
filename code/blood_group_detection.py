import os
import glob
import numpy as np
import seaborn as sns
import matplotlib.pyplot as plt
import pandas as pd
from sklearn.model_selection import train_test_split
from tensorflow.keras.preprocessing.image import ImageDataGenerator # type: ignore
from tensorflow.keras.models import Model # type: ignore
from tensorflow.keras.layers import Dense, Dropout # type: ignore
from tensorflow.keras.applications import ResNet50 # type: ignore
from tensorflow.keras.applications import preprocess_input # type: ignore
from sklearn.metrics import classification_report
import numpy as np
import matplotlib.pyplot as plt
from tensorflow.keras.models import load_model # type: ignore
from tensorflow.keras.preprocessing import image # type: ignore
from tensorflow.keras.applications.imagenet_utils import preprocess_input # type: ignore

def train_model():
    file_path = 'dataset'

    # List all classes in the dataset
    name_class = os.listdir(file_path)
    print(name_class)

    # Get file paths for all images in the dataset
    filepaths = list(glob.glob(file_path + '/**/*.*'))

    # Extract labels from file paths
    labels = list(map(lambda x: os.path.split(os.path.split(x)[0])[1], filepaths))

    # Create a DataFrame with file paths and labels
    filepath = pd.Series(filepaths, name='Filepath').astype(str)
    Labels = pd.Series(labels, name='Label')
    data = pd.concat([filepath, Labels], axis=1)
    data = data.sample(frac=1).reset_index(drop=True)
    
    # Visualize class distribution
    counts = data.Label.value_counts()
    sns.barplot(x=counts.index, y=counts)
    plt.xlabel('Type')
    plt.xticks(rotation=90)
    plt.show()

    # Split data into training and testing sets
    train, test = train_test_split(data, test_size=0.20, random_state=42)

    # Set up ImageDataGenerator for training and validation data
    train_datagen = ImageDataGenerator(preprocessing_function=preprocess_input)
    test_datagen = ImageDataGenerator(preprocessing_function=preprocess_input)

    train_gen = train_datagen.flow_from_dataframe(
        dataframe=train,
        x_col='Filepath',
        y_col='Label',
        target_size=(256, 256),
        class_mode='categorical',
        batch_size=32,
        shuffle=True,
        seed=42
    )

    valid_gen = train_datagen.flow_from_dataframe(
        dataframe=test,
        x_col='Filepath',
        y_col='Label',
        target_size=(256, 256),
        class_mode='categorical',
        batch_size=32,
        shuffle=False,
        seed=42
    )

    # Define the base pre-trained model
    pretrained_model = ResNet50(
        input_shape=(256, 256, 3),
        include_top=False,
        weights='imagenet',
        pooling='avg'
    )

    pretrained_model.trainable = False

    # Add layers for classification on top of ResNet50
    x = Dense(128, activation="relu")(pretrained_model.output)
    x = Dense(128, activation="relu")(x)
    outputs = Dense(8, activation='softmax')(x)

    model = Model(inputs=pretrained_model.input, outputs=outputs)

    model.compile(
        optimizer="adam",
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )

    # Train the model
    history = model.fit(
        train_gen,
        validation_data=valid_gen,
        epochs=20,
    )

    # Plot training history: accuracy
    pd.DataFrame(history.history)[['accuracy', 'val_accuracy']].plot()
    plt.title("Accuracy")
    plt.show()

    # Plot training history: loss
    pd.DataFrame(history.history)[['loss', 'val_loss']].plot()
    plt.title("Loss")
    plt.show()

    # Evaluate the model on test data
    results = model.evaluate(valid_gen, verbose=0)
    print(f"Test Loss: {results[0]:.5f}")
    print(f"Test Accuracy: {results[1]*100:.2f}%")

    # Predict labels for test data
    pred = model.predict(valid_gen)
    pred = np.argmax(pred, axis=1)

    # Map predicted labels
    labels = train_gen.class_indices
    labels = dict((v, k) for k, v in labels.items())
    pred = [labels[k] for k in pred]

    # Compare predicted labels with true labels and print classification report
    y_test = list(test.Label)
    print(classification_report(y_test, pred))

    model.save("model_blood_group_detection.h5")

def predict_image(img_path):
    # Load the pre-trained model
    model = load_model('test/model_blood_group_detection_resnet.h5')

    # Define the class labels
    labels = {'A+': 0, 'A-': 1, 'AB+': 2, 'AB-': 3, 'B+': 4, 'B-': 5, 'O+': 6, 'O-': 7}
    labels = dict((v, k) for k, v in labels.items())

    img = image.load_img(img_path, target_size=(256, 256))  # Load the image
    x = image.img_to_array(img)  # Convert image to array
    x = np.expand_dims(x, axis=0)  # Expand dimensions to match the model input
    x = preprocess_input(x)  # Preprocess the image

    result = model.predict(x)  # Predict using the model
    predicted_class = np.argmax(result)  # Get the predicted class index

    # Map the predicted class to the label
    predicted_label = labels[predicted_class] # type: ignore
    confidence = result[0][predicted_class] * 100  # Confidence level

    # Display the image
    plt.imshow(image.array_to_img(image.img_to_array(img) / 255.0))
    plt.axis('off')  # Hide axes

    # Display the prediction and confidence below the image
    plt.title(f"Prediction: {predicted_label} with confidence {confidence:.2f}%")
    plt.show()

if __name__ == '__main__':
    # To train the model, uncomment the following line:
    # train_model()

    # To predict a single image, uncomment the following line and provide the image path:
    predict_image('dataset/A+/cluster_0_1001.BMP')