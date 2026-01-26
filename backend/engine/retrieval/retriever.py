from pathlib import Path
from typing import List

import numpy as np
from faiss import read_index
from sentence_transformers import SentenceTransformer


class RetrieverEn:
    """
    English-language retriever using dense embeddings and FAISS.

    Designed for semantic search over pre-chunked documents:
    - Loads embeddings and FAISS index from disk
    - Encodes user queries
    - Retrieves top-N most relevant chunks
    """

    _instance = None  # Singleton instance to avoid reloading heavy resources


    # Default data paths (relative to backend root)
    BASE_DIR = Path(__file__).parent.parent
    RAW_PATH = BASE_DIR / "data/raw/chunks_en.txt"
    EMBED_PATH = BASE_DIR / "data/processed/embeddings.npy"
    INDEX_PATH = BASE_DIR / "data/processed/faiss_index.bin"

    def __new__(cls, *args, **kwargs):
        """
        Singleton pattern implementation.

        Ensures the model, embeddings, and FAISS index
        are loaded only once per process.
        """
        if cls._instance is None:
            cls._instance = super().__new__(cls)
        return cls._instance

    def __init__(
        self,
        chunks_file: str = RAW_PATH,
        embeddings_file: str = EMBED_PATH,
        index_file: str = INDEX_PATH,
        model_name: str = "BAAI/bge-large-en-v1.5",
        device: str = "cpu",
    ):
        # Prevent re-initialization when using singleton
        if hasattr(self, "_initialized") and self._initialized:
            return

        self.file_path = Path(chunks_file)
        self.embeddings_file = Path(embeddings_file)
        self.index_file = Path(index_file)
        self.model_name = model_name
        self.device = device

        # Load sentence embedding model
        self.model = SentenceTransformer(
            self.model_name,
            device=self.device,
        )

        # Load precomputed embeddings
        self.embeddings = np.load(self.embeddings_file)

        # Load FAISS index for similarity search
        self.index = read_index(str(self.index_file))

        # Load raw text chunks
        with self.file_path.open("r", encoding="utf-8") as f:
            content = f.read()
            self.chunks: List[str] = content.split("\n\n")

        self._initialized = True

    def get_context(self, query: str, top_n: int = 5) -> str:
        """
        Retrieve the most relevant chunks for a given query.

        Args:
            query: User query or prompt
            top_n: Number of similar chunks to retrieve

        Returns:
            Concatenated text of the top-N matching chunks
        """
        # Encode query into embedding space
        query_embedding = self.model.encode(
            [query.strip()]
        )

        # Perform nearest-neighbor search
        distances, indices = self.index.search(
            np.array(query_embedding),
            top_n,
        )

        # Combine retrieved chunks into a single context string
        return "\n".join(
            [self.chunks[idx] for idx in indices[0]]
        )