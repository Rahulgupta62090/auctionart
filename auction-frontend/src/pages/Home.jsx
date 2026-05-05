import React, { useState, useEffect } from 'react';
import AuctionCard from '../components/AuctionCard';
import { auctionApi } from '../services/api';
import { FaSpinner } from 'react-icons/fa';

// Demo data for paintings
const DEMO_AUCTIONS = [
  {
    _id: '1',
    id: '1',
    title: 'Starry Night Dreams',
    artist: 'Vincent Van Gogh',
    image: 'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=500&h=500&fit=crop',
    startingPrice: 5000,
    currentBid: 7500,
    bidsCount: 12,
    timeLeft: '2 days left',
    status: 'Active',
    description: 'A stunning recreation of the classic Starry Night painting with modern touches.'
  },
  {
    _id: '2',
    id: '2',
    title: 'Abstract Harmony',
    artist: 'Modern Artist',
    image: 'https://images.unsplash.com/photo-1561214115-6d2f1b0c4537?w=500&h=500&fit=crop',
    startingPrice: 3000,
    currentBid: 4200,
    bidsCount: 8,
    timeLeft: '5 days left',
    status: 'Active',
    description: 'Contemporary abstract art with bold colors and dynamic composition.'
  },
  {
    _id: '3',
    id: '3',
    title: 'Ocean Sunset',
    artist: 'Landscape Master',
    image: 'https://images.unsplash.com/photo-1552826881-824e29db153d?w=500&h=500&fit=crop',
    startingPrice: 2500,
    currentBid: 3800,
    bidsCount: 6,
    timeLeft: '3 days left',
    status: 'Active',
    description: 'A breathtaking seascape with vibrant sunset colors.'
  },
  {
    _id: '4',
    id: '4',
    title: 'Urban Lights',
    artist: 'City Artist',
    image: 'https://images.unsplash.com/photo-1561214115-6d2f1b0c4537?w=500&h=500&fit=crop',
    startingPrice: 4000,
    currentBid: 5600,
    bidsCount: 15,
    timeLeft: '1 day left',
    status: 'Active',
    description: 'Captivating urban landscape with neon lights and modern architecture.'
  },
  {
    _id: '5',
    id: '5',
    title: 'Mountain Serenity',
    artist: 'Nature Painter',
    image: 'https://images.unsplash.com/photo-1561214115-6d2f1b0c4537?w=500&h=500&fit=crop',
    startingPrice: 3500,
    currentBid: 4900,
    bidsCount: 10,
    timeLeft: '4 days left',
    status: 'Active',
    description: 'Peaceful mountain landscape with majestic peaks.'
  },
  {
    _id: '6',
    id: '6',
    title: 'Floral Elegance',
    artist: 'Still Life Expert',
    image: 'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=500&h=500&fit=crop',
    startingPrice: 2000,
    currentBid: 3200,
    bidsCount: 7,
    timeLeft: '6 days left',
    status: 'Active',
    description: 'Delicate and elegant floral composition in oil painting.'
  },
  {
    _id: '7',
    id: '7',
    title: 'Digital Dreams',
    artist: 'Digital Artist',
    image: 'https://images.unsplash.com/photo-1552826881-824e29db153d?w=500&h=500&fit=crop',
    startingPrice: 1500,
    currentBid: 2800,
    bidsCount: 5,
    timeLeft: '7 days left',
    status: 'Active',
    description: 'Contemporary digital art with surreal elements.'
  },
  {
    _id: '8',
    id: '8',
    title: 'Classical Beauty',
    artist: 'Renaissance Master',
    image: 'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=500&h=500&fit=crop',
    startingPrice: 6000,
    currentBid: 8500,
    bidsCount: 20,
    timeLeft: '1 day left',
    status: 'Active',
    description: 'A masterpiece of classical art and technique.'
  },
];

export default function Home() {
  const [auctions, setAuctions] = useState(DEMO_AUCTIONS);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchAuctions();
  }, []);

  const fetchAuctions = async () => {
    // setLoading(true);
    try {
      const response = await auctionApi.getAllAuctions();
      if (response.data && response.data.length > 0) {
        setAuctions(response.data);
      } else {
        setAuctions(DEMO_AUCTIONS);
      }
    } catch (err) {
      console.log('Using demo data');
      setAuctions(DEMO_AUCTIONS);
    } finally {
      // setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-6">Welcome to AuctionArt</h1>
          <p className="text-xl md:text-2xl mb-8 text-purple-100">
            Discover, bid, and own exceptional artwork from talented artists worldwide
          </p>
          <div className="flex flex-col md:flex-row gap-4 justify-center">
            <button className="bg-white text-purple-600 px-8 py-3 rounded-lg font-bold hover:bg-purple-100 transition">
              Start Bidding
            </button>
            <button className="border-2 border-white px-8 py-3 rounded-lg font-bold hover:bg-white hover:text-purple-600 transition">
              Learn More
            </button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-16">
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <div className="text-4xl mb-4">🎨</div>
            <h3 className="text-xl font-bold mb-2">Curated Collections</h3>
            <p className="text-gray-600">Hand-picked artworks from emerging and established artists.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <div className="text-4xl mb-4">🔒</div>
            <h3 className="text-xl font-bold mb-2">Secure Bidding</h3>
            <p className="text-gray-600">Safe and transparent auction system with verified sellers.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-lg text-center">
            <div className="text-4xl mb-4">🚚</div>
            <h3 className="text-xl font-bold mb-2">Easy Delivery</h3>
            <p className="text-gray-600">Worldwide shipping with insurance and tracking.</p>
          </div>
        </div>
      </section>

      {/* Auctions Grid */}
      <section className="max-w-7xl mx-auto px-4 py-16">
        <h2 className="text-4xl font-bold mb-12 text-center text-gray-800">Current Auctions</h2>
        
        {loading ? (
          <div className="flex justify-center items-center py-12">
            <FaSpinner className="text-4xl text-purple-600 animate-spin" />
          </div>
        ) : error ? (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
            {error}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {auctions.map(auction => (
              <AuctionCard key={auction._id || auction.id} auction={auction} />
            ))}
          </div>
        )}
      </section>

      {/* CTA Section */}
      <section className="bg-gradient-to-r from-purple-600 to-pink-600 text-white py-16 mt-16">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Ready to Start Collecting?</h2>
          <p className="text-lg mb-8 text-purple-100">Create an account and participate in our auctions today.</p>
          <button className="bg-white text-purple-600 px-8 py-4 rounded-lg font-bold hover:bg-purple-100 transition text-lg">
            Join Now
          </button>
        </div>
      </section>
    </div>
  );
}
