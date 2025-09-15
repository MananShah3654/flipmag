import React from 'react';
import { motion } from 'framer-motion';
import { Check, Eye } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

const TemplateSelector = ({ templates, onSelectTemplate, selectedTemplate }) => {
  return (
    <div>
      <h3 className="font-semibold text-gray-900 mb-4">Magazine Templates</h3>
      
      <div className="space-y-4">
        {templates.map((template, index) => (
          <motion.div
            key={template.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <Card className={`overflow-hidden cursor-pointer transition-all duration-200 hover:shadow-md ${
              selectedTemplate?.id === template.id ? 'ring-2 ring-purple-500 bg-purple-50' : ''
            }`}>
              <div className="relative">
                <img
                  src={template.thumbnail}
                  alt={template.name}
                  className="w-full h-32 object-cover"
                />
                
                {selectedTemplate?.id === template.id && (
                  <div className="absolute top-2 right-2 w-6 h-6 bg-purple-500 rounded-full flex items-center justify-center">
                    <Check className="w-4 h-4 text-white" />
                  </div>
                )}
                
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-200">
                  <div className="absolute bottom-2 left-2 right-2 flex justify-between">
                    <Button
                      size="sm"
                      variant="ghost"
                      className="text-white hover:bg-white/20"
                    >
                      <Eye className="w-3 h-3 mr-1" />
                      Preview
                    </Button>
                  </div>
                </div>
              </div>
              
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium capitalize">
                    {template.category}
                  </span>
                  <span className="text-sm text-gray-500">
                    {template.pages} pages
                  </span>
                </div>
                
                <h4 className="font-semibold text-gray-900 mb-2">
                  {template.name}
                </h4>
                
                <div className="flex flex-wrap gap-1 mb-3">
                  {template.layouts?.slice(0, 3).map((layout, idx) => (
                    <span
                      key={idx}
                      className="px-2 py-1 bg-blue-50 text-blue-700 rounded text-xs"
                    >
                      {layout.name}
                    </span>
                  ))}
                  {template.layouts?.length > 3 && (
                    <span className="px-2 py-1 bg-gray-50 text-gray-600 rounded text-xs">
                      +{template.layouts.length - 3} more
                    </span>
                  )}
                </div>
                
                <Button 
                  onClick={() => onSelectTemplate(template)}
                  className={`w-full ${
                    selectedTemplate?.id === template.id 
                      ? 'bg-purple-600 hover:bg-purple-700' 
                      : 'bg-gray-600 hover:bg-gray-700'
                  }`}
                >
                  {selectedTemplate?.id === template.id ? 'Applied' : 'Use Template'}
                </Button>
              </div>
            </Card>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <h4 className="font-medium text-blue-900 mb-2">Pro Tip</h4>
        <p className="text-sm text-blue-700">
          Templates provide a starting point with pre-designed layouts. You can customize every element after applying a template.
        </p>
      </div>
    </div>
  );
};

export default TemplateSelector;