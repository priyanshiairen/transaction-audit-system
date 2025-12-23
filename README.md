🏦 Real-time Transaction & Audit Log System
📌 Overview
A simple peer-to-peer fund transfer system with atomic transactions and an immutable audit log.
Built using Flask (backend), SQLite (database), and React (frontend).

⚙️ Tech Stack
Backend: Flask, SQLAlchemy, Flask-CORS
Database: SQLite
Frontend: React

▶️ How to Run

Backend
cd backend
source venv/bin/activate
pip install flask flask_sqlalchemy flask_cors
python app.py
Runs on http://127.0.0.1:5000

Frontend
cd frontend
npm install
npm start
Runs on http://localhost:3000

🔐 APIs
POST /transfer
Transfers money between users using a DB transaction.
{
  "sender_id": 1,
  "receiver_id": 2,
  "amount": 100
}
GET /transactions/<user_id>
Fetches transaction history (audit log) for a user.

🗄️ Database
users: id, name, balance
transactions: sender_id, receiver_id, amount, timestamp, status
📌 Transaction records are immutable.

🖥️ Features
Fund transfer form
Real-time transaction history update
Error handling for insufficient balance

🤖 AI Tool Usage 
AI-Assisted Tasks
Generated backend API structure and database models
Assisted with Flask 3.x compatibility and CORS setup
Generated React frontend boilerplate
Helped debug environment and runtime errors
Effectiveness Score
4 / 5 – AI saved significant time in boilerplate and debugging, with minor manual fixes required.