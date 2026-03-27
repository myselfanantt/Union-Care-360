from database import SessionLocal, engine, Base
import models
from datetime import datetime, timezone, timedelta

Base.metadata.create_all(bind=engine)

def seed_db():
    db = SessionLocal()
    if db.query(models.Complaint).count() > 0:
        print("Database already seeded.")
        return
        
    now = datetime.now(timezone.utc)
    
    from routers.auth import get_password_hash
    agent = models.User(name="Alice Agent", email="alice@support.com", password_hash=get_password_hash("password"), role="agent")
    db.add(agent)
    
    mock_customers = [
        {"customer_id": "CUST-1001", "name": "John Doe", "email": "john.doe@example.com", "location": "New York, USA", "segment": "premium"},
        {"customer_id": "CUST-1002", "name": "Jane Smith", "email": "jane.smith@example.com", "location": "London, UK", "segment": "standard"},
        {"customer_id": "CUST-9999", "name": "Robert Brown", "email": "robert.b@corporate.com", "location": "San Francisco, USA", "segment": "enterprise"}
    ]
    for c in mock_customers:
        db_cust = models.Customer(**c)
        db.add(db_cust)
    
    db.commit()
    db.refresh(agent)
    
    mock_complaints = [
        {
            "title": "Unexplained charge on my credit card",
            "description": "I see a charge of $49.99 that I did not authorize. Please refund me immediately, this is unacceptable!",
            "channel": "email",
            "customer_id": "CUST-1001",
            "category": "billing",
            "severity": models.SeverityEnum.high,
            "sentiment": "negative",
            "status": models.StatusEnum.open,
            "created_at": now - timedelta(hours=2),
            "sla_deadline": now + timedelta(hours=22),
            "assignee_id": agent.id
        },
        {
            "title": "App crashing on login screen",
            "description": "Every time I try to log in, the app just closes itself. I am using an iPhone 14.",
            "channel": "chat",
            "customer_id": "CUST-1002",
            "category": "technical",
            "severity": models.SeverityEnum.medium,
            "sentiment": "neutral",
            "status": models.StatusEnum.open,
            "created_at": now - timedelta(hours=12),
            "sla_deadline": now + timedelta(hours=12),
            "assignee_id": None
        },
        {
            "title": "URGENT: Entire production system down",
            "description": "Our critical systems have lost connection to your API. We are losing money by the minute. FIX THIS NOW.",
            "channel": "web",
            "customer_id": "CUST-9999",
            "category": "infrastructure",
            "severity": models.SeverityEnum.critical,
            "sentiment": "negative",
            "status": models.StatusEnum.pending,
            "created_at": now - timedelta(minutes=15),
            "sla_deadline": now + timedelta(minutes=45), # 1 hr SLA
            "assignee_id": agent.id
        }
    ]
    
    for c in mock_complaints:
        db_c = models.Complaint(**c)
        db.add(db_c)
        db.commit()
        db.refresh(db_c)
        
        msg = models.Message(
            complaint_id=db_c.id,
            sender="system",
            text=f"AI auto-classified issue as {db_c.category} with {db_c.severity.value} priority."
        )
        db.add(msg)
        
    db.commit()
    print("Seeded database with mock complaints.")

if __name__ == "__main__":
    seed_db()
