# FairLens — AI Hiring Bias Auditor
### Google Solution Challenge 2026

Detect and eliminate AI hiring bias in minutes using Gemini AI.

---

## 🚀 Quick Start

```bash
# 1. Clone and install everything
git clone <your-repo>
cd fairlens
npm run install:all

# 2. Set up environment
cp server/.env.example server/.env
# Add your GEMINI_API_KEY in server/.env

# 3. Run both frontend + backend
npm run dev
```

Frontend: http://localhost:5173  
Backend API: http://localhost:5000

---

## 📁 Project Structure

```
fairlens/
├── client/                  # React + Vite frontend
│   └── src/
│       ├── pages/           # 8 app screens
│       ├── components/      # Reusable UI components
│       ├── context/         # Global state (AuditContext)
│       ├── hooks/           # useBiasAudit, useCSVParser
│       └── services/        # API calls (axios)
├── server/                  # Node.js + Express backend
│   ├── routes/              # API route definitions
│   ├── controllers/         # Request handlers
│   ├── services/            # Core logic
│   │   ├── biasDetection.js     # Statistical bias engine
│   │   ├── fairnessCorrection.js # Fix biased decisions
│   │   └── geminiService.js     # Gemini AI integration
│   └── middleware/          # Multer upload, error handler
└── package.json             # Root: runs both with concurrently
```

---

## 🔑 Environment Variables

```env
PORT=5000
GEMINI_API_KEY=your_key_here
```

Get free Gemini API key: https://aistudio.google.com

---

## 🧪 Demo Flow (for hackathon video)

1. **Home** → See the problem stats
2. **Upload** → Load sample biased dataset (100 resumes)
3. **Audit** → Run bias audit → watch Gemini AI analyze
4. **Results** → See 71% bias score, charts, flagged resumes
5. **Fix** → Apply correction → bias drops to 12%
6. **Compare** → Before vs after side-by-side
7. **Export** → Download corrected CSV

---

## 👥 Team FairLens
Built for Google Solution Challenge 2026 — Unbiased AI Decision track
