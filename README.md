# OUR VOICE, OUR RIGHTS

A government tech project built with **Django REST Framework** (backend) and **React.js + Tailwind CSS** (frontend).  
This project visualizes **district-wise data** for people and funds spent, allowing users to compare and analyze easily.

---

## 🚀 Features

✅ District-wise dashboard (shows total amount spent and people count)  
✅ All districts comparison chart (with Year & Month filters)  
✅ Django REST API backend  
✅ Responsive frontend (React + Tailwind CSS)  
✅ Fallback data if backend not found  
✅ Simple and clean UI  

---

## 🏗️ Tech Stack

| Part | Technology Used |
|------|------------------|
| Frontend | React.js, Tailwind CSS, Recharts |
| Backend | Django, Django REST Framework |
| Database | MySQL / SQLite |
| Hosting | Render (Django) + Netlify (React) |

---

## ⚙️ Setup Steps

### 1️⃣ Backend (Django)

```bash
cd backend
python -m venv venv
venv\Scripts\activate       # (Windows)
pip install -r requirements.txt
python manage.py migrate
python manage.py runserver
