from reportlab.platypus import (
    SimpleDocTemplate,
    Paragraph,
    Spacer,
    Table,
    TableStyle,
    Image
)
from reportlab.lib import colors
from reportlab.lib.styles import getSampleStyleSheet
from fastapi.responses import FileResponse
from datetime import datetime
from sqlalchemy.orm import Session
from database import engine, SessionLocal, get_db
from models import Prediction, User
from database import Base
from fastapi.responses import FileResponse
from fastapi import FastAPI, UploadFile, File, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi import UploadFile, File
import shutil
from fastapi.staticfiles import StaticFiles
from tensorflow.keras.models import load_model
from PIL import Image as PILImage
import numpy as np
import json
import io
import random
import requests
from passlib.context import CryptContext
from fastapi.responses import FileResponse
from reportlab.pdfgen import canvas
import requests
from fastapi import HTTPException
from fastapi import Query
from pydantic import BaseModel
import os
import smtplib
from dotenv import load_dotenv
from email.mime.text import MIMEText
from email.mime.multipart import MIMEMultipart
from database import engine
from models import Base
from sqlalchemy import text

load_dotenv()
EMAIL = os.getenv("EMAIL")
EMAIL_PASSWORD = os.getenv("EMAIL_PASSWORD")

EMAIL = os.getenv("EMAIL")
EMAIL_PASSWORD = os.getenv("EMAIL_PASSWORD")

# OTP Store
otp_store = {}
class YieldInput(BaseModel):
    crop: str
    area: float
    rainfall: float
    temperature: float
    fertilizer_use: str
class FertilizerInput(BaseModel):
    crop: str
    nitrogen: int
    phosphorus: int
    potassium: int
    moisture: int
class CropInput(BaseModel):
    nitrogen: int
    phosphorus: int
    potassium: int
    ph: float
    temperature: float
    rainfall: float
    soil: str
    
app = FastAPI()
Base.metadata.create_all(bind=engine)
API_KEY = "9a3d670e94e895c6e04f9c8ea95cf567"
app.mount("/uploads", StaticFiles(directory="uploads"), name="uploads")
pwd_context = CryptContext(
    schemes=["bcrypt"],
    deprecated="auto"
)
API_KEY = "9a3d670e94e895c6e04f9c8ea95cf567"

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load Model
model = load_model("plant_disease_model.h5")
Base.metadata.create_all(bind=engine)

# Load Class Names
with open("class_names.json", "r") as f:
    class_names = json.load(f)
with open("metrics.json", "r") as f:
    metrics = json.load(f)
    treatments = {
    "Pepper__bell___Bacterial_spot": [
        "Remove infected leaves",
        "Use copper-based fungicide",
        "Avoid overhead irrigation"
    ],

    "Potato___Early_blight": [
        "Apply fungicide",
        "Remove infected foliage",
        "Rotate crops"
    ],

    "Potato___Late_blight": [
        "Use copper fungicide",
        "Avoid excess moisture",
        "Destroy infected plants"
    ],

    "Tomato___Early_blight": [
        "Apply chlorothalonil fungicide",
        "Remove infected leaves",
        "Improve air circulation"
    ],

    "Tomato___Late_blight": [
        "Use preventive fungicides",
        "Avoid wet foliage",
        "Destroy infected plants"
    ]
}

@app.get("/")
def home():
    return {"message": "AI Disease Detection API Running"}
class ChatRequest(BaseModel):
    question: str    

@app.post("/predict")
async def predict(file: UploadFile = File(...)):

    image_bytes = await file.read()

    image = PILImage.open(io.BytesIO(image_bytes))
    image = image.convert("RGB")
    image = image.resize((224, 224))

    img_array = np.array(image) / 255.0
    img_array = np.expand_dims(img_array, axis=0)

    prediction = model.predict(img_array)

    predicted_class = np.argmax(prediction)
    confidence = float(np.max(prediction) * 100)

    disease = class_names[predicted_class]
    crop = disease.split("_")[0]
    severity = round(confidence * 0.9, 2)
    print("Detected Disease:", disease)

    db = SessionLocal()

    new_prediction = Prediction(
    crop=crop,
    disease=disease,
    confidence=round(confidence, 2),
    severity=round(severity, 2)
)

    db.add(new_prediction)
    db.commit()
    db.close()

    return {
    "disease": disease,
    "confidence": round(confidence, 2),
    "severity": severity,
    "train_accuracy": round(
        metrics["train_accuracy"] * 100,
        2
    ),
    "validation_accuracy": round(
        metrics["val_accuracy"] * 100,
        2
    ),
    "treatments": treatments.get(
        disease,
        ["No specific treatment available"]
    )
}
@app.get("/history")
def get_history():

    db = SessionLocal()

    data = db.query(Prediction).all()

    db.close()

    return [
    {
        "id": item.id,
        "crop": item.crop,
        "disease": item.disease,
        "confidence": item.confidence,
        "severity": item.severity,
        "created_at": item.created_at
    }
    for item in data
]
# profile

