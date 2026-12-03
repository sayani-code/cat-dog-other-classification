# 🐱 Cat, Dog and Other Animal Image Classification Using CNN

## 📌 Project Overview

This project uses a Convolutional Neural Network (CNN) to classify animal images into three categories:

- Cat
- Dog
- Other

The model is developed using Python and TensorFlow/Keras with the Animals-10 dataset.

## 🎯 Project Objectives

- Build a CNN-based image classification model.
- Preprocess and organize animal images into three classes.
- Train a deep learning model to recognize animal categories.
- Evaluate the model's classification performance.

## 📂 Dataset

**Dataset:** [Animals-10 Dataset](https://www.kaggle.com/datasets/alessiocorrado99/animals10)

The original dataset contains 10 animal categories. They are grouped into three target classes:

| Target Class | Original Categories |
|---|---|
| Cat | Gatto |
| Dog | Cane |
| Other | Cavallo, Pecora, Elefante, Scoiattolo, Gallina, Ragno, Mucca, Farfalla |

## 🛠️ Technologies Used

- Python
- Google Colab
- TensorFlow
- Keras
- NumPy
- Matplotlib
- Scikit-learn
- GitHub

## 🧠 CNN Architecture

The CNN model contains:

- 3 Convolutional layers
- 3 MaxPooling layers
- 1 Flatten layer
- 1 Dense hidden layer with 128 neurons
- 1 Dropout layer
- 1 Softmax output layer with 3 neurons

**Total trainable parameters:** 3,305,027

## 📊 Dataset Preparation

The dataset was divided into:

- 70% Training
- 15% Validation
- 15% Testing

Images were resized to 128 × 128 pixels and normalized to the range 0–1.

## 🚧 Project Progress

- [x] Download Animals-10 dataset
- [x] Organize images into Cat, Dog and Other classes
- [x] Preprocess images
- [x] Split dataset into training, validation and testing sets
- [x] Create and compile CNN architecture
- [x] Calculate class weights
- [x] Configure training callbacks
- [ ] Complete CNN model training
- [ ] Evaluate model performance
- [ ] Generate confusion matrix and classification report
- [ ] Test predictions on new images

## 📁 Project Structure

```text
Cat_Dog_Other_Project/
│
├── dataset/
│   ├── cat/
│   ├── dog/
│   └── other/
│
├── models/
├── results/
└── Cat_Dog_Other_Classification.ipynb
```

## 🚀 How to Run

1. Open the notebook in Google Colab.
2. Download the Animals-10 dataset using KaggleHub.
3. Run the dataset preparation and preprocessing cells.
4. Build and compile the CNN model.
5. Train the model and evaluate its performance.

## 👩‍💻 Project Status

**Currently in development.** Model training and evaluation are in progress.

---

*This project is developed for educational purposes as a Machine Learning and Deep Learning project.*
