import React from 'react';
import { Wifi, MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center space-x-3 mb-4">
              <div className="bg-blue-600 p-2 rounded-lg">
                <Wifi className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold">Coverage Checker</h3>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              Your comprehensive tool for checking fiber internet coverage across the Philippines. 
              Get real-time availability data and AI-powered predictions for future expansions.
            </p>
            <div className="flex space-x-4">
              <div className="bg-gray-800 p-2 rounded-lg">
                <MapPin className="w-5 h-5 text-blue-400" />
              </div>
              <div className="bg-gray-800 p-2 rounded-lg">
                <Phone className="w-5 h-5 text-green-400" />
              </div>
              <div className="bg-gray-800 p-2 rounded-lg">
                <Mail className="w-5 h-5 text-purple-400" />
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Services</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Coverage Check</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Speed Testing</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Provider Comparison</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Installation Guide</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Resources</h4>
            <ul className="space-y-2 text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">API Documentation</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Coverage Map</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Help Center</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Contact Support</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-400 text-sm">
            © 2024 Coverage Checker. All rights reserved.
          </p>
          <p className="text-gray-400 text-sm mt-2 md:mt-0">
            Built with React, Node.js, and AI-powered predictions
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;