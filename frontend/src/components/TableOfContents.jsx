import React from 'react';
import { motion } from 'framer-motion';
import { X, Book } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

const TableOfContents = ({ magazine, currentPage, onPageSelect, onClose }) => {
  const tableOfContents = [
    { page: 0, title: 'Cover', type: 'cover' },
    { page: 1, title: 'Editor\'s Note', type: 'content' },
    { page: 2, title: 'Fashion Forward: Spring Collection', type: 'content' },
    { page: 3, title: 'Behind the Scenes: Photo Shoot', type: 'content' },
    { page: 4, title: 'Sustainable Fashion Movement', type: 'content' },
    { page: 5, title: 'Designer Spotlight: Aria Chen', type: 'content' },
    { page: 6, title: 'Street Style: Tokyo Fashion Week', type: 'content' },
    { page: 7, title: 'Beauty Trends 2025', type: 'content' },
    { page: 8, title: 'Shopping Guide: Must-Have Pieces', type: 'content' },
    { page: 9, title: 'Next Issue Preview', type: 'content' }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        exit={{ scale: 0.9, opacity: 0 }}
        className="w-full max-w-md"
        onClick={(e) => e.stopPropagation()}
      >
        <Card className="bg-white shadow-2xl">
          <div className="p-6">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center gap-3">
                <Book className="w-6 h-6 text-purple-600" />
                <h2 className="text-xl font-bold text-gray-900">Table of Contents</h2>
              </div>
              <Button
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600"
              >
                <X className="w-5 h-5" />
              </Button>
            </div>

            <div className="space-y-2 max-h-96 overflow-y-auto">
              {tableOfContents.map((item, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  onClick={() => onPageSelect(item.page)}
                  className={`w-full text-left p-3 rounded-lg transition-all duration-200 hover:bg-purple-50 group ${
                    currentPage === item.page ? 'bg-purple-100 border border-purple-200' : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className={`font-medium ${
                        currentPage === item.page ? 'text-purple-900' : 'text-gray-900'
                      } group-hover:text-purple-700`}>
                        {item.title}
                      </h3>
                      <p className="text-sm text-gray-500 capitalize">
                        {item.type === 'cover' ? 'Cover Page' : 'Article'}
                      </p>
                    </div>
                    <div className={`text-sm font-medium ${
                      currentPage === item.page ? 'text-purple-600' : 'text-gray-400'
                    } group-hover:text-purple-600`}>
                      {item.page + 1}
                    </div>
                  </div>
                </motion.button>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-gray-200">
              <div className="flex items-center justify-between text-sm text-gray-500">
                <span>Total Pages: {tableOfContents.length}</span>
                <span>Current: Page {currentPage + 1}</span>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>
    </motion.div>
  );
};

export default TableOfContents;