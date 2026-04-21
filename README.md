# BiasLens AI - LLM Bias Detection Tool

A full-stack web application for bias detection in LLM responses.

## Stack

- Frontend: React + Vite + Tailwind CSS
- Backend: FastAPI + Groq API + TextBlob
- Charts: Recharts

## Project Structure

- `backend/` - FastAPI backend and Groq integration
- `frontend/` - React UI with input form, results dashboard, and charts

## GitHub-Ready Notes

- Keep your real API key only in `backend/.env`.
- `backend/.env.example` and `frontend/.env.example` are safe setup templates.
- Generated folders like `.venv`, `node_modules`, `dist`, and cache files are ignored by `.gitignore`.

## Fresh Setup

1. Install backend dependencies:
   ```bash
   cd backend
   python -m pip install -r requirements.txt
   ```
2. Create `backend/.env` from `backend/.env.example` and add your real `GROQ_API_KEY`.
3. Start the backend:
   ```bash
   uvicorn app:app --reload --host 0.0.0.0 --port 8000
   ```
   If you see an import error like `cannot import name 'Groq' from 'groq'`, your virtualenv likely has an older `groq` package installed. Reinstall backend dependencies from `backend/requirements.txt`.
4. Open a new terminal and set up the frontend:
   ```bash
   cd frontend
   npm install
   ```
5. Create `frontend/.env` from `frontend/.env.example`.
6. Start the frontend:
   ```bash
   npm run dev -- --host
   ```

Open the Vite URL shown in the terminal.

## Git Initialization

From the project root:

```bash
git init
git add .
git commit -m "Initial commit"
```

If Git tries to stage secrets or generated files, make sure you are running these commands from the project root where `.gitignore` is located.