# Weather    
@app.get("/weather/{city}")
def get_weather(city: str):
    try:
        # Current weather
        url = (
            f"https://api.openweathermap.org/data/2.5/weather"
            f"?q={city}&appid={API_KEY}&units=metric"
        )

        # Forecast API
        forecast_url = (
            f"https://api.openweathermap.org/data/2.5/forecast"
            f"?q={city}&appid={API_KEY}&units=metric"
        )

        response = requests.get(url)
        data = response.json()

        forecast_response = requests.get(forecast_url)
        forecast_data = forecast_response.json()

        # Rain probability
        rain_probability = 0

        try:
            pops = []

            for item in forecast_data["list"][:8]:
                pops.append(item["pop"])

            rain_probability = int(sum(pops) / len(pops) * 100)

        except:
            rain_probability = 0

        return {
            "city": city,
            "temperature": data["main"]["temp"],
            "humidity": data["main"]["humidity"],
            "wind_speed": data["wind"]["speed"],
            "weather": data["weather"][0]["description"],
            "rain_probability": rain_probability,

            "notifications": [
                {
                    "type": "weather",
                    "message": "High temperature expected today"
                },
                {
                    "type": "disease",
                    "message": "Monitor crops for fungal infections"
                },
                {
                    "type": "irrigation",
                    "message": "Increase irrigation frequency"
                }
            ],

            "disease_risk":
                "High"
                if data["main"]["humidity"] > 80
                else "Medium"
                if data["main"]["humidity"] > 60
                else "Low",

            "forecast": [
                {"day": "Mon", "temp": 38},
                {"day": "Tue", "temp": 37},
                {"day": "Wed", "temp": 39},
                {"day": "Thu", "temp": 40},
                {"day": "Fri", "temp": 36},
                {"day": "Sat", "temp": 35},
                {"day": "Sun", "temp": 37},
            ]
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )
@app.post("/crop-recommendation")
def crop_recommendation(data: CropInput):
    nitrogen = data.nitrogen
    phosphorus = data.phosphorus
    potassium = data.potassium
    ph = data.ph
    temperature = data.temperature
    rainfall = data.rainfall
    soil = data.soil
    
    if rainfall > 200:
        crop = "Rice"
        confidence = 92
        season = "Kharif"
    elif temperature > 30:
        crop = "Cotton"
        confidence = 88
        season = "Summer"
    else:
        crop = "Wheat"
        confidence = 85
        season = "Rabi"
    
    reason = f"""
Recommended because:
Temperature: {temperature}°C
Rainfall: {rainfall} mm
Soil Type: {soil}
Suitable season: {season}
"""    
    return {
    "recommendations": [
        {
            "crop": crop,
            "confidence": confidence,
            "yield": "6.5 ton/hectare",
            "market_price": "₹2400/quintal"
        },
        {
            "crop": "Maize",
            "confidence": confidence - 5,
            "yield": "5.2 ton/hectare",
            "market_price": "₹2100/quintal"
        },
        {
            "crop": "Sugarcane",
            "confidence": confidence - 10,
            "yield": "75 ton/hectare",
            "market_price": "₹350/quintal"
        }
    ],
    "season": season,
    "soil": soil,
    "reason": reason
}
    #fertilizer
