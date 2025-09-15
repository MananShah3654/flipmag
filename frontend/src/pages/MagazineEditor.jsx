import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate, useParams } from 'react-router-dom';
import { 
  Save, 
  Eye, 
  Undo, 
  Redo, 
  Type, 
  Image, 
  Video, 
  Layout, 
  Palette, 
  Settings,
  Plus,
  Trash2,
  Move,
  Copy
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import Header from '../components/Header';
import toast from 'react-hot-toast';

const MagazineEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [selectedPage, setSelectedPage] = useState(0);
  const [selectedElement, setSelectedElement] = useState(null);
  const [pages, setPages] = useState([
    {
      id: 1,
      type: 'cover',
      title: 'New Fashion Magazine',
      elements: []
    },
    {
      id: 2,
      type: 'content',
      title: 'Page 2',
      elements: []
    }
  ]);

  const elementTypes = [
    { type: 'text', icon: Type, label: 'Text', color: 'bg-blue-500' },
    { type: 'image', icon: Image, label: 'Image', color: 'bg-green-500' },
    { type: 'video', icon: Video, label: 'Video', color: 'bg-red-500' },
    { type: 'layout', icon: Layout, label: 'Layout', color: 'bg-purple-500' }
  ];

  const templates = [
    {
      id: 1,
      name: 'Fashion Cover',
      thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      type: 'cover'
    },
    {
      id: 2,
      name: 'Article Layout',
      thumbnail: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      type: 'content'
    },
    {
      id: 3,
      name: 'Photo Gallery',
      thumbnail: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
      type: 'content'
    }
  ];

  const addPage = () => {
    const newPage = {
      id: pages.length + 1,
      type: 'content',
      title: `Page ${pages.length + 1}`,
      elements: []
    };
    setPages([...pages, newPage]);
    setSelectedPage(pages.length);
    toast.success('New page added!');
  };

  const deletePage = (pageIndex) => {
    if (pages.length > 1) {
      const newPages = pages.filter((_, index) => index !== pageIndex);
      setPages(newPages);
      if (selectedPage >= newPages.length) {
        setSelectedPage(newPages.length - 1);
      }
      toast.success('Page deleted!');
    } else {
      toast.error('Cannot delete the last page!');
    }
  };

  const addElement = (elementType) => {
    const newElement = {
      id: Date.now(),
      type: elementType,
      x: 50,
      y: 50,
      width: 200,
      height: 100,
      content: elementType === 'text' ? 'Your text here' : '',
      style: {}
    };

    const updatedPages = [...pages];
    updatedPages[selectedPage].elements.push(newElement);
    setPages(updatedPages);
    setSelectedElement(newElement.id);
    toast.success(`${elementType} element added!`);
  };

  const saveDocument = () => {
    // Mock save functionality
    toast.success('Magazine saved successfully!');
  };

  const previewDocument = () => {
    // Mock preview functionality
    toast.success('Opening preview...');
    // navigate('/magazine/preview');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Editor Toolbar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-semibold text-gray-900">
              {id ? 'Edit Magazine' : 'New Magazine'}
            </h1>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm">
                <Undo className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm">
                <Redo className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={previewDocument}>
              <Eye className="w-4 h-4 mr-2" />
              Preview
            </Button>
            <Button onClick={saveDocument} className="bg-purple-600 hover:bg-purple-700">
              <Save className="w-4 h-4 mr-2" />
              Save
            </Button>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-140px)]">
        {/* Left Sidebar - Tools */}
        <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
          <Tabs defaultValue="elements" className="w-full">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="elements">Elements</TabsTrigger>
              <TabsTrigger value="templates">Templates</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            
            <TabsContent value="elements" className="p-4 space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Add Elements</h3>
                <div className="space-y-2">
                  {elementTypes.map((element) => (
                    <Button
                      key={element.type}
                      variant="outline"
                      className="w-full justify-start"
                      onClick={() => addElement(element.type)}
                    >
                      <div className={`w-4 h-4 rounded ${element.color} mr-3`}></div>
                      <element.icon className="w-4 h-4 mr-2" />
                      {element.label}
                    </Button>
                  ))}
                </div>
              </div>

              {selectedElement && (
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Properties</h3>
                  <Card className="p-4">
                    <div className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Width
                        </label>
                        <input
                          type="number"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                          defaultValue="200"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Height
                        </label>
                        <input
                          type="number"
                          className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                          defaultValue="100"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          Background Color
                        </label>
                        <input
                          type="color"
                          className="w-full h-10 border border-gray-300 rounded-md"
                          defaultValue="#ffffff"
                        />
                      </div>
                    </div>
                  </Card>
                </div>
              )}
            </TabsContent>
            
            <TabsContent value="templates" className="p-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Page Templates</h3>
                <div className="space-y-3">
                  {templates.map((template) => (
                    <div
                      key={template.id}
                      className="border border-gray-200 rounded-lg p-3 hover:border-purple-300 cursor-pointer transition-colors"
                    >
                      <img
                        src={template.thumbnail}
                        alt={template.name}
                        className="w-full h-24 object-cover rounded mb-2"
                      />
                      <h4 className="font-medium text-sm text-gray-900">
                        {template.name}
                      </h4>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="settings" className="p-4">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Magazine Title
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                    defaultValue="Fashion Magazine"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                    rows="3"
                    defaultValue="Your magazine description here..."
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500">
                    <option>Fashion</option>
                    <option>Lifestyle</option>
                    <option>Beauty</option>
                    <option>Travel</option>
                    <option>Tech</option>
                  </select>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Main Canvas */}
        <div className="flex-1 bg-gray-100 overflow-auto">
          <div className="p-8">
            <div className="max-w-3xl mx-auto">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-white shadow-xl rounded-lg overflow-hidden"
                style={{ aspectRatio: '2/3', height: '600px' }}
              >
                <div className="relative w-full h-full p-8">
                  <h2 className="text-center text-gray-400 mt-40">
                    {pages[selectedPage]?.type === 'cover' ? 'Cover Page' : `Page ${selectedPage + 1}`}
                  </h2>
                  <p className="text-center text-gray-300 text-sm mt-2">
                    Add elements from the left panel
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Right Sidebar - Pages */}
        <div className="w-64 bg-white border-l border-gray-200 overflow-y-auto">
          <div className="p-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-semibold text-gray-900">Pages</h3>
              <Button size="sm" onClick={addPage}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="space-y-2">
              {pages.map((page, index) => (
                <motion.div
                  key={page.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`border-2 rounded-lg p-3 cursor-pointer transition-colors ${
                    selectedPage === index ? 'border-purple-300 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedPage(index)}
                >
                  <div className="aspect-[2/3] bg-gray-100 rounded mb-2 relative">
                    <div className="absolute inset-0 flex items-center justify-center text-xs text-gray-400">
                      {page.type === 'cover' ? 'Cover' : `Page ${index + 1}`}
                    </div>
                  </div>
                  
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-gray-700 truncate">
                      {page.title}
                    </span>
                    <Button
                      size="sm"
                      variant="ghost"
                      onClick={(e) => {
                        e.stopPropagation();
                        deletePage(index);
                      }}
                      className="text-gray-400 hover:text-red-500 p-1"
                    >
                      <Trash2 className="w-3 h-3" />
                    </Button>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MagazineEditor;