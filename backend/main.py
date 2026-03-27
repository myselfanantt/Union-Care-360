from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from database import engine, Base
import models # Ensure all models are loaded before create_all

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="Unified Customer Complaint API",
    description="API for managing customer complaints and AI insights.",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://localhost:4000", "http://127.0.0.1:3000", "http://127.0.0.1:4000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def read_root():
    return {"status": "ok", "message": "Unified Complaint Dashboard API is running."}

from routers import complaints, auth, analytics, customers
app.include_router(complaints.router)
app.include_router(auth.router)
app.include_router(analytics.router)
app.include_router(customers.router)