@app.post("/fertilizer")
def fertilizer(data: FertilizerInput):
    health_score = int(
    (data.nitrogen + data.phosphorus + data.potassium) / 3
)

    if data.nitrogen < 80:
        fertilizer_name = "Urea"
        amount = "50 kg/acre"

    elif data.phosphorus < 50:
        fertilizer_name = "DAP"
        amount = "40 kg/acre"

    else:
        fertilizer_name = "MOP"
        amount = "25 kg/acre"
    
    if health_score >= 80:
        soil_status = "Excellent"

    elif health_score >= 60:
        soil_status = "Good"

    elif health_score >= 40:
        soil_status = "Moderate"

    else:
        soil_status = "Poor"
    
    if health_score >= 80:
        risk_level = "Low"
    elif health_score >= 60:
        risk_level = "Medium"
    else:
        risk_level = "High"        

    return {
    "recommendations": [
        {
            "name": fertilizer_name,
            "amount": amount,
            "reason": "Recommended based on soil nutrients"
        },
        {
            "name": "Organic Compost",
            "amount": "20 kg/acre",
            "reason": "Improve soil structure"
        }
    ],
    "schedule": "Apply in 2 splits",
    "soil": soil_status,
    "health_score": health_score,
    "estimated_cost": health_score * 35,
"yield_increase": round(health_score / 10, 1),
"profit": health_score * 120,
"risk_level": risk_level,

"reason": f"{fertilizer_name} recommended because soil nutrient levels indicate deficiency."

}
    #disease-detection 
@app.post("/disease-detection")
def disease_detection():
    return {
        "disease": "Leaf Blight",
        "confidence": 95,
        "treatment": "Apply Copper Oxychloride"
    }
    #Yield = prediction
@app.post("/yield-prediction")
def yield_prediction(data: YieldInput):

    if data.crop == "rice":
        base_yield = 5.5
    elif data.crop == "wheat":
        base_yield = 4.2
    else:
        base_yield = 4.8

    if data.rainfall > 200:
        base_yield += 0.4

    if data.temperature > 35:
        base_yield -= 0.5

    if data.fertilizer_use == "optimal":
        base_yield += 0.3

    confidence = 88

    irrigation = (
        "Low"
        if data.rainfall > 250
        else "Medium"
        if data.rainfall > 150
        else "High"
    )

    health_score = min(
        100,
        int(
            (data.rainfall / 3)
            + (data.temperature * 1.5)
            + (10 if data.fertilizer_use == "optimal" else 0)
        ),
    )

    if health_score >= 80:
        soil_status = "Excellent"
    elif health_score >= 60:
        soil_status = "Good"
    else:
        soil_status = "Poor"

    estimated_income = int(base_yield * data.area * 2500)
    estimated_profit = int(estimated_income * 0.35)

    return {
        "crop": data.crop,
        "predicted_yield": round(base_yield, 2),
        "confidence": confidence,
        "irrigation": irrigation,
        "days_to_harvest": 58,
        "health_score": health_score,
        "soil_status": soil_status,
        "area": data.area,
        "estimated_income": estimated_income,
        "estimated_profit": estimated_profit,
        "recommendation": f"{data.crop.title()} is suitable under current climate conditions.",
        
        "forecast":[
            {"week": "W1", "predicted": round(base_yield - 1.2, 2), "historical": round(base_yield - 1.5, 2)},
            {"week": "W2", "predicted": round(base_yield - 1.0, 2), "historical": round(base_yield - 1.4, 2)},
            {"week": "W3", "predicted": round(base_yield - 0.8, 2), "historical": round(base_yield - 1.2, 2)},
            {"week": "W4", "predicted": round(base_yield - 0.6, 2), "historical": round(base_yield - 1.0, 2)},
            {"week": "W5", "predicted": round(base_yield - 0.4, 2), "historical": round(base_yield - 0.8, 2)},
            {"week": "W6", "predicted": round(base_yield - 0.2, 2), "historical": round(base_yield - 0.6, 2)},
            {"week": "W7", "predicted": round(base_yield - 0.1, 2), "historical": round(base_yield - 0.5, 2)},
            {"week": "W8", "predicted": round(base_yield, 2), "historical": round(base_yield - 0.4, 2)},
        ]
    }
# Report page

   
    #user login 

@app.post("/register")
def register(
    name: str,
    email: str,
    password: str
):

    db = SessionLocal()

    existing_user = db.query(User).filter(
        User.email == email
    ).first()

    if existing_user:
        return {
            "message": "Email already exists"
        }

    hashed_password = pwd_context.hash(password)

    user = User(
        name=name,
        email=email,
        password=hashed_password,
        role="user"
    )

    db.add(user)
    db.commit()
    db.close()

    return {
        "message": "User registered successfully"
    }
