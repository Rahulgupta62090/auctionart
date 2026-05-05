import React from 'react';
import { FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">🎨 AuctionArt</h3>
            <p className="text-gray-400">Discover and bid on exceptional artwork from artists worldwide.</p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-gray-400">
              <li><button className="hover:text-white transition">About Us</button></li>
              <li><button className="hover:text-white transition">Contact</button></li>
              <li><button className="hover:text-white transition">FAQ</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Support</h4>
            <ul className="space-y-2 text-gray-400">
              <li><button className="hover:text-white transition">Help Center</button></li>
              <li><button className="hover:text-white transition">Privacy Policy</button></li>
              <li><button className="hover:text-white transition">Terms</button></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4">Follow Us</h4>
            <div className="flex gap-4 text-2xl">
              <FaFacebook className="hover:text-blue-400 cursor-pointer transition" />
              <FaInstagram className="hover:text-pink-400 cursor-pointer transition" />
              <FaTwitter className="hover:text-blue-300 cursor-pointer transition" />
            </div>
          </div>
        </div>
        
        <div className="border-t border-gray-700 pt-8 text-center text-gray-400">
          <p>&copy; 2024 AuctionArt. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
