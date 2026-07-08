# 🚀 Real-Time Sign Language Interpretation System

A real-time sign language interpretation platform that translates hand gestures into text using Deep Learning, Computer Vision, Flask, Angular, and TensorFlow.

---

## 📌 Overview

This project enables users to communicate through sign language by recognizing hand gestures in real time and converting them into readable text. It consists of multiple integrated modules, including a Flask backend, Angular web application, dashboard, and mobile application.

---

## ✨ Features

- 🔤 Real-time Sign-to-Text Translation
- 🤖 Deep Learning-based Gesture Recognition
- 📷 Computer Vision using OpenCV & MediaPipe
- 🌐 Angular Web Application
- 📱 Mobile Application
- 📊 Admin Dashboard
- ⚡ Fast and Accurate Predictions
- 🔥 Flask REST API Integration

---

## 🛠️ Technologies Used

### Backend
- Python
- Flask
- TensorFlow
- Keras
- OpenCV
- MediaPipe
- NumPy

### Frontend
- Angular
- TypeScript
- HTML
- CSS

### Mobile
- Android / Ionic

### Database & Cloud
- Firebase

---

# 📂 Project Structure

```
Real-time-sign-language/
│
├── text-gin/
│   ├── app.py
│   ├── templates/
│   ├── static/
│   ├── requirements.txt
│   └── cnn8grps_rad1_model.h5
│
├── translate-master/
│   ├── src/
│   ├── package.json
│   ├── angular.json
│   └── firebase.json
│
├── sign-language-app/
│
├── sign-language-dashboard/
│
├── .gitignore
└── README.md
```

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/livinc888/Real-time-sign-language.git
cd Real-time-sign-language
```

---

## Backend Setup

```bash
cd text-gin

python -m venv venv

venv\Scripts\activate

pip install -r requirements.txt

python app.py
```

---

## Angular Web Setup

```bash
cd translate-master

npm install

ng serve
```

---

## 📷 Output

- Detects hand gestures using webcam.
- Recognizes sign language in real time.
- Converts gestures into readable text.
- Displays translated output instantly.

---

## 📁 Repository Modules

| Folder | Description |
|---------|-------------|
| text-gin | Flask backend with Deep Learning model |
| translate-master | Angular web application |
| sign-language-app | Mobile application |
| sign-language-dashboard | Dashboard module |

---

## 👨‍💻 Author

**Livin Prajith VL**

GitHub: https://github.com/livinc888

---

## ⭐ Support

If you found this project useful, please consider giving it a ⭐ on GitHub.
