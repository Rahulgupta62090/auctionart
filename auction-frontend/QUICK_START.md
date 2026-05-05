# 🚀 AuctionArt - Quick Start Guide

## Step 1: Start the Backend
```bash
# Terminal 1
cd auction-backend
npm start
# Runs on http://localhost:5000
```

## Step 2: Start the Frontend
```bash
# Terminal 2
cd auction-frontend
npm start
# Opens at http://localhost:3000
```

## Step 3: Access the Application
Open your browser and go to: **http://localhost:3000**

## ✨ Features to Try

### 1. Browse Home Page
- See 8 beautiful demo paintings
- Check prices and bid counts
- View artist information

### 2. Test Login
- Click "Login" button
- Use demo account:
  - Email: `demo@test.com`
  - Password: `123456`

### 3. Sign Up
- Click "Sign Up" button
- Fill in your details
- Create a new account

### 4. View Auction Details
- Click "View Details" on any painting
- See full artwork details
- Check bid history
- Place a bid (requires login)

### 5. Responsive Design
- Resize browser window
- Test on mobile view
- Navigation adapts automatically

## 📂 Project Structure

```
Auction/
├── auction-backend/          # Backend (Express.js)
│   ├── index.js
│   ├── package.json
│   └── base/
│       ├── models/
│       ├── routes/
│       ├── controllers/
│       └── ...
│
└── auction-frontend/         # Frontend (React)
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   ├── services/
    │   ├── store/
    │   └── App.js
    ├── package.json
    └── .env.local
```

## 🔑 Key Pages

| Page | URL | Purpose |
|------|-----|---------|
| Home | `/` | Browse auctions |
| Login | `/login` | User authentication |
| Sign Up | `/signup` | New user registration |
| Auction Detail | `/auction/:id` | View & bid on artwork |

## 🎨 Demo Paintings

| # | Title | Price | Bids |
|----|-------|-------|------|
| 1 | Starry Night Dreams | $7,500 | 12 |
| 2 | Abstract Harmony | $4,200 | 8 |
| 3 | Ocean Sunset | $3,800 | 6 |
| 4 | Urban Lights | $5,600 | 15 |
| 5 | Mountain Serenity | $4,900 | 10 |
| 6 | Floral Elegance | $3,200 | 7 |
| 7 | Digital Dreams | $2,800 | 5 |
| 8 | Classical Beauty | $8,500 | 20 |

## 🎯 Authentication Flow

```
┌─────────────────────────────────────────┐
│  User Visits Website                    │
└────────────────┬────────────────────────┘
                 │
        ┌────────┴────────┐
        │                 │
    ┌───▼──┐          ┌──▼──┐
    │Login │          │Sign │
    │      │          │ Up  │
    └───┬──┘          └──┬──┘
        │                │
        └────────┬───────┘
                 │
        ┌────────▼─────────┐
        │Backend Validates │
        │  Returns Token   │
        └────────┬─────────┘
                 │
        ┌────────▼──────────┐
        │Token Stored in    │
        │  localStorage     │
        └────────┬──────────┘
                 │
        ┌────────▼──────────┐
        │Can Bid & Browse   │
        │Protected Pages    │
        └───────────────────┘
```

## 🔧 Troubleshooting

### Frontend won't start
```bash
# Clear npm cache
npm cache clean --force

# Reinstall dependencies
rm -rf node_modules package-lock.json
npm install

# Start again
npm start
```

### Backend connection error
- Check if backend is running on port 5000
- Verify `.env.local` has correct API URL
- Check browser console for network errors

### Images not loading
- App uses placeholder images from Unsplash
- May be blocked in some networks
- Replace with local images if needed

### Port already in use
```bash
# Kill process on port 3000 (frontend)
lsof -ti:3000 | xargs kill -9

# Kill process on port 5000 (backend)
lsof -ti:5000 | xargs kill -9
```

## 💻 Available Scripts

### Frontend
```bash
npm start       # Start development server
npm run build   # Build for production
npm run test    # Run tests
npm run eject   # Eject from CRA (not reversible!)
```

### Backend
```bash
npm start       # Start with nodemon (auto-reload)
npm test        # Run tests (if configured)
```

## 🎨 Customization

### Change Color Scheme
Edit `tailwind.config.js`:
```javascript
theme: {
  extend: {
    colors: {
      primary: '#YOUR_COLOR',
      secondary: '#YOUR_COLOR',
    },
  },
}
```

### Add More Demo Paintings
Edit `src/pages/Home.jsx` and add to `DEMO_AUCTIONS` array

### Update API Endpoint
Edit `.env.local`:
```
REACT_APP_API_URL=http://your-api-url/api
```

## 📚 Documentation Files

- `README.md` - Project overview
- `SETUP_GUIDE.md` - Detailed setup guide
- `QUICK_START.md` - This file

## 🚢 Deployment

### Build
```bash
npm run build
```

### Deploy to Vercel
```bash
npm install -g vercel
vercel
```

### Deploy to Netlify
Connect your GitHub repo to Netlify for automatic deployments

## 📞 Support

For issues or questions:
1. Check the documentation
2. Review React documentation
3. Check console for error messages
4. Verify backend is running

---

**Happy Bidding! 🎨✨**
