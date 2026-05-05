import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { auctionApi } from '../services/api';
import { useAuthStore } from '../store/authStore';
import { FaGavel, FaClock } from 'react-icons/fa';

export default function MyBids() {
  const { user, isAuthenticated } = useAuthStore();
  const [bids, setBids] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }

    const loadMyBids = async () => {
      try {
        setLoading(true);
        const response = await auctionApi.getAllAuctions();
        const auctions = response.data;

        const userBids = auctions
          .map((auction) => {
            const matchingBids = auction.bids?.filter(
              (bid) => bid.bidder === user?._id || bid.bidder === user?.email
            );
            if (!matchingBids || matchingBids.length === 0) {
              return null;
            }
            return matchingBids.map((bid) => ({
              auctionId: auction._id,
              title: auction.title,
              imageUrl: auction.imageUrl,
              currentBid: auction.currentBid,
              endDate: auction.endDate,
              bidAmount: bid.bidAmount,
              bidTime: bid.bidTime,
              status: auction.status || 'Active',
            }));
          })
          .flat()
          .filter(Boolean);

        setBids(userBids);
      } catch (err) {
        setError(err.response?.data?.message || 'Unable to load your bids.');
      } finally {
        setLoading(false);
      }
    };

    loadMyBids();
  }, [isAuthenticated, navigate, user]);

  return (
    <div className="min-h-screen bg-gray-50 py-10">
      <div className="max-w-6xl mx-auto px-4">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900">My Bids</h1>
          <p className="text-gray-600 mt-2">Track the auctions where you have placed bids.</p>
        </div>

        {loading && <div className="text-gray-700">Loading your bids...</div>}
        {error && <div className="bg-red-100 border border-red-300 text-red-700 px-4 py-3 rounded mb-4">{error}</div>}

        {!loading && bids.length === 0 && (
          <div className="bg-white rounded-xl shadow p-8 text-center text-gray-700">
            <p className="text-xl font-semibold mb-2">No bids found yet.</p>
            <p>Place a bid on an auction to see it appear here.</p>
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {bids.map((bid, index) => (
            <div key={`${bid.auctionId}-${index}`} className="bg-white rounded-3xl shadow-lg overflow-hidden">
              <img src={bid.imageUrl} alt={bid.title} className="h-48 w-full object-cover" />
              <div className="p-5">
                <div className="flex items-center justify-between mb-3">
                  <h2 className="text-xl font-semibold text-gray-900">{bid.title}</h2>
                  <span className="bg-purple-100 text-purple-700 text-sm px-3 py-1 rounded-full">{bid.status}</span>
                </div>
                <p className="text-gray-500 text-sm mb-4">Current bid: <span className="font-semibold text-gray-900">${bid.currentBid.toLocaleString()}</span></p>
                <div className="space-y-3">
                  <div className="flex items-center gap-2 text-gray-600">
                    <FaGavel className="text-purple-600" />
                    <span>Your bid: <strong>${bid.bidAmount.toLocaleString()}</strong></span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-600">
                    <FaClock className="text-gray-600" />
                    <span>{new Date(bid.bidTime).toLocaleString()}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
