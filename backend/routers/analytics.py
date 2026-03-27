from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import func

import models
from database import get_db

router = APIRouter(prefix="/api/analytics", tags=["Analytics"])

@router.get("/")
def get_analytics(db: Session = Depends(get_db)):
    # 1. Complaints by Category
    category_counts = db.query(models.Complaint.category, func.count(models.Complaint.id)).group_by(models.Complaint.category).all()
    categories_dict = [{"name": c[0], "value": c[1]} for c in category_counts]

    # 2. Severity Distribution
    severity_counts = db.query(models.Complaint.severity, func.count(models.Complaint.id)).group_by(models.Complaint.severity).all()
    severities_dict = [{"name": s[0], "value": s[1]} for s in severity_counts]

    # 3. Trends over time (by Day)
    # SQLite logic to group by date
    trends_query = db.query(func.date(models.Complaint.created_at).label("date"), func.count(models.Complaint.id).label("count")).group_by("date").order_by("date").all()
    trends_list = [{"date": str(t[0]), "count": t[1]} for t in trends_query]

    # 4. Status counts
    open_count = db.query(models.Complaint).filter(models.Complaint.status == models.StatusEnum.open).count()
    resolved_count = db.query(models.Complaint).filter(models.Complaint.status == models.StatusEnum.resolved).count()
    total_count = db.query(models.Complaint).count()

    return {
        "categories": categories_dict,
        "severities": severities_dict,
        "trends": trends_list,
        "kpis": {
            "total": total_count,
            "open": open_count,
            "resolved": resolved_count
        }
    }
