import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Book, User, Settings, LogOut, Bell } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

const Header = () => {
  const [showProfile, setShowProfile] = useState(false);

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50 backdrop-blur-sm bg-white/95">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center space-x-3"
          >
            <div className="w-10 h-10 bg-gradient-to-br from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
              <Book className="w-6 h-6 text-white" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                FlipMag
              </span>
              <span className="text-xs text-gray-500 font-medium">
                Digital Magazine Platform
              </span>
            </div>
          </motion.div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            <a href="#" className="text-gray-600 hover:text-purple-600 transition-colors font-medium">
              Templates
            </a>
            <a href="#" className="text-gray-600 hover:text-purple-600 transition-colors font-medium">
              Gallery
            </a>
            <a href="#" className="text-gray-600 hover:text-purple-600 transition-colors font-medium">
              Pricing
            </a>
            <a href="#" className="text-gray-600 hover:text-purple-600 transition-colors font-medium">
              Help
            </a>
          </nav>

          {/* User Actions */}
          <div className="flex items-center space-x-4">
            <Button variant="ghost" size="sm" className="text-gray-600 hover:text-purple-600">
              <Bell className="w-5 h-5" />
            </Button>
            
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setShowProfile(!showProfile)}
                className="flex items-center space-x-2"
              >
                <img
                  src="https://images.unsplash.com/photo-1494790108755-2616b612b55b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
                  alt="Profile"
                  className="w-8 h-8 rounded-full object-cover"
                />
                <span className="hidden md:block text-gray-700 font-medium">
                  Sarah Johnson
                </span>
              </Button>

              {showProfile && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 top-full mt-2 w-64"
                >
                  <Card className="p-4 shadow-xl border border-gray-200">
                    <div className="flex items-center space-x-3 mb-4">
                      <img
                        src="https://images.unsplash.com/photo-1494790108755-2616b612b55b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80"
                        alt="Profile"
                        className="w-12 h-12 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-semibold text-gray-900">Sarah Johnson</p>
                        <p className="text-sm text-gray-500">sarah@example.com</p>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <Button variant="ghost" className="w-full justify-start">
                        <User className="w-4 h-4 mr-2" />
                        Profile
                      </Button>
                      <Button variant="ghost" className="w-full justify-start">
                        <Settings className="w-4 h-4 mr-2" />
                        Settings
                      </Button>
                      <hr className="my-2" />
                      <Button variant="ghost" className="w-full justify-start text-red-600 hover:text-red-700">
                        <LogOut className="w-4 h-4 mr-2" />
                        Sign Out
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;