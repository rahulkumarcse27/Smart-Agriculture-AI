from sqlalchemy import Column, Integer, String, Float, DateTime
from datetime import datetime
from database import Base


class Prediction(Base):
    __tablename__ = "predictions"

    id = Column(Integer, primary_key=True, index=True)
    crop = Column(String)
    disease = Column(String)
    confidence = Column(Float)
    severity = Column(Float)
    created_at = Column(DateTime, default=datetime.utcnow)


class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, nullable=False)
    email = Column(String, unique=True, index=True)
    password = Column(String, nullable=False)
    role = Column(String, default="user")
    photo = Column(String, nullable=True)

    phone = Column(String, nullable=True)
    location = Column(String, nullable=True)
    farm_name = Column(String, nullable=True)
    acres = Column(String, nullable=True)
    
    ai_level = Column(String, default="Basic")
    language = Column(String, default="English")
    prediction_mode = Column(String, default="Balanced")