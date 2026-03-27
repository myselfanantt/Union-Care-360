from sqlalchemy import Column, Integer, String, Enum, DateTime, ForeignKey, Text, Float
from sqlalchemy.orm import relationship
from database import Base
import enum
from datetime import datetime, timezone

class SeverityEnum(str, enum.Enum):
    low = "low"
    medium = "medium"
    high = "high"
    critical = "critical"

class StatusEnum(str, enum.Enum):
    open = "open"
    pending = "pending"
    resolved = "resolved"

class User(Base):
    __tablename__ = "users"
    id = Column(Integer, primary_key=True, index=True)
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    password_hash = Column(String, nullable=True) # Added for JWT Auth
    role = Column(String, default="agent") # admin, agent

    complaints = relationship("Complaint", back_populates="assignee")

class Complaint(Base):
    __tablename__ = "complaints"
    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(String, index=True)
    channel = Column(String, index=True) # email, chat, social
    title = Column(String)
    description = Column(Text)
    severity = Column(Enum(SeverityEnum), default=SeverityEnum.medium)
    sentiment = Column(String) # positive, neutral, negative
    category = Column(String)
    status = Column(Enum(StatusEnum), default=StatusEnum.open)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    sla_deadline = Column(DateTime, nullable=True)
    
    assignee_id = Column(Integer, ForeignKey("users.id"), nullable=True)
    assignee = relationship("User", back_populates="complaints")
    
    messages = relationship("Message", back_populates="complaint")

class Message(Base):
    __tablename__ = "messages"
    id = Column(Integer, primary_key=True, index=True)
    complaint_id = Column(Integer, ForeignKey("complaints.id"))
    sender = Column(String) # customer, system, agent
    text = Column(Text)
    timestamp = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    complaint = relationship("Complaint", back_populates="messages")
    
class Customer(Base):
    __tablename__ = "customers"
    id = Column(Integer, primary_key=True, index=True)
    customer_id = Column(String, unique=True, index=True) # e.g. CUST-1001
    name = Column(String, index=True)
    email = Column(String, unique=True, index=True)
    phone = Column(String, nullable=True)
    location = Column(String, nullable=True)
    segment = Column(String, default="standard") # premium, standard, etc.
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
