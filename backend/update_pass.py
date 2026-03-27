from database import SessionLocal
import models
from routers.auth import get_password_hash

def update_agent_password():
    db = SessionLocal()
    agent = db.query(models.User).filter(models.User.email == "alice@support.com").first()
    if agent:
        agent.password_hash = get_password_hash("password")
        db.commit()
        print("Updated Alice's password hash.")
    else:
        print("Agent not found.")

if __name__ == "__main__":
    update_agent_password()
