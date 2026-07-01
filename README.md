# 🌱 AgriSense - Smart Agriculture Platform

AgriSense is an AI-powered Smart Agriculture Platform designed to help farmers improve crop health, increase yield, and make data-driven farming decisions using Artificial Intelligence, Machine Learning, and Modern Web Technologies.

---

## 🚀 Features

### 🌿 Disease Detection

* Upload crop or leaf images
* AI-powered disease prediction
* Confidence score analysis
* Disease severity detection
* Treatment recommendations
* Download PDF reports

### 🌾 Crop Recommendation

* Recommend suitable crops based on:

  * Nitrogen (N)
  * Phosphorus (P)
  * Potassium (K)
  * Temperature
  * Humidity
  * Rainfall
  * Soil pH

### 🧪 Fertilizer Recommendation

* Suggest fertilizers based on soil nutrients
* Improve crop growth and productivity

### 📈 Yield Prediction

* Predict crop yield using historical and environmental data
* Support farm planning and management

### 🌦 Weather Monitoring

* Real-time weather information
* Temperature
* Humidity
* Wind Speed
* Farming insights

### 🤖 AI Support Assistant

* Ask farming-related questions
* Disease information
* Treatment guidance
* Crop management support

### 👤 User Management

* User Registration & Login
* Profile Management
* Settings Page
* Theme Support (Light/Dark Mode)

### 📊 Dashboard Analytics

* Total Scans
* Healthy Crops
* Active Fields
* Weather Statistics
* Yield Insights

---

## 🏗 Tech Stack

### Frontend

* Next.js
* React.js
* TypeScript
* Tailwind CSS
* Lucide Icons

### Backend

* FastAPI
* Python
* REST APIs

### Machine Learning

* TensorFlow
* Keras
* CNN (Convolutional Neural Network)
* PlantVillage Dataset

### Database

* PostgreSQL

---

## 🧠 Disease Detection Model

The disease detection system uses a Convolutional Neural Network (CNN) trained on the PlantVillage Dataset.

### Model Architecture

* Conv2D (32 Filters)
* MaxPooling2D
* Conv2D (64 Filters)
* MaxPooling2D
* Conv2D (128 Filters)
* MaxPooling2D
* Flatten
* Dense (128)
* Softmax Output Layer

### Training Details

* Image Size: 224 × 224
* Batch Size: 32
* Optimizer: Adam
* Loss Function: Categorical Crossentropy
* Validation Split: 20%

---

## 📂 Project Structure

```text
app/
├── dashboard
├── disease-detection
├── crop-recommendation
├── fertilizer-guide
├── yield-prediction
├── reports
├── profile
├── support
├── settings

backend/
├── app.py
├── model/
├── routes/
├── services/

components/
├── sidebar
├── dashboard
├── charts
├── ui
```

## ⚙ Installation

### Clone Repository

```bash
git clone https://github.com/your-username/agrisense.git
cd agrisense
```

### Frontend

```bash
npm install
npm run dev
```

### Backend

```bash
pip install -r requirements.txt
uvicorn app:app --reload
```

---

## 📊 Dataset

PlantVillage Dataset

Supported Crops:

* Tomato
* Potato
* Pepper
* Healthy Leaves
* Multiple Disease Categories

---

## 🎯 Future Enhancements

* Real-time Disease Detection
* AI Chatbot using LLM
* Farmer Community
* Multi-language Support
* Satellite Data Integration
* IoT Sensor Integration
* Mobile Application
* Advanced Analytics

---

## 👨‍💻 Author

Rahul Kumar

B.Tech CSE (AI & ML)

Maharishi Markandeshwar University (MMDU)

---

## 📜 License

This project is developed for educational, research, and portfolio purposes.
