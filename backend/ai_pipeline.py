from sentence_transformers import SentenceTransformer
from sklearn.metrics.pairwise import cosine_similarity
import numpy as np

# Load a local model for generating embeddings
try:
    # Use a small model for fast execution
    model = SentenceTransformer('all-MiniLM-L6-v2') 
except Exception as e:
    print(f"Warning: Could not load SentenceTransformer: {e}")
    model = None

def get_embedding(text: str) -> np.ndarray:
    if model is None:
        return np.zeros((384,))
    return model.encode(text)

def find_similar_complaints(new_text: str, existing_texts: list[str], threshold: float = 0.8) -> list[tuple[int, float]]:
    """
    Returns indices of existing_texts that have high cosine similarity with new_text.
    """
    if model is None or not existing_texts:
        return []
        
    new_embedding = get_embedding(new_text).reshape(1, -1)
    existing_embeddings = model.encode(existing_texts)
    
    similarities = cosine_similarity(new_embedding, existing_embeddings)[0]
    
    results = []
    for idx, score in enumerate(similarities):
        if score >= threshold:
            results.append((idx, score))
            
    # Sort by score descending
    results.sort(key=lambda x: x[1], reverse=True)
    return results

def generate_draft_response(complaint_text: str, category: str) -> str:
    """ Mock Generative AI response generation """
    # In production, this would call OpenAI/Anthropic API
    base = f"Thank you for contacting us regarding the {category} issue you experienced."
    body = "We are deeply sorry for the inconvenience and have escalated this matter to our specialist team. We expect to provide a full resolution within 24-48 hours."
    if "billing" in category.lower():
        body = "We are reviewing your recent charges and will process any necessary refunds within 3-5 business days."
    elif "product" in category.lower():
        body = "Our quality assurance team has been notified. We will arrange a replacement or repair as per our warranty policy."
        
    return f"{base}\n\n{body}\n\nBest Regards,\nCustomer Support Team"
