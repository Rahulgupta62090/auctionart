import React from 'react';
import { Link } from 'react-router-dom';
import { FaHeart } from 'react-icons/fa';

export default function AuctionCard({ auction }) {
  return (
    <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition transform hover:scale-105">
      {/* Image Container */}
      <div className="relative overflow-hidden bg-gray-200 h-64">
        <img
          src={auction.image}
          alt={auction.title}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-4 right-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white px-3 py-1 rounded-full text-sm font-bold">
          {auction.status || 'Active'}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold mb-2 text-gray-800">{auction.title}</h3>
        <p className="text-gray-600 text-sm mb-4">{auction.artist || 'Unknown Artist'}</p>

        {/* Price Info */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-2">
            <span className="text-gray-600">Current Bid:</span>
            <span className="text-2xl font-bold text-purple-600">${auction.currentBid || auction.startingPrice}</span>
          </div>
          <div className="text-sm text-gray-500">
            {auction.bidsCount || 0} bids • {auction.timeLeft || 'Bidding open'}
          </div>
        </div>

        {/* Buttons */}
        <div className="flex gap-3">
          <Link
            to={`/auction/${auction._id || auction.id}`}
            className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white py-2 rounded-lg font-semibold hover:from-purple-700 hover:to-purple-800 transition text-center"
          >
            View Details
          </Link>
          <button className="bg-gray-100 hover:bg-gray-200 text-purple-600 px-4 rounded-lg transition">
            <FaHeart />
          </button>
        </div>
      </div>
    </div>
  );
}