@app.post("/login")
def login(
    email: str,
    password: str
):
    db = SessionLocal()

    user = db.query(User).filter(
        User.email == email
    ).first()

    if not user:
        return {"message": "User not found"}

    if not pwd_context.verify(
        password,
        user.password
    ):
        return {"message": "Invalid password"}

    return {
        "message": "Login successful",
        "user": user.name,
        "email": user.email,
        "role": user.role
    }
    
#admin panel
    
@app.get("/users")
def get_users():

    db = SessionLocal()

    users = db.query(User).all()

    db.close()

    return [
        {
            "id": user.id,
            "name": user.name,
            "email": user.email,
            "role": user.role
        }
        for user in users
    ]
    
@app.delete("/delete-user/{user_id}")
def delete_user(user_id: int):

    db = SessionLocal()

    user = db.query(User).filter(
        User.id == user_id
    ).first()

    if not user:
        return {
            "message": "User not found"
        }

    db.delete(user)
    db.commit()
    db.close()

    return {
        "message": "User deleted successfully"
    }    
    
@app.put("/make-admin/{user_id}")
def make_admin(user_id: int):

    db = SessionLocal()

    user = db.query(User).filter(
        User.id == user_id
    ).first()

    if not user:
        return {"message": "User not found"}

    user.role = "admin"

    db.commit()
    db.close()

    return {
        "message": "User promoted to admin"
    }    
    
#change password

@app.put("/change-password")
def change_password(
    email: str,
    old_password: str,
    new_password: str
):
    db = SessionLocal()

    user = db.query(User).filter(
        User.email == email
    ).first()

    if not user:
        return {"message": "User not found"}

    if not pwd_context.verify(
        old_password,
        user.password
    ):
        return {"message": "Old password incorrect"}

    user.password = pwd_context.hash(new_password)

    db.commit()
    db.close()

    return {
        "message": "Password changed successfully"
    }    
    
#upload image
@app.post("/upload-photo/{email}")
async def upload_photo(
    email: str,
    file: UploadFile = File(...)
):
    file_path = f"uploads/{file.filename}"

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    db = SessionLocal()

    user = db.query(User).filter(
        User.email == email
    ).first()

    if not user:
        db.close()
        return {"message": "User not found"}

    photo_url = f"http://127.0.0.1:8000/uploads/{file.filename}"

    user.photo = photo_url

    db.commit()

    db.close()

    return {
        "message": "Photo uploaded successfully",
        "photo_url": photo_url
    }

#Upload photo

@app.get("/profile/{email}")
def get_profile(email: str):

    db = SessionLocal()

    user = db.query(User).filter(
        User.email == email
    ).first()

    if not user:
        return {
            "message": "User not found"
        }

    return {
    "name": user.name,
    "email": user.email,
    "role": user.role,
    "photo": user.photo,
    "phone": user.phone,
    "location": user.location,
    "farm_name": user.farm_name,
    "acres": user.acres,

    "ai_level": user.ai_level,
    "language": user.language,
    "prediction_mode": user.prediction_mode,
}


@app.put("/update-profile/{email}")
def update_profile(
    email: str,
    name: str,
    phone: str,
    location: str,
    farm_name: str,
    acres: str
):
    db = SessionLocal()

    user = db.query(User).filter(
        User.email == email
    ).first()

    if not user:
        return {"message": "User not found"}

    user.name = name
    user.phone = phone
    user.location = location
    user.farm_name = farm_name
    user.acres = acres

    db.commit()
    db.close()

    return {
        "message": "Profile updated successfully"
    }    

from pydantic import BaseModel

class AIPreferenceRequest(BaseModel):
    email: str
    ai_level: str
    language: str
    prediction_mode: str


@app.put("/update-ai-preferences")
def update_ai_preferences(data: AIPreferenceRequest):

    db = SessionLocal()

    user = db.query(User).filter(
        User.email == data.email
    ).first()

    if not user:
        db.close()
        return {
            "message": "User not found"
        }

    user.ai_level = data.ai_level
    user.language = data.language
    user.prediction_mode = data.prediction_mode

    db.commit()
    db.close()

    return {
        "message": "AI Preferences Updated Successfully"
    }
# Dashboard

