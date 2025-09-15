import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Edit3, Image, Type, Video, Layout, Trash2, Move } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

const PageEditor = ({ page, onPageUpdate }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editingContent, setEditingContent] = useState(page?.content || {});

  if (!page) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-16 h-16 bg-gray-200 rounded-lg mx-auto mb-4"></div>
          <h3 className="text-lg font-medium text-gray-900 mb-2">No Page Selected</h3>
          <p className="text-gray-500">Select a page from the sidebar to start editing</p>
        </div>
      </div>
    );
  }

  const handleContentUpdate = (field, value) => {
    const newContent = { ...editingContent, [field]: value };
    setEditingContent(newContent);
    onPageUpdate({ ...page, content: newContent });
  };

  const handleSave = () => {
    onPageUpdate({ ...page, content: editingContent });
    setIsEditing(false);
  };

  const renderPagePreview = () => {
    switch (page.type) {
      case 'cover':
        return (
          <div className="relative w-full h-full bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg overflow-hidden">
            {page.backgroundImage && (
              <img
                src={page.backgroundImage}
                alt="Background"
                className="absolute inset-0 w-full h-full object-cover"
              />
            )}
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent">
              <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
                <h1 className="text-4xl font-bold mb-2">
                  {page.content?.title || 'Magazine Title'}
                </h1>
                <p className="text-xl mb-4">
                  {page.content?.subtitle || 'Subtitle goes here'}
                </p>
                <div className="text-sm opacity-75">
                  {page.content?.issue || 'Issue #1'} • {page.content?.date || 'March 2025'}
                </div>
              </div>
            </div>
          </div>
        );
      
      case 'toc':
        return (
          <div className="w-full h-full bg-white p-8 rounded-lg">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {page.content?.title || 'Contents'}
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              {page.content?.subtitle || 'This Issue'}
            </p>
            <div className="space-y-4">
              {[1, 2, 3, 4, 5].map((item) => (
                <div key={item} className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-700">Article Title {item}</span>
                  <span className="text-purple-600 font-medium">{item * 2}</span>
                </div>
              ))}
            </div>
          </div>
        );
      
      case 'shopping':
        return (
          <div className="w-full h-full bg-white p-8 rounded-lg">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {page.content?.title || 'Shopping Guide'}
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              {page.content?.subtitle || 'Featured Products'}
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[1, 2, 3, 4].map((item) => (
                <div key={item} className="bg-gray-100 rounded-lg p-4">
                  <div className="aspect-square bg-gray-200 rounded mb-3"></div>
                  <h3 className="font-medium text-gray-900">Product {item}</h3>
                  <p className="text-purple-600 font-semibold">$99</p>
                </div>
              ))}
            </div>
          </div>
        );
      
      default:
        return (
          <div className="w-full h-full bg-white p-8 rounded-lg">
            <h1 className="text-3xl font-bold text-gray-900 mb-4">
              {page.content?.title || 'Article Title'}
            </h1>
            <p className="text-lg text-gray-600 mb-8">
              {page.content?.subtitle || 'Article subtitle'}
            </p>
            <div className="prose max-w-none">
              <p className="text-gray-700 leading-relaxed">
                {page.content?.content || 'Your article content will appear here. Click edit to customize this page.'}
              </p>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="h-full flex flex-col">
      {/* Page Header */}
      <div className="bg-white border-b border-gray-200 p-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-gray-900">{page.title}</h2>
            <p className="text-sm text-gray-500 capitalize">
              {page.type.replace('-', ' ')} Page
            </p>
          </div>
          
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setIsEditing(!isEditing)}
            >
              <Edit3 className="w-4 h-4 mr-2" />
              {isEditing ? 'Preview' : 'Edit'}
            </Button>
          </div>
        </div>
      </div>

      {/* Page Content */}
      <div className="flex-1 p-8">
        {isEditing ? (
          <Card className="h-full p-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Page Title
                </label>
                <input
                  type="text"
                  value={editingContent.title || ''}
                  onChange={(e) => handleContentUpdate('title', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                  placeholder="Enter page title"
                />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Subtitle
                </label>
                <input
                  type="text"
                  value={editingContent.subtitle || ''}
                  onChange={(e) => handleContentUpdate('subtitle', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                  placeholder="Enter subtitle"
                />
              </div>
              
              {page.type === 'cover' && (
                <>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Issue
                    </label>
                    <input
                      type="text"
                      value={editingContent.issue || ''}
                      onChange={(e) => handleContentUpdate('issue', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                      placeholder="Issue #1"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date
                    </label>
                    <input
                      type="text"
                      value={editingContent.date || ''}
                      onChange={(e) => handleContentUpdate('date', e.target.value)}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                      placeholder="March 2025"
                    />
                  </div>
                </>
              )}
              
              {page.type === 'content' && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Content
                  </label>
                  <textarea
                    value={editingContent.content || ''}
                    onChange={(e) => handleContentUpdate('content', e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                    rows="10"
                    placeholder="Enter your article content here..."
                  />
                </div>
              )}
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Background Image URL
                </label>
                <input
                  type="url"
                  value={page.backgroundImage || ''}
                  onChange={(e) => onPageUpdate({ ...page, backgroundImage: e.target.value })}
                  className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                  placeholder="https://example.com/image.jpg"
                />
              </div>
              
              <div className="flex justify-end">
                <Button onClick={handleSave} className="bg-purple-600 hover:bg-purple-700">
                  Save Changes
                </Button>
              </div>
            </div>
          </Card>
        ) : (
          <div className="max-w-3xl mx-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-white shadow-xl rounded-lg overflow-hidden"
              style={{ aspectRatio: '2/3', height: '600px' }}
            >
              {renderPagePreview()}
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PageEditor;