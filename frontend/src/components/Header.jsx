import React from 'react';
import { Button } from './ui/button';

const Header = () => {
  return (
    <header className="bg-white border-b border-gray-200 px-6 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-gradient-to-br from-orange-500 to-pink-500 rounded-lg flex items-center justify-center">
            <div className="w-6 h-6 bg-white rounded-sm flex items-center justify-center">
              <div className="w-3 h-3 bg-gradient-to-br from-orange-500 to-pink-500 rounded-sm"></div>
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-gray-900 leading-none">AWESOME</span>
            <span className="text-xs font-medium text-gray-600 leading-none">SCREENSHOT</span>
          </div>
        </div>

        {/* CTA Button */}
        <Button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-full font-medium transition-colors">
          Get AwesomeScreenshot for free!
        </Button>
      </div>
    </header>
  );
};

export default Header;