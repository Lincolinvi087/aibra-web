import React from 'react';
import { Wifi, Zap, Globe } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="bg-gradient-to-r from-blue-600 via-blue-700 to-indigo-800 text-white">
      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="bg-white/20 p-3 rounded-full">
              <Wifi className="w-8 h-8" />
            </div>
            <div>
              <h1 className="text-3xl md:text-4xl font-bold">Coverage Checker</h1>
              <p className="text-blue-100 text-lg">Find fiber internet availability in your area</p>
            </div>
          </div>
          <div className="hidden md:flex items-center space-x-6">
            <div className="text-center">
              <div className="bg-white/20 p-2 rounded-full mb-2 inline-block">
                <Zap className="w-6 h-6" />
              </div>
              <div className="text-sm text-blue-100">High Speed</div>
            </div>
            <div className="text-center">
              <div className="bg-white/20 p-2 rounded-full mb-2 inline-block">
                <Globe className="w-6 h-6" />
              </div>
              <div className="text-sm text-blue-100">Wide Coverage</div>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;