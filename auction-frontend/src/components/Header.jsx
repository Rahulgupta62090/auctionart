import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FaHamburger, FaTimes, FaUser, FaChevronDown, FaHeart, FaGavel, FaCog } from 'react-icons/fa';
import { useAuthStore } from '../store/authStore';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [profileDropdown, setProfileDropdown] = useState(false);
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();
  const profileRef = useRef(null);

  const handleLogout = () => {
    logout();
    setProfileDropdown(false);
    navigate('/');
  };

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setProfileDropdown(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <header className="bg-gradient-to-r from-purple-600 to-pink-600 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-3xl font-bold hover:text-purple-200 transition">
          🎨 AuctionArt
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center gap-8">
          <Link to="/" className="hover:text-purple-200 transition">Home</Link>
          <Link to="/auctions" className="hover:text-purple-200 transition">Auctions</Link>
          
          {isAuthenticated ? (
            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileDropdown(!profileDropdown)}
                className="flex items-center gap-2 hover:text-purple-200 transition cursor-pointer bg-white bg-opacity-20 px-4 py-2 rounded-lg"
              >
                <FaUser /> {user?.name}
                <FaChevronDown className={`transition ${profileDropdown ? 'rotate-180' : ''}`} />
              </button>

              {/* Profile Dropdown Menu */}
              {profileDropdown && (
                <div className="absolute right-0 mt-2 w-64 bg-white text-gray-800 rounded-lg shadow-xl z-50">
                  {/* User Info */}
                  <div className="border-b p-4">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="bg-purple-600 text-white w-10 h-10 rounded-full flex items-center justify-center">
                        <FaUser />
                      </div>
                      <div>
                        <p className="font-bold text-lg">{user?.name}</p>
                        <p className="text-sm text-gray-600">{user?.email}</p>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="py-2">
                    <button
                      onClick={() => {
                        navigate('/my-bids');
                        setProfileDropdown(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-purple-50 flex items-center gap-2 transition"
                    >
                      <FaGavel className="text-purple-600" /> My Bids
                    </button>
                    <button
                      onClick={() => {
                        navigate('/my-auctions');
                        setProfileDropdown(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-purple-50 flex items-center gap-2 transition"
                    >
                      <FaHeart className="text-purple-600" /> My Auctions
                    </button>
                    <button
                      onClick={() => {
                        navigate('/profile');
                        setProfileDropdown(false);
                      }}
                      className="w-full text-left px-4 py-2 hover:bg-purple-50 flex items-center gap-2 transition"
                    >
                      <FaCog className="text-purple-600" /> Settings
                    </button>
                  </div>

                  {/* Logout */}
                  <div className="border-t p-2">
                    <button
                      onClick={handleLogout}
                      className="w-full bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded transition font-semibold"
                    >
                      Logout
                    </button>
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className="flex gap-3">
              <Link
                to="/login"
                className="bg-white text-purple-600 px-4 py-2 rounded font-semibold hover:bg-purple-100 transition"
              >
                Login
              </Link>
              <Link
                to="/signup"
                className="border-2 border-white px-4 py-2 rounded font-semibold hover:bg-white hover:text-purple-600 transition"
              >
                Sign Up
              </Link>
            </div>
          )}
        </nav>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaHamburger />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {menuOpen && (
        <div className="md:hidden bg-purple-700 px-4 py-4 space-y-3">
          <Link to="/" className="block hover:text-purple-200">Home</Link>
          <Link to="/auctions" className="block hover:text-purple-200">Auctions</Link>
          
          {isAuthenticated ? (
            <>
              <div className="bg-purple-600 rounded p-3 space-y-2">
                <div className="flex items-center gap-2 py-2 font-semibold">
                  <FaUser /> {user?.name}
                </div>
                <p className="text-sm text-purple-200">{user?.email}</p>
              </div>
              <Link to="/my-bids" className="block bg-purple-600 px-4 py-2 rounded flex items-center gap-2">
                <FaGavel /> My Bids
              </Link>
              <Link to="/my-auctions" className="block bg-purple-600 px-4 py-2 rounded flex items-center gap-2">
                <FaHeart /> My Auctions
              </Link>
              <Link to="/profile" className="block bg-purple-600 px-4 py-2 rounded flex items-center gap-2">
                <FaCog /> Settings
              </Link>
              <button
                onClick={handleLogout}
                className="w-full bg-red-500 hover:bg-red-600 px-4 py-2 rounded transition font-semibold"
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="block bg-white text-purple-600 px-4 py-2 rounded font-semibold">
                Login
              </Link>
              <Link to="/signup" className="block border-2 border-white px-4 py-2 rounded">
                Sign Up
              </Link>
            </>
          )}
        </div>
      )}
    </header>
  );
}
