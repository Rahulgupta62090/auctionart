# AuctionArt 🚀 - Real-Time Auction Platform

[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)
[![Backend](https://img.shields.io/badge/Backend-Node_Express-MongoDB-green.svg)](https://github.com/Rahulgupta62090/auctionart)
[![Frontend](https://img.shields.io/badge/Frontend-React-Tailwind-blue.svg)](https://github.com/Rahulgupta62090/auctionart)

## ✨ Features
- 🏷️ Live auctions with real-time bidding (Socket.io)
- 👤 User authentication & admin panel
- ☁️ Image uploads via Cloudinary
- 📱 Responsive UI with Tailwind CSS
- 🔐 JWT auth with Zustand state management
- 💾 MongoDB database with Mongoose
- 📈 Bid history & auction details

## 🛠️ Tech Stack
| Backend | Frontend | Database | Other |
|---------|----------|----------|-------|
| Node.js | React 18 | MongoDB | Socket.io |
| Express | Tailwind CSS | Mongoose | Zustand |
| JWT | Axios | | Cloudinary |
| bcrypt | React Router | | Vercel deploy |

## 🚀 Quick Start

### Backend (auction-backend/)
```bash
cd auction-backend
npm install
# Copy .env.example to .env, add MONGODB_URI, JWT_SECRET, CLOUDINARY creds
npm start  # or node index.js
```
Port: 5000

### Frontend (auction-frontend/)
```bash
cd auction-frontend
npm install
npm start
```
Port: 3000

## .env Setup
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...
```

## 📁 Structure
```
Auction/
├── auction-backend/     # Express API + Socket server
├── auction-frontend/    # React app
├── README.md
└── .gitignore
```

## 🔗 Live Demo
Frontend: http://localhost:3000  
Backend API: http://localhost:5000/api

## 🐛 Issues
Report bugs [here](https://github.com/Rahulgupta62090/auctionart/issues)

## 🤝 Contributing
1. Fork repo
2. Create branch
3. PR to main

## 📄 License
MIT License