@app.get("/dashboard")
def dashboard():

    db = SessionLocal()

    total_scans = db.query(Prediction).count()

    db.close()

    return {
        "total_scans": total_scans,
        "active_crops": 8,
        "fields": 24,
        "acres": 312
    }
    
@app.get("/download-report/{email}")
def download_report(
    email: str,
    db: Session = Depends(get_db)
):

    reports = db.query(Prediction).all()

    user = db.query(User).filter(
        User.email == email
    ).first()

    pdf_file = "disease_report.pdf"

    doc = SimpleDocTemplate(pdf_file)

    styles = getSampleStyleSheet()

    elements = []
    logo = Image(
    "logo.png",
    width=80,
    height=80
)

    elements.append(logo)
    elements.append(Spacer(1, 10))
    elements.append(
        Paragraph(
            "<b>AgriSense Smart Agriculture</b>",
            styles["Title"]
        )
    )

    elements.append(
        Paragraph(
            "Disease Detection Report",
            styles["Heading2"]
        )
    )

    elements.append(
        Paragraph(
            f"Generated On: {datetime.now().strftime('%d-%m-%Y %H:%M')}",
            styles["Normal"]
        )
    )
    total_scans = len(reports)

    avg_confidence = 0

    if total_scans > 0:
        avg_confidence = sum(
        report.confidence for report in reports
    ) / total_scans

    elements.append(
    Paragraph(
        f"<b>Total Scans:</b> {total_scans}",
        styles["Normal"]
    )
)

    elements.append(
    Paragraph(
        f"<b>Average Confidence:</b> {avg_confidence:.2f}%",
        styles["Normal"]
    )
)
    elements.append(
        Paragraph(
        f"<b>Farmer Name:</b> {user.name if user else 'N/A'}",
        styles["Normal"]
    )
)

    elements.append(
        Paragraph(
        f"<b>Email:</b> {user.email if user else 'N/A'}",
        styles["Normal"]
    )
)

    elements.append(
        Paragraph(
        f"<b>Farm Name:</b> {user.farm_name if user else 'N/A'}",
        styles["Normal"]
    )
)

    elements.append(
        Paragraph(
        f"<b>Location:</b> {user.location if user else 'N/A'}",
        styles["Normal"]
    )
)
    healthy_count = len([
        r for r in reports
        if "healthy" in r.disease.lower()
    ])

    diseased_count = total_scans - healthy_count

    if reports:
        most_common = max(
            set([r.disease for r in reports]),
            key=lambda x: len(
                [r for r in reports if r.disease == x]
            )
        )

        highest_confidence = max(
            [r.confidence for r in reports]
        )
    else:
        most_common = "N/A"
        highest_confidence = 0

    elements.append(
        Paragraph(
            f"<b>Healthy Plants:</b> {healthy_count}",
            styles["Normal"]
        )
    )

    elements.append(
        Paragraph(
            f"<b>Diseased Plants:</b> {diseased_count}",
            styles["Normal"]
        )
    )

    elements.append(
        Paragraph(
            f"<b>Most Common Disease:</b> {most_common}",
            styles["Normal"]
        )
    )

    elements.append(
        Paragraph(
            f"<b>Highest Confidence:</b> {highest_confidence:.2f}%",
            styles["Normal"]
        )
    )
    elements.append(Spacer(1, 20))

    data = [
        ["Scan ID", "Disease", "Confidence", "Date"]
    ]

    for report in reports:

        disease_name = report.disease.replace("_", " ")

        data.append([
            str(report.id),
            disease_name,
            f"{report.confidence:.2f}%",
            str(report.created_at)
    ])

    print(data)

    table = Table(data)
    table.setStyle(
        TableStyle([
            ("BACKGROUND", (0, 0), (-1, 0), colors.green),
            ("TEXTCOLOR", (0, 0), (-1, 0), colors.white),
            ("GRID", (0, 0), (-1, -1), 1, colors.black),
            ("FONTNAME", (0, 0), (-1, 0), "Helvetica-Bold"),
            ("BACKGROUND", (0, 1), (-1, -1), colors.beige),
        ])
    )

    elements.append(table)

    doc.build(elements)

    return FileResponse(
        pdf_file,
        media_type="application/pdf",
        filename="AgriSense_Report.pdf"
    )
    

    
