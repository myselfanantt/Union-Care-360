from pydantic import BaseModel
from typing import Optional, List
from datetime import datetime
from models import SeverityEnum, StatusEnum

# Messages
class MessageBase(BaseModel):
    sender: str
    text: str

class MessageCreate(MessageBase):
    pass

class MessageResponse(MessageBase):
    id: int
    complaint_id: int
    timestamp: datetime

    class Config:
        from_attributes = True

# Complaints
class ComplaintBase(BaseModel):
    title: str
    description: str
    channel: str
    customer_id: str

class ComplaintCreate(ComplaintBase):
    pass

class ComplaintResponse(ComplaintBase):
    id: int
    severity: Optional[SeverityEnum] = None
    sentiment: Optional[str] = None
    category: Optional[str] = None
    status: StatusEnum
    created_at: datetime
    sla_deadline: Optional[datetime] = None
    assignee_id: Optional[int] = None
    messages: List[MessageResponse] = []

    class Config:
        from_attributes = True

# Users
class UserBase(BaseModel):
    name: str
    email: str
    role: str

class UserCreate(UserBase):
    pass

class UserResponse(UserBase):
    id: int

    class Config:
        from_attributes = True

# Customers
class CustomerBase(BaseModel):
    customer_id: str
    name: str
    email: str
    phone: Optional[str] = None
    location: Optional[str] = None
    segment: str = "standard"

class CustomerCreate(CustomerBase):
    pass

class CustomerResponse(CustomerBase):
    id: int
    created_at: datetime

    class Config:
        from_attributes = True
