import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { FaClock, FaUser, FaGavel, FaArrowLeft } from 'react-icons/fa';
import { auctionApi } from '../services/api';
import { useAuthStore } from '../store/authStore';

// Demo data
const DEMO_AUCTION = {
  _id: '1',
  id: '1',
  title: 'Starry Night Dreams',
  artist: 'Vincent Van Gogh',
  image: 'https://images.unsplash.com/photo-1578301978162-7aae4d755744?w=800',
  startingPrice: 5000,
  currentBid: 7500,
  bidsCount: 12,
  timeLeft: '2 days 5 hours left',
  status: 'Active',
  description: 'A stunning recreation of the classic Starry Night painting with modern touches. This masterpiece captures the essence of movement and emotion through bold brushstrokes and vibrant colors.',
  createdBy: 'Van Gogh Estates',
  category: 'Modern Art',
  bidHistory: [
    { bidder: 'John Doe', amount: 7500, time: '2 hours ago' },
    { bidder: 'Jane Smith', amount: 7200, time: '4 hours ago' },
    { bidder: 'Mike Johnson', amount: 6800, time: '1 day ago' },
  ]
};

export default function AuctionDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const [auction, setAuction] = useState(DEMO_AUCTION);
  const [bidAmount, setBidAmount] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    fetchAuction();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  const fetchAuction = async () => {
    try {
      const response = await auctionApi.getAuctionById(id);
      setAuction(response.data);
    } catch (err) {
      console.log('Using demo data for auction:', id);
      setAuction(DEMO_AUCTION);
    }
  };

  const handlePlaceBid = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    if (!bidAmount || parseFloat(bidAmount) <= auction.currentBid) {
      setError(`Bid must be higher than $${auction.currentBid}`);
      return;
    }

    setLoading(true);
    try {
      await auctionApi.placeBid(id, { bidAmount: parseFloat(bidAmount) });
      setSuccess('Bid placed successfully!');
      setBidAmount('');
      fetchAuction();
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to place bid');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* Back Button */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 text-purple-600 hover:text-purple-700 font-semibold mb-6"
        >
          <FaArrowLeft /> Back to Auctions
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 bg-white rounded-lg shadow-lg p-8">
          {/* Image Section */}
          <div className="flex flex-col">
            <div className="relative mb-4">
              <img
                src={auction.image}
                alt={auction.title}
                className="w-full h-96 object-cover rounded-lg"
              />
              <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-4 py-2 rounded-full font-bold">
                {auction.status}
              </div>
            </div>
          </div>

          {/* Details Section */}
          <div className="flex flex-col justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2 text-gray-800">{auction.title}</h1>
              <div className="flex items-center gap-2 text-lg text-gray-600 mb-6">
                <FaUser />
                <span>by {auction.artist}</span>
              </div>

              <div className="bg-purple-50 p-6 rounded-lg mb-6">
                <p className="text-gray-600 mb-2">Current Bid</p>
                <h2 className="text-5xl font-bold text-purple-600 mb-4">${auction.currentBid.toLocaleString()}</h2>
                <div className="flex justify-between text-sm text-gray-600">
                  <span>{auction.bidsCount} bids</span>
                  <span className="flex items-center gap-1">
                    <FaClock /> {auction.timeLeft}
                  </span>
                </div>
              </div>

              <div className="mb-6">
                <h3 className="text-xl font-bold mb-4 text-gray-800">Bid History</h3>
                <div className="space-y-3">
                  {auction.bidHistory?.map((bid, index) => (
                    <div key={index} className="flex justify-between items-center border-b pb-3">
                      <div>
                        <p className="font-semibold text-gray-800">{bid.bidder}</p>
                        <p className="text-sm text-gray-500">{bid.time}</p>
                      </div>
                      <p className="text-lg font-bold text-purple-600">${bid.amount.toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bid Form */}
            <form onSubmit={handlePlaceBid} className="border-t pt-6">
              {error && (
                <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
                  {error}
                </div>
              )}
              {success && (
                <div className="bg-green-100 border border-green-400 text-green-700 px-4 py-3 rounded mb-4">
                  {success}
                </div>
              )}

              <label className="block text-sm font-semibold text-gray-700 mb-2">Place Your Bid</label>
              <div className="flex gap-2 mb-4">
                <div className="flex-1 relative">
                  <span className="absolute left-3 top-3 text-gray-600 text-lg">$</span>
                  <input
                    type="number"
                    value={bidAmount}
                    onChange={(e) => setBidAmount(e.target.value)}
                    placeholder={`Minimum: $${(auction.currentBid + 100).toLocaleString()}`}
                    min={auction.currentBid + 100}
                    className="w-full pl-8 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:border-purple-500 focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading || !isAuthenticated}
                className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white font-bold py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
              >
                <FaGavel /> {loading ? 'Placing Bid...' : 'Place Bid'}
              </button>

              {!isAuthenticated && (
                <p className="text-center text-sm text-gray-600 mt-3">
                  Please <button onClick={() => navigate('/login')} className="text-purple-600 font-bold">login</button> to place a bid
                </p>
              )}
            </form>
          </div>
        </div>

        {/* Description Section */}
        <div className="bg-white rounded-lg shadow-lg p-8 mt-8">
          <h3 className="text-2xl font-bold mb-4 text-gray-800">About This Artwork</h3>
          <p className="text-gray-700 leading-relaxed mb-6">{auction.description}</p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm mb-1">Category</p>
              <p className="font-bold text-gray-800">{auction.category || 'Art'}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm mb-1">Artist</p>
              <p className="font-bold text-gray-800">{auction.artist}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm mb-1">Total Bids</p>
              <p className="font-bold text-gray-800">{auction.bidsCount}</p>
            </div>
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-gray-600 text-sm mb-1">Status</p>
              <p className="font-bold text-purple-600">{auction.status}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