@app.post("/ai-chat")
async def ai_chat(data: ChatRequest):

    question = data.question.lower()

    if "early blight" in question:
        return {
            "answer": "Apply Mancozeb or Chlorothalonil every 7-10 days and remove infected leaves."
        }

    elif "yellow leaves" in question:
        return {
            "answer": "Yellow leaves may indicate nitrogen deficiency, overwatering or disease infection."
        }

    elif "rice fertilizer" in question:
        return {
            "answer": "For rice, use NPK fertilizer with balanced nitrogen, phosphorus and potassium."
        }

    else:
        return {
            "answer": "Sorry, I don't have information about that disease yet."
        }    
        
@app.get("/market-prices")
def market_prices():
    return [
        {
            "crop": "Wheat",
            "price": 2450,
            "change": 3.2
        },
        {
            "crop": "Rice",
            "price": 3200,
            "change": 1.8
        },
        {
            "crop": "Cotton",
            "price": 6800,
            "change": -0.9
        }
    ]        
    
# support

def send_email(name, email, issue_type, message):

    msg = MIMEMultipart()

    msg["From"] = EMAIL
    msg["To"] = EMAIL
    msg["Subject"] = f"New Support Request - {issue_type}"

    body = f"""
Name: {name}

Email: {email}

Issue Type: {issue_type}

Message:

{message}
"""

    msg.attach(MIMEText(body, "plain"))

    server = smtplib.SMTP("smtp.gmail.com", 587)
    server.starttls()
    server.login(EMAIL, EMAIL_PASSWORD)

    server.send_message(msg)

    server.quit()
    
class SupportRequest(BaseModel):
    name: str
    email: str
    issue_type: str
    message: str
    
class ProfileUpdate(BaseModel):
    name: str
    email: str
    profileImage: str = ""
    theme: str = "light"
    
class ForgotPasswordRequest(BaseModel):
    email: str


@app.post("/forgot-password")
def forgot_password(data: ForgotPasswordRequest):

    db = SessionLocal()

    user = db.query(User).filter(
        User.email == data.email
    ).first()

    if not user:
        db.close()
        return {
            "message": "User not found"
        }

    otp = str(random.randint(100000, 999999))

    otp_store[data.email] = otp

    msg = MIMEMultipart()
    msg["From"] = EMAIL
    msg["To"] = data.email
    msg["Subject"] = "Password Reset OTP"

    body = f"""
Hello {user.name},

Your OTP is:

{otp}

This OTP is valid for 10 minutes.
"""

    msg.attach(MIMEText(body, "plain"))

    server = smtplib.SMTP("smtp.gmail.com", 587)
    server.starttls()
    server.login(EMAIL, EMAIL_PASSWORD)
    server.send_message(msg)
    server.quit()

    db.close()

    return {
        "message": "OTP sent successfully"
    }    

class ResetPasswordRequest(BaseModel):
    email: str
    otp: str
    new_password: str


@app.post("/reset-password")
def reset_password(data: ResetPasswordRequest):

    if data.email not in otp_store:
        return {
            "message": "OTP expired"
        }

    if otp_store[data.email] != data.otp:
        return {
            "message": "Invalid OTP"
        }

    db = SessionLocal()

    user = db.query(User).filter(
        User.email == data.email
    ).first()

    if not user:
        db.close()
        return {
            "message": "User not found"
        }

    user.password = pwd_context.hash(data.new_password)

    db.commit()
    db.close()

    del otp_store[data.email]

    return {
        "message": "Password changed successfully"
    }       
@app.post("/report-issue")
def report_issue(data: SupportRequest):

    try:
        send_email(
            data.name,
            data.email,
            data.issue_type,
            data.message
        )

        return {
            "message": "Issue submitted successfully"
        }

    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=str(e)
        )   
        
        
from sqlalchemy import text

@app.get("/fix-db")
def fix_db():
    db = SessionLocal()

    try:
        db.execute(text("ALTER TABLE users ADD COLUMN ai_level TEXT DEFAULT 'Basic'"))
    except:
        pass

    try:
        db.execute(text("ALTER TABLE users ADD COLUMN language TEXT DEFAULT 'English'"))
    except:
        pass

    try:
        db.execute(text("ALTER TABLE users ADD COLUMN prediction_mode TEXT DEFAULT 'Balanced'"))
    except:
        pass

    db.commit()
    db.close()

    return {"message": "Database Updated Successfully"}        