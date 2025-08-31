import React from "react";
import { Globe, Twitter, Youtube, Instagram } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-slate-50 to-blue-50 border-t border-gray-200">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8">
        {/* Products */}
        <div className="group">
          <h3 className="font-semibold text-gray-800 mb-4 text-base">Products</h3>
          <ul className="space-y-3 text-gray-600 text-sm">
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">Get Started</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">Download Apps</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">Premium</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">Education Offer</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">Gift Cards</a></li>
          </ul>
        </div>

        {/* Support */}
        <div className="group">
          <h3 className="font-semibold text-gray-800 mb-4 text-base">Support</h3>
          <ul className="space-y-3 text-gray-600 text-sm">
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">Help Center</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">FAQ</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">Translations</a></li>
          </ul>
        </div>

        {/* Resources */}
        <div className="group">
          <h3 className="font-semibold text-gray-800 mb-4 text-base">Resources</h3>
          <ul className="space-y-3 text-gray-600 text-sm">
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">URL Scheme</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">Refer Friends & Earn</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">Integrations</a></li>
          </ul>
        </div>

        {/* About */}
        <div className="group">
          <h3 className="font-semibold text-gray-800 mb-4 text-base">About</h3>
          <ul className="space-y-3 text-gray-600 text-sm">
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">About Us</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">Blog</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">Media</a></li>
          </ul>
        </div>

        {/* Legal */}
        <div className="group">
          <h3 className="font-semibold text-gray-800 mb-4 text-base">Legal</h3>
          <ul className="space-y-3 text-gray-600 text-sm">
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">Terms</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">Privacy</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">License</a></li>
            <li><a href="#" className="hover:text-blue-600 transition-colors duration-200 hover:translate-x-1 transform inline-block">Security</a></li>
          </ul>
        </div>
      </div>

      {/* Bottom Section */}
      <div className="border-t border-gray-200 bg-white/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col md:flex-row items-center justify-between">
          {/* Copyright */}
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
            <p className="text-sm text-gray-600 font-medium">© 2025 ECO SYNC Team</p>
          </div>

          {/* Language & Social */}
          <div className="flex items-center space-x-8 mt-4 md:mt-0">
            {/* Language Selector */}
            <div className="relative">
              <select className="bg-white/80 backdrop-blur-sm border border-gray-300 rounded-lg px-4 py-2 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-200 hover:bg-white cursor-pointer">
                <option>🇺🇸 English</option>
                <option>🇮🇳 हिन्दी</option>
                <option>🇪🇸 Español</option>
              </select>
            </div>

            {/* Social Icons */}
            <div className="flex items-center space-x-4">
              <a href="#" className="group p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-blue-50 transition-all duration-200 transform hover:scale-110">
                <Twitter size={18} className="text-gray-600 group-hover:text-blue-500 transition-colors duration-200" />
              </a>
              <a href="#" className="group p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-red-50 transition-all duration-200 transform hover:scale-110">
                <Youtube size={18} className="text-gray-600 group-hover:text-red-600 transition-colors duration-200" />
              </a>
              <a href="#" className="group p-2 rounded-full bg-white/80 backdrop-blur-sm hover:bg-pink-50 transition-all duration-200 transform hover:scale-110">
                <Instagram size={18} className="text-gray-600 group-hover:text-pink-500 transition-colors duration-200" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}