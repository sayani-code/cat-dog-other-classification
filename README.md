# 🐱 Cat, Dog and Other Animal Image Classification Using CNN

## 📌 Project Overview

This project uses Deep Learning and Convolutional Neural Networks (CNN) to classify animal images into three categories:

- Cat
- Dog
- Other

The project is developed using Python and TensorFlow/Keras in Google Colab. Two models were developed and evaluated: a custom CNN model and a MobileNetV2 transfer learning model.

The MobileNetV2 model achieved better classification performance and was selected as the final trained model.

## 🎯 Project Objectives

- Build a CNN-based animal image classification system.
- Organize animal images into three target classes.
- Preprocess images for deep learning.
- Develop and train a custom CNN model.
- Apply transfer learning using MobileNetV2.
- Compare the performance of both models.
- Evaluate model performance using test data.
- Develop a Flask backend API for image prediction.
- Develop a React-based frontend interface.

## 📂 Dataset

**Dataset:** Animals-10 Dataset

The dataset is organized into three target classes:

| Target Class | Description |
|---|---|
| Cat | Images of cats |
| Dog | Images of dogs |
| Other | Images of other animals |

### Dataset Directory

```text
dataset/
├── cat/
├── dog/
└── other/
```

**Class Names Used in the Model:**

```python
class_names = ["Cat", "Dog", "Other"]
```

## 🛠️ Technologies Used

- Python
- Google Colab
- TensorFlow
- Keras
- MobileNetV2
- NumPy
- Matplotlib
- Scikit-learn
- Flask
- Flask-CORS
- React.js
- Vite
- JavaScript
- HTML
- CSS
- GitHub

## 🧠 CNN Architecture

The project uses two different deep learning approaches.

### 1. Custom CNN Model

The custom CNN model was developed for three-class animal image classification.

**Test Accuracy:** 74.76%

### 2. MobileNetV2 Model

MobileNetV2 was used through transfer learning to improve classification performance.

**Model Configuration:**

- Pretrained MobileNetV2 base model
- Frozen pretrained base model
- Input image size: 160 × 160 pixels
- Global Average Pooling layer
- Dropout layer
- Dense hidden layer with 128 neurons
- Dropout layer
- Softmax output layer with 3 neurons

**Best Validation Accuracy:** 98.12%

**Test Accuracy:** 97.91%

## 📊 Model Performance

The performance of the two models was compared using test accuracy.

| Model | Test Accuracy |
|---|---:|
| Custom CNN | 74.76% |
| MobileNetV2 | 97.91% |

MobileNetV2 achieved better test accuracy than the custom CNN model and was selected as the final model.

## 🖼️ Image Preprocessing

The input images are processed before being passed to the model.

- Convert images to RGB format.
- Resize images to 160 × 160 pixels.
- Convert image data into NumPy arrays.
- Use floating-point image data.
- Apply pixel rescaling using:

```python
tf.keras.layers.Rescaling(1.0 / 127.5, offset=-1)
```

This rescales pixel values from the range 0–255 to approximately -1 to 1.

## 💾 Saved Model

The trained MobileNetV2 model is saved in Keras format.

**Model Filename:**

```text
mobilenetv2_best_model.keras
```

**Google Drive Location:**

```text
Cat_Dog_Other_Project/
└── models/
    └── mobilenetv2_best_model.keras
```

**Backend Model Location:**

```text
backend/
└── models/
    └── mobilenetv2_best_model.keras
```

## 🚀 Backend Development

The backend is developed using Python and Flask.

It loads the trained MobileNetV2 model and provides an API for animal image classification.

### API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/` | Checks whether the API is running |
| POST | `/predict` | Accepts an image and returns a prediction |

### Prediction Process

1. Receive an uploaded image.
2. Convert the image to RGB format.
3. Resize the image to 160 × 160 pixels.
4. Convert the image into a NumPy array.
5. Pass the image to the trained model.
6. Identify the predicted class.
7. Return the prediction, confidence and class probabilities as JSON.

