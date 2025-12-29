# 📊 Crypto Dashboard – Full Stack Application
## Project Overview

This project is a **full-stack Crypto Dashboard** built using **Django (Backend)** and **React (Frontend)**. The backend securely wraps the **CoinGecko API**, applies caching to handle rate limits, and exposes REST APIs. The frontend consumes only these backend APIs to display cryptocurrency price history, trading volume charts, and top gainers and losers in a responsive UI.

---

## 🛠 Tech Stack

* **Backend:** Django, Python
* **Frontend:** React, Axios, Recharts
* **Database:** Django default SQLite
* **API:** CoinGecko (wrapped by Django)

---

## ✨ Features

* Historical price & volume charts (7 / 14 / 30 days)
* Top Gainer & Top Loser (24h change)
* Backend API caching to prevent rate-limit issues
* Error handling & loading states
* Fully responsive UI
* Clean separation of frontend and backend

---

## 📂 Project Structure

```
crypto-dashboard/
├── backend/        # Django backend
├── frontend/       # React frontend
└── README.md
```

---

## ⚙️ Backend Setup (Django)

### 1️⃣ Create Virtual Environment

```bash
cd backend
python -m venv venv
source venv/bin/activate   # macOS/Linux
venv\Scripts\activate      # Windows
```

### 2️⃣ Install Dependencies

```bash
pip install -r requirements.txt
```

### 3️⃣ Run Server

```bash
python manage.py runserver
```

### 4️⃣ Backend APIs

* `GET http://localhost:8000/api/market-chart/bitcoin/?days=7`
* `GET http://localhost:8000/api/top-gainer/`
* `GET http://localhost:8000/api/top-loser/`

---

## ⚛️ Frontend Setup (React)

### 1️⃣ Install Dependencies

```bash
cd frontend
npm install
```

### 2️⃣ Start Frontend

```bash
npm start
```

Frontend runs on:

```
http://localhost:3000
```

---

## 🔒 Architecture Rule (Important)

* ❌ Frontend never calls CoinGecko directly
* ✅ All CoinGecko requests go through Django backend
* ✅ Backend caching prevents API rate-limit errors (429)

---

## 📈 Performance & Optimization

* Server-side caching (60 seconds)
* Controlled API refresh interval
* Defensive rendering to avoid runtime crashes

---

