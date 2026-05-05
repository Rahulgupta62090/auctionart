import express from "express";
import User from "../models/userModel.js";
import Auction from "../models/auctionModel.js";

const seed = express.Router();

const sampleAuctions = [
  {
    title: "Starry Night Dreams",
    description: "A stunning recreation of the classic Starry Night painting with modern touches.",
    imageUrl: "https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=800",
    startingBid: 5000,
    currentBid: 7500,
    endDate: new Date(Date.now() + 2 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Modern Abstract Wonder",
    description: "Contemporary art piece featuring vibrant colors and bold shapes.",
    imageUrl: "https://images.unsplash.com/photo-1552820728-8ac41f1ce891?w=800",
    startingBid: 3000,
    currentBid: 4500,
    endDate: new Date(Date.now() + 1.5 * 24 * 60 * 60 * 1000),
  },
  {
    title: "Renaissance Portrait",
    description: "Elegant oil painting in classical Renaissance style.",
    imageUrl: "https://images.unsplash.com/photo-1579783902614-e3fb5141b0cb?w=800",
    startingBid: 8000,
    currentBid: 12000,
    endDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
  }
];

seed.get("/", async (req, res) => {
  try {
    await User.deleteMany({});
    await Auction.deleteMany({});
    
    const createdAuctions = await Auction.insertMany(sampleAuctions);
    
    res.send({ 
      message: "Database seeded successfully",
      auctions: createdAuctions,
      count: createdAuctions.length
    });
  } catch (error) {
    console.error("Seed error:", error);
    res.status(500).send({ message: "Error seeding database", error: error.message });
  }
});

export default seed;
