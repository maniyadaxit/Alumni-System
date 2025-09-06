# Alumni Syste

# 🎓 Alumni Management System

This is an Alumni Project built with the MERN Stack (MongoDB, Express.js, React, Node.js).
Its purpose is to connect past and current students on a single platform, enabling networking and sharing of updates.

**Author : Daxit Maniya**

## 🚀 Features

- 🔐 User Authentication (Login / Signup with JWT)
- 👨‍🎓 Alumni & Student Profiles
- 📰 News & Events posting
- 💬 Alumni-Student Interaction (Messaging / Comments)
- 📊 Dashboard for Admin to manage users & events
- 🔎 Search & Filter functionality

---

## 🛠 Tech Stack

- **Frontend:** React.js, Redux, Tailwind CSS / Bootstrap
- **Backend:** Node.js, Express.js
- **Database:** MongoDB (Mongoose)
- **Authentication:** JWT + bcrypt

---

## 📂 Folder Structure

Alumni/
│── client/ # React Frontend
│── server/ # Express Backend
│── models/ # MongoDB Models
│── routes/ # Express Routes
│── controllers/ # Business Logic
│── config/ # Database & JWT Config
│── README.md # Project Documentation

yaml
Copy code

---

## ⚙️ Installation & Setup

1. **Clone the repo**
   ```bash
   git clone https://github.com/username/Alumni.git
   cd Alumni
   Backend Setup
   ```

bash
Copy code
cd server
npm install
npm start
Frontend Setup

bash
Copy code
cd client
npm install
npm start
Environment Variables

Create .env file in server/ with:

ini
Copy code
MONGO_URI=your_mongo_connection
JWT_SECRET=your_secret_key
PORT=5000
