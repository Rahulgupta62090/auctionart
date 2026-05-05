# AuctionArt Frontend

🎨 Modern and beautiful React frontend for the AuctionArt auction platform.

## Features

✨ **Beautiful UI** - Modern, responsive design with Tailwind CSS  
🎨 **Demo Artworks** - 8 demo paintings with prices displayed  
🔐 **Authentication** - Login and registration system with JWT  
🎯 **Real-time Bidding** - Place bids on artwork  
📱 **Responsive Design** - Works on mobile, tablet, and desktop  
🚀 **Fast Performance** - Optimized React app  

## Tech Stack

- **React** - UI framework
- **Tailwind CSS** - Styling
- **React Router** - Navigation
- **Axios** - API client
- **Zustand** - State management

## Installation

```bash
npm install
```

## Running the App

```bash
npm start
```

The app will open at http://localhost:3000

## Environment Variables

Create a `.env.local` file:

```
REACT_APP_API_URL=http://localhost:5000/api
```

## Project Structure

```
src/
├── components/
│   ├── Header.jsx
│   ├── Footer.jsx
│   └── AuctionCard.jsx
├── pages/
│   ├── Home.jsx
│   ├── Login.jsx
│   ├── SignUp.jsx
│   └── AuctionDetail.jsx
├── services/
│   └── api.js
├── store/
│   └── authStore.js
├── App.js
└── index.css
```

## Pages

- **Home** - Display 8 demo paintings with bidding info
- **Auctions** - List of all current auctions
- **Login** - User authentication
- **SignUp** - New user registration
- **Auction Detail** - Detailed view and bidding interface

## Demo Account

Email: demo@test.com  
Password: 123456

## API Endpoints Used

- `POST /api/users/signin` - Login
- `POST /api/users/signup` - Register
- `GET /api/auctions` - Get all auctions
- `GET /api/auctions/:id` - Get specific auction
- `POST /api/auctions/:id/bids` - Place a bid

## Build for Production

```bash
npm run build
```
