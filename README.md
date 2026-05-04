# 💊 VoiceRx — AI Medication Assistant

> Turning prescriptions into voice explanations for 300M+ low-literacy patients in India.

![Python](https://img.shields.io/badge/Python-3.11-blue) ![FastAPI](https://img.shields.io/badge/FastAPI-0.115-green) ![React](https://img.shields.io/badge/React-18-61DAFB) ![Groq](https://img.shields.io/badge/Groq-LLaMA3-orange) ![License](https://img.shields.io/badge/License-MIT-yellow)

---

## 🚨 The Problem

300 million Indians are functionally illiterate in health contexts. Every day, patients leave pharmacies with prescriptions they cannot read. They take the wrong dose, skip medicines, or stop treatment early — not because they don't care, but because nobody explained it to them in their language.

**Medication non-adherence causes over 125,000 deaths per year in developing countries.**

---

## ✅ The Solution

VoiceRx lets any patient:
1. **Upload a photo** of their prescription (typed or handwritten)
2. **Select their language** — English, Hindi, Marathi, Telugu, or Tamil
3. **Hear a voice explanation** of every medicine — what it is, how to take it, and what to avoid

No app download. No login. Works on any phone with a browser.

---

## 🎥 Demo

> Upload a prescription photo → AI reads it → Explains every medicine → Plays audio in your language

---

## 🛠️ Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React 18 + Vite + Tailwind CSS | User interface |
| Backend | FastAPI + Python 3.11 | API server |
| OCR | Groq LLaMA 4 Scout Vision | Extract text from prescription images |
| LLM | Groq LLaMA 3.3 70B | Explain medicines in plain language |
| TTS | gTTS | Convert explanation to audio |
| Database | SQLite + SQLAlchemy | Request logging |

---

## 🌐 Supported Languages

| Language | Code |
|----------|------|
| English | en |
| Hindi | hi |
| Marathi | mr |
| Telugu | te |
| Tamil | ta |

---

## ⚡ Quick Start

### Prerequisites
- Python 3.11+
- Node.js 18+
- Groq API key (free at [console.groq.com](https://console.groq.com))

### 1. Clone the repository
```bash
git clone https://github.com/ayushButSleepy/VoiceRX.git
cd VoiceRX
```

### 2. Backend setup
```bash
cd backend
pip install -r requirements.txt
```

Create a `.env` file inside `backend/`:
```
GROQ_API_KEY=your_groq_api_key_here
```

Start the backend:
```bash
python -m uvicorn main:app --reload --port 8000
```

### 3. Frontend setup
```bash
cd ../frontend
npm install
npm run dev
```

### 4. Open the app
Visit [http://localhost:5173](http://localhost:5173)

---

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/explain` | Upload prescription image, returns explanation + audio |
| GET | `/audio/{filename}` | Stream generated audio file |
| GET | `/health` | Health check |

---

## 🗺️ Roadmap

- [x] Web app with 5 Indian languages
- [x] Vision-based OCR for handwritten prescriptions
- [x] Voice output via TTS
- [ ] WhatsApp bot integration (no app needed)
- [ ] Drug interaction checker
- [ ] Pharmacist dashboard
- [ ] 10 more regional languages

---

## 💡 Impact Potential

- **300M+** low-literacy patients in India alone
- **Zero** app download required — runs in any browser
- **B2B model** — license to hospital chains, pharmacy networks, NGOs
- **PHC integration** — Primary Health Centers across rural India

---

## 🏆 Hackathon

Built for **Nexforge Hackathon 2025** — AI & Healthcare + Social Impact track.

---

## 📄 License

MIT License — free to use, modify, and distribute.

---

<p align="center">Built with ❤️ to make healthcare accessible for every Indian patient</p>
