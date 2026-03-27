# Unified Customer Complaint Communication Dashboard (Gen-AI Powered) 🚀

A centralized, full-stack AI platform designed to aggregate, process, analyze, and manage customer complaints across multiple channels (Email, Chat, Social, Web) using Advanced NLP and Generative AI.

## 🎯 Project Objective
To eliminate siloed customer support channels and reduce response times by implementing an intelligent Gen-AI pipeline that auto-classifies, routes, and drafts responses for high-volume customer complaints.

## 🌟 Key Features
- **Multi-Channel Ingestion**: Normalizes customer data from various simulated feeds.
- **AI/NLP Processing Pipeline**: 
  - **Zero-Shot Classification**: Automatically categorizes issues by severity, sentiment, and category.
  - **Entity Extraction**: Identifies product types, dates, and customer details.
  - **Semantic Similarity Detection**: Uses `sentence-transformers` vector embeddings to identify and group duplicate issues.
- **Generative Assistant (Gen-AI)**: Autonomously generates Draft Responses based on complaint context and history.
- **Complaint 360° Dashboard**: Real-time KPI analytics, SLA tracking timers, and glassmorphic UI.

## 🛠️ Tech Stack
- **Frontend**: Next.js (React), Tailwind CSS v4, Framer Motion, Recharts
- **Backend**: FastAPI (Python), SQLAlchemy, WebSockets
- **Database**: SQLite / PostgreSQL
- **AI/ML Base**: sentence-transformers (`all-MiniLM-L6-v2`), scikit-learn (cosine similarity), LLM Mock/OpenAI integration

## 🚀 Getting Started
### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: .\venv\Scripts\activate
pip install -r requirements.txt
python seed.py            # Seed initial mock data
uvicorn main:app --reload # Starts on localhost:8000
```

### Frontend Setup
```bash
cd frontend
npm install
npm run dev               # Starts on localhost:3000
```

## 🏗️ Architecture Diagram
*(See `implementation_plan.md` for detailed Mermaid charts and system flows)*

## 📄 License
This project is open-source and available under the MIT License.