### Example API Response

```json
{
  "prediction": "Cat",
  "confidence": 0.98,
  "probabilities": {
    "Cat": 0.98,
    "Dog": 0.01,
    "Other": 0.01
  }
}
```

*Note: The values above are illustrative examples, not actual recorded prediction results.*

## 💻 Frontend Development

The frontend is developed using React.js and Vite.

It provides a user interface for selecting an animal image and displaying classification results.

Frontend features include:

- Image selection interface
- Image preview
- Prediction interface
- Result display area
- Reset functionality

The frontend production build has completed successfully.

## 🔗 Frontend and Backend Integration

The frontend and backend have been developed as separate components.

- [x] Develop React frontend
- [x] Build Flask backend API
- [x] Configure image prediction endpoint
- [x] Start Flask backend successfully
- [x] Complete frontend production build
- [ ] Verify image upload from frontend to backend
- [ ] Verify successful prediction response through the frontend
- [ ] Verify prediction result display in the frontend

**Integration Status:** End-to-end frontend and backend prediction has not yet been fully verified.

The Flask root endpoint responded successfully. However, a successful image upload and prediction through the frontend has not yet been confirmed.

## 📁 Project Structure

```text
cat-dog-other-classification/
│
├── backend/
│   ├── app.py
│   └── models/
│       ├── .gitkeep
│       └── mobilenetv2_best_model.keras
│
├── frontend/
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   └── src/
│       ├── App.jsx
│       ├── App.css
│       └── main.jsx
│
├── Cat_Dog_Other_Classification.ipynb
│
└── README.md
```

## 🚀 How to Run

### 1. Run the Notebook

1. Open `Cat_Dog_Other_Classification.ipynb` in Google Colab.
2. Mount Google Drive.
3. Access the prepared dataset.
4. Run the model development and evaluation cells.

### 2. Run the Backend

Install the required packages:

```bash
pip install flask flask-cors tensorflow numpy pillow
```

Start the Flask application from the project root:

```bash
python backend/app.py
```

The backend is configured to run on port `5000`.

### 3. Run the Frontend

Navigate to the frontend directory:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

To create a production build:

```bash
npm run build
```

## 🚧 Project Progress

- [x] Prepare animal image dataset
- [x] Organize images into Cat, Dog and Other classes
- [x] Preprocess images
- [x] Develop custom CNN architecture
- [x] Train and evaluate custom CNN model
- [x] Develop MobileNetV2 transfer learning model
- [x] Train and evaluate MobileNetV2 model
- [x] Compare model performance
- [x] Save the best MobileNetV2 model
- [x] Develop Flask backend API
- [x] Develop React frontend
- [x] Complete frontend production build
- [ ] Verify complete frontend-backend prediction workflow
- [ ] Test predictions through the complete application

## ⚠️ Project Limitations

- The model currently supports three classes: Cat, Dog and Other.
- Prediction accuracy may vary for unclear, blurry or unfamiliar images.
- The Other category contains different types of animals.
- Complete frontend-backend integration is still pending verification.
- A temporary Google Colab URL is not a permanent deployment URL.

## 🔮 Future Improvements

- Complete end-to-end frontend and backend integration.
- Test the application with new animal images.
- Improve prediction reliability.
- Add confusion matrix and classification report.
- Deploy the application using a permanent hosting service.
- Improve frontend user experience.
- Add more animal categories in future versions.

## 👩‍💻 Project Status

**Model Development and Evaluation: Completed**

**Backend Development: Completed**

**Frontend Development: Completed**

**Frontend and Backend Integration: Pending Verification**

The MobileNetV2 model achieved a test accuracy of 97.91%, making it the best-performing model in this project.

---

*This project is developed for educational purposes as a Machine Learning and Deep Learning project.*
