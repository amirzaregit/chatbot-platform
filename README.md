# Chatbot Platform

A full-stack AI chat platform with **real-time streaming**, scalable backend services, and a modern frontend built using **Django, DRF, and Next.js**.

> ⚠️ **Note:** This project is **backend-focused**. The frontend is minimal and primarily for demonstration purposes. Please evaluate the backend functionality for professional assessment.

---

## Features

* Real-time streaming chat (SSE)
* RAG (Retrieval-Augmented Generation) support with FAISS and embeddings
* Modular backend architecture with REST APIs
* Extendable frontend built with React, Next.js, and Tailwind CSS
* Easy integration with cloud LLMs (OpenAI, DeepSeek) or local LLMs

---

## Tech Stack

**Backend:**

* Python, Django, Django REST Framework
* FAISS for vector search
* SSE streaming support for chat
* Environment variables managed via `.env`

**Frontend:**

* React, Next.js
* Tailwind CSS for UI
* Content-editable chat input for streaming messages

**Other Tools:**

* Python-dotenv
* Git

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/amirzaregit/chatbot-platform.git
cd chatbot-platform
```

---

### 2. Backend Setup

1. Navigate to the backend folder:

```bash
cd backend
```

2. Install dependencies (preferably in a virtual environment):

```bash
pip install -r requirements.txt
```

3. Create a `.env` file by copying the example:

```bash
cp .env.example .env
```

4. Fill in the required variables in `.env`, such as:

* `DJANGO_SECRET_KEY`
* `ALLOWED_HOSTS`
* `LLM_API_KEY`
* `DATABASE_URL` (if using Postgres or other DB)
* Any other API keys required for LLM or embedding services

5. Run migrations:

```bash
python manage.py migrate
```

6. Start the backend server:

```bash
python manage.py runserver
```

The backend will be available at `http://127.0.0.1:8000`.

---

### 3. Frontend Setup

1. Navigate to the frontend folder:

```bash
cd frontend
```

2. Install dependencies:

```bash
npm install
# or
yarn install
```

3. Create a `.env` file by copying the example:

```bash
cp .env.local.example .env.local
```

4. Fill in the frontend environment variables:

* `NEXT_PUBLIC_API_URL=http://127.0.0.1:8000`
* Any other frontend-specific keys

5. Run the frontend:

```bash
npm run dev
# or
yarn dev
```

The frontend will be available at `http://localhost:3000`.

---

### 4. Using the App

1. Open the frontend in your browser.
2. Start a new chat or continue an existing session.
3. Messages will stream in real-time from the backend.

> If the frontend shows minimal UI or styling issues, it’s intentional. Focus on **backend APIs, streaming logic, and session handling**.

---

## Notes

* This project is **backend-first**. The frontend is functional but not production-ready.
* For local development, make sure both frontend and backend servers are running simultaneously.
* Sessions, messages, and streaming logic are handled entirely by the backend.
* Environment variables are **mandatory** for both backend and frontend to function.

---

## Future Improvements

* Authentication & user accounts
* Persistent chat memory
* Advanced RAG and multi-user support
* Improved frontend UI/UX

---

## License

MIT License

