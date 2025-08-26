# Mini Analytics Dashboard (React + Flask)

A standalone, responsive analytics dashboard component that displays trading performance metrics using data served by a lightweight **Flask** API.

## Tech
- Frontend: React + Vite, Recharts, Axios, CSS (no UI template)
- Backend: Flask + flask-cors

## Run Locally

### 1) Server (Flask)
```bash
cd server
python -m venv .venv
# Windows: .venv\Scripts\activate
# macOS/Linux: source .venv/bin/activate
pip install -r requirements.txt
python app.py
# Server at http://localhost:5000
```

### 2) Client (React)
```bash
cd ../client
npm i
# Optional: echo VITE_API_BASE_URL=http://localhost:5000 > .env
npm run dev
# Open http://localhost:5173
```

## Notes
- The API exposes `GET /analytics` returning realistic mock metrics, recent 10 trades, and an equity curve.
- The UI shows color-coded badges, tooltips/hover info, modular metric cards, and charts (equity curve + win-rate gauge).
