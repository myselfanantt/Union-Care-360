from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List

import models
import schemas
from database import get_db

router = APIRouter(prefix="/api/complaints", tags=["Complaints"])

@router.post("/ingest", response_model=schemas.ComplaintResponse)
def ingest_complaint(complaint: schemas.ComplaintCreate, db: Session = Depends(get_db)):
    # Simple mock NLP/Classification for now
    severity = models.SeverityEnum.medium
    sentiment = "neutral"
    category = "general"
    
    if "urgent" in complaint.title.lower() or "critical" in complaint.title.lower():
        severity = models.SeverityEnum.critical
    
    if "angry" in complaint.description.lower() or "terrible" in complaint.description.lower():
        sentiment = "negative"
        severity = models.SeverityEnum.high
        
    db_complaint = models.Complaint(
        title=complaint.title,
        description=complaint.description,
        channel=complaint.channel,
        customer_id=complaint.customer_id,
        severity=severity,
        sentiment=sentiment,
        category=category,
        status=models.StatusEnum.open
    )
    db.add(db_complaint)
    db.commit()
    db.refresh(db_complaint)
    
    # Auto-generate a system message
    system_msg = models.Message(
        complaint_id=db_complaint.id,
        sender="system",
        text=f"Complaint ingested via {complaint.channel}. AI auto-classified as {severity.value} priority."
    )
    db.add(system_msg)
    db.commit()
    
    return db_complaint

@router.get("/", response_model=List[schemas.ComplaintResponse])
def get_complaints(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    complaints = db.query(models.Complaint).order_by(models.Complaint.created_at.desc()).offset(skip).limit(limit).all()
    return complaints

@router.get("/{complaint_id}", response_model=schemas.ComplaintResponse)
def get_complaint(complaint_id: int, db: Session = Depends(get_db)):
    complaint = db.query(models.Complaint).filter(models.Complaint.id == complaint_id).first()
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")
    return complaint

@router.post("/{complaint_id}/generate-response")
def generate_response(complaint_id: int, db: Session = Depends(get_db)):
    complaint = db.query(models.Complaint).filter(models.Complaint.id == complaint_id).first()
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint not found")
        
    import ai_pipeline
    draft = ai_pipeline.generate_draft_response(complaint.description, complaint.category)
    
    return {"draft_response": draft}

