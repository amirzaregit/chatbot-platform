from pathlib import Path

import numpy as np
from sentence_transformers import SentenceTransformer
from faiss import IndexFlatL2, write_index


# Path configuration
# Centralized here to keep data locations explicit and reproducible
BASE_DIR = Path(__file__).resolve().parent.parent  # backend/
RAW_PATH = BASE_DIR / "data/raw/chunks_en.txt"
EMBED_PATH = BASE_DIR / "data/processed/embeddings.npy"
INDEX_PATH = BASE_DIR / "data/processed/faiss_index.bin"


# Load and preprocess raw text chunks
# Each chunk is separated by a blank line
with RAW_PATH.open("r") as f:
    content = f.read()
    chunks = content.split("\n\n")


# Generate vector embeddings using a sentence transformer
# Model chosen for high-quality semantic retrieval
model = SentenceTransformer("BAAI/bge-large-en-v1.5")
embeddings = model.encode(chunks)

embedding_dimension = embeddings.shape[1]


# Build FAISS index for efficient similarity search
# Using L2 distance for dense vector retrieval
index = IndexFlatL2(embedding_dimension)
index.add(np.array(embeddings))


# Persist embeddings and index for later reuse
np.save(EMBED_PATH, embeddings)
write_index(index, str(INDEX_PATH))
