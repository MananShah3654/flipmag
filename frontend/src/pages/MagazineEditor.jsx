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
  Copy,
  FileText,
  Grid,
  Layers,
  Download,
  Upload,
  List,
  ShoppingBag,
  Edit3,
  AlignLeft,
  AlignCenter,
  Bold,
  Italic,
  Underline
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
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [editMode, setEditMode] = useState(false);
  const [isEditingPageContent, setIsEditingPageContent] = useState(false);
  const [customTemplates, setCustomTemplates] = useState([]);
  const [magazineData, setMagazineData] = useState({
    title: 'New Magazine',
    subtitle: 'Create your digital magazine',
    category: 'fashion'
  });
  
  const [pages, setPages] = useState([
    {
      id: 1,
      type: 'cover',
      title: 'Cover Page',
      elements: [],
      backgroundImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80',
      content: {
        title: 'YOUR MAGAZINE TITLE',
        subtitle: 'Subtitle goes here',
        issue: 'Issue #1',
        date: 'March 2025'
      }
    }
  ]);

  // Comprehensive Templates for Different Industries
  const magazineTemplates = [
    // Fashion Templates
    {
      id: 'fashion-1',
      name: 'Fashion Editorial',
      category: 'fashion',
      thumbnail: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=300&q=80',
      pages: [
        { type: 'cover', title: 'Fashion Cover', backgroundImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80' },
        { type: 'toc', title: 'Contents' },
        { type: 'content', title: 'Fashion Feature', backgroundImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=800&q=80' },
        { type: 'shopping', title: 'Style Guide' }
      ]
    },
    {
      id: 'fashion-2',
      name: 'Luxury Fashion',
      category: 'fashion',
      thumbnail: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=300&q=80',
      pages: [
        { type: 'cover', title: 'Luxury Cover', backgroundImage: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?auto=format&fit=crop&w=800&q=80' },
        { type: 'content', title: 'Designer Spotlight' },
        { type: 'gallery', title: 'Collection Gallery' }
      ]
    },
    
    // Real Estate Templates
    {
      id: 'realestate-1',
      name: 'Property Showcase',
      category: 'real-estate',
      thumbnail: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=300&q=80',
      pages: [
        { type: 'cover', title: 'Property Cover', backgroundImage: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?auto=format&fit=crop&w=800&q=80' },
        { type: 'property-details', title: 'Property Details' },
        { type: 'floor-plans', title: 'Floor Plans' },
        { type: 'neighborhood', title: 'Neighborhood Guide' },
        { type: 'contact', title: 'Contact Agent' }
      ]
    },
    {
      id: 'realestate-2',
      name: 'Luxury Homes',
      category: 'real-estate',
      thumbnail: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=300&q=80',
      pages: [
        { type: 'cover', title: 'Luxury Cover', backgroundImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80' },
        { type: 'amenities', title: 'Premium Amenities' },
        { type: 'gallery', title: 'Property Gallery' }
      ]
    },
    {
      id: 'realestate-3',
      name: 'Commercial Properties',
      category: 'real-estate',
      thumbnail: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=300&q=80',
      pages: [
        { type: 'cover', title: 'Commercial Cover', backgroundImage: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=800&q=80' },
        { type: 'investment', title: 'Investment Opportunity' },
        { type: 'specifications', title: 'Technical Specs' }
      ]
    },
    
    // Travel Templates
    {
      id: 'travel-1',
      name: 'Destination Guide',
      category: 'travel',
      thumbnail: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=300&q=80',
      pages: [
        { type: 'cover', title: 'Travel Cover', backgroundImage: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?auto=format&fit=crop&w=800&q=80' },
        { type: 'itinerary', title: 'Travel Itinerary' },
        { type: 'attractions', title: 'Must-See Attractions' },
        { type: 'accommodation', title: 'Where to Stay' },
        { type: 'food-guide', title: 'Food & Dining' }
      ]
    },
    {
      id: 'travel-2',
      name: 'Adventure Travel',
      category: 'travel',
      thumbnail: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=300&q=80',
      pages: [
        { type: 'cover', title: 'Adventure Cover', backgroundImage: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=800&q=80' },
        { type: 'activities', title: 'Adventure Activities' },
        { type: 'gear-guide', title: 'Essential Gear' }
      ]
    },
    {
      id: 'travel-3',
      name: 'City Explorer',
      category: 'travel',
      thumbnail: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=300&q=80',
      pages: [
        { type: 'cover', title: 'City Cover', backgroundImage: 'https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?auto=format&fit=crop&w=800&q=80' },
        { type: 'neighborhoods', title: 'Neighborhoods' },
        { type: 'culture', title: 'Local Culture' }
      ]
    },
    
    // Brochure Templates
    {
      id: 'brochure-1',
      name: 'Business Brochure',
      category: 'brochure',
      thumbnail: 'https://images.unsplash.com/photo-1560472355-536de3962603?auto=format&fit=crop&w=300&q=80',
      pages: [
        { type: 'cover', title: 'Business Cover', backgroundImage: 'https://images.unsplash.com/photo-1560472355-536de3962603?auto=format&fit=crop&w=800&q=80' },
        { type: 'services', title: 'Our Services' },
        { type: 'team', title: 'Our Team' },
        { type: 'testimonials', title: 'Client Testimonials' },
        { type: 'contact', title: 'Contact Us' }
      ]
    },
    {
      id: 'brochure-2',
      name: 'Product Catalog',
      category: 'brochure',
      thumbnail: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=300&q=80',
      pages: [
        { type: 'cover', title: 'Product Cover', backgroundImage: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=800&q=80' },
        { type: 'product-grid', title: 'Product Showcase' },
        { type: 'features', title: 'Key Features' }
      ]
    },
    {
      id: 'brochure-3',
      name: 'Event Program',
      category: 'brochure',
      thumbnail: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=300&q=80',
      pages: [
        { type: 'cover', title: 'Event Cover', backgroundImage: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=800&q=80' },
        { type: 'schedule', title: 'Event Schedule' },
        { type: 'speakers', title: 'Featured Speakers' }
      ]
    }
  ];

  const elementTypes = [
    { type: 'text', icon: Type, label: 'Text Block', color: 'bg-blue-500' },
    { type: 'heading', icon: FileText, label: 'Heading', color: 'bg-indigo-500' },
    { type: 'image', icon: Image, label: 'Image', color: 'bg-green-500' },
    { type: 'video', icon: Video, label: 'Video', color: 'bg-red-500' },
    { type: 'button', icon: Plus, label: 'Button', color: 'bg-purple-500' },
    { type: 'gallery', icon: Grid, label: 'Image Gallery', color: 'bg-orange-500' }
  ];

  const addPage = (pageType = 'content') => {
    const newPage = {
      id: pages.length + 1,
      type: pageType,
      title: `Page ${pages.length + 1}`,
      elements: [],
      backgroundImage: '',
      content: getDefaultContent(pageType)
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
      width: elementType === 'text' ? 300 : 200,
      height: elementType === 'text' ? 80 : 100,
      content: getDefaultElementContent(elementType),
      style: getDefaultElementStyle(elementType)
    };

    const updatedPages = [...pages];
    updatedPages[selectedPage].elements = updatedPages[selectedPage].elements || [];
    updatedPages[selectedPage].elements.push(newElement);
    setPages(updatedPages);
    setSelectedElement(newElement.id);
    toast.success(`${elementType} element added!`);
  };

  const updateElement = (elementId, updates) => {
    const updatedPages = [...pages];
    const elementIndex = updatedPages[selectedPage].elements.findIndex(el => el.id === elementId);
    if (elementIndex !== -1) {
      updatedPages[selectedPage].elements[elementIndex] = {
        ...updatedPages[selectedPage].elements[elementIndex],
        ...updates
      };
      setPages(updatedPages);
    }
  };

  const deleteElement = (elementId) => {
    const updatedPages = [...pages];
    updatedPages[selectedPage].elements = updatedPages[selectedPage].elements.filter(el => el.id !== elementId);
    setPages(updatedPages);
    setSelectedElement(null);
    toast.success('Element deleted!');
  };

  const updatePageContent = (pageIndex, contentUpdate) => {
    const updatedPages = [...pages];
    updatedPages[pageIndex].content = {
      ...updatedPages[pageIndex].content,
      ...contentUpdate
    };
    setPages(updatedPages);
    toast.success('Page content updated!');
  };

  const updatePageBackground = (pageIndex, backgroundImage) => {
    const updatedPages = [...pages];
    updatedPages[pageIndex].backgroundImage = backgroundImage;
    setPages(updatedPages);
    toast.success('Background updated!');
  };

  const saveAsCustomTemplate = () => {
    const templateName = prompt('Enter template name:');
    if (!templateName) return;

    const customTemplate = {
      id: `custom-${Date.now()}`,
      name: templateName,
      category: 'custom',
      thumbnail: pages[0]?.backgroundImage || 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=300&q=80',
      pages: pages.map(page => ({
        type: page.type,
        title: page.title,
        backgroundImage: page.backgroundImage,
        content: page.content
      })),
      isCustom: true,
      createdAt: new Date().toISOString()
    };

    const updatedCustomTemplates = [...customTemplates, customTemplate];
    setCustomTemplates(updatedCustomTemplates);
    localStorage.setItem('flipmag-custom-templates', JSON.stringify(updatedCustomTemplates));
    toast.success(`Custom template "${templateName}" saved!`);
  };

  const loadCustomTemplates = () => {
    const saved = localStorage.getItem('flipmag-custom-templates');
    if (saved) {
      setCustomTemplates(JSON.parse(saved));
    }
  };

  const deleteCustomTemplate = (templateId) => {
    const updatedCustomTemplates = customTemplates.filter(t => t.id !== templateId);
    setCustomTemplates(updatedCustomTemplates);
    localStorage.setItem('flipmag-custom-templates', JSON.stringify(updatedCustomTemplates));
    toast.success('Custom template deleted!');
  };

  // Load custom templates on component mount
  React.useEffect(() => {
    loadCustomTemplates();
  }, []);

  const getDefaultContent = (pageType) => {
    switch (pageType) {
      case 'cover':
        return { title: 'Magazine Title', subtitle: 'Your Subtitle', issue: 'Issue #1', date: 'March 2025' };
      case 'property-details':
        return { title: 'Property Details', price: '$500,000', bedrooms: '3', bathrooms: '2', sqft: '1,500' };
      case 'itinerary':
        return { title: 'Travel Itinerary', days: '7 Days', destination: 'Paris, France' };
      case 'services':
        return { title: 'Our Services', description: 'Professional services tailored to your needs' };
      default:
        return { title: 'Page Title', content: 'Your content goes here...' };
    }
  };

  const getDefaultElementContent = (elementType) => {
    switch (elementType) {
      case 'text': return 'Click to edit this text';
      case 'heading': return 'Your Heading Here';
      case 'image': return 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?auto=format&fit=crop&w=400&q=80';
      case 'video': return 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4';
      case 'button': return 'Button Text';
      default: return '';
    }
  };

  const getDefaultElementStyle = (elementType) => {
    switch (elementType) {
      case 'text': return { fontSize: '16px', color: '#333333', fontFamily: 'Arial', lineHeight: '1.5' };
      case 'heading': return { fontSize: '32px', color: '#000000', fontFamily: 'Arial', fontWeight: 'bold' };
      case 'button': return { backgroundColor: '#3B82F6', color: '#FFFFFF', padding: '10px 20px', borderRadius: '8px' };
      default: return {};
    }
  };

  const applyTemplate = (template) => {
    const templatePages = template.pages.map((page, index) => ({
      id: index + 1,
      type: page.type,
      title: page.title,
      elements: [],
      backgroundImage: page.backgroundImage || '',
      content: getDefaultContent(page.type)
    }));

    setPages(templatePages);
    setMagazineData({
      title: template.name,
      subtitle: `Professional ${template.category} publication`,
      category: template.category
    });
    setSelectedTemplate(template);
    toast.success(`${template.name} template applied!`);
  };

  const handleImageUpload = (elementId) => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = 'image/*';
    input.onchange = (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (event) => {
          updateElement(elementId, { content: event.target.result });
          toast.success('Image uploaded!');
        };
        reader.readAsDataURL(file);
      }
    };
    input.click();
  };

  const saveDocument = () => {
    const magazineDocument = {
      ...magazineData,
      pages: pages,
      lastModified: new Date().toISOString()
    };
    localStorage.setItem('magazine-draft', JSON.stringify(magazineDocument));
    toast.success('Magazine saved successfully!');
  };

  const previewDocument = () => {
    const previewData = { ...magazineData, pages };
    sessionStorage.setItem('magazine-preview', JSON.stringify(previewData));
    window.open('/magazine/preview', '_blank');
    toast.success('Opening preview...');
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      {/* Editor Toolbar */}
      <div className="bg-white border-b border-gray-200 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-semibold text-gray-900">Magazine Editor</h1>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm"><Undo className="w-4 h-4" /></Button>
              <Button variant="outline" size="sm"><Redo className="w-4 h-4" /></Button>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <Button variant="outline" onClick={previewDocument}>
              <Eye className="w-4 h-4 mr-2" />Preview
            </Button>
            <Button onClick={saveDocument} className="bg-purple-600 hover:bg-purple-700">
              <Save className="w-4 h-4 mr-2" />Save
            </Button>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100vh-140px)]">
        {/* Left Sidebar - Tools */}
        <div className="w-80 bg-white border-r border-gray-200 overflow-y-auto">
          <Tabs defaultValue="templates" className="w-full">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="templates">Templates</TabsTrigger>
              <TabsTrigger value="elements">Elements</TabsTrigger>
              <TabsTrigger value="properties">Properties</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            
            <TabsContent value="templates" className="p-4">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Choose Template</h3>
                  <Button 
                    onClick={saveAsCustomTemplate} 
                    size="sm" 
                    className="bg-green-600 hover:bg-green-700"
                  >
                    <Save className="w-3 h-3 mr-1" />
                    Save Current
                  </Button>
                </div>
                
                {/* Category Filter */}
                <div className="mb-4">
                  <select 
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                    onChange={(e) => {
                      const category = e.target.value;
                      // Filter templates by category
                    }}
                  >
                    <option value="">All Categories</option>
                    <option value="fashion">Fashion</option>
                    <option value="real-estate">Real Estate</option>
                    <option value="travel">Travel</option>
                    <option value="brochure">Business Brochure</option>
                    <option value="custom">My Templates</option>
                  </select>
                </div>

                {/* Custom Templates Section */}
                {customTemplates.length > 0 && (
                  <div className="mb-6">
                    <h4 className="font-medium text-gray-800 mb-3 flex items-center">
                      <Layers className="w-4 h-4 mr-2" />
                      My Custom Templates
                    </h4>
                    <div className="space-y-3">
                      {customTemplates.map((template) => (
                        <div
                          key={template.id}
                          className={`border rounded-lg p-3 cursor-pointer transition-all hover:border-purple-300 ${
                            selectedTemplate?.id === template.id ? 'border-purple-500 bg-purple-50' : 'border-gray-200'
                          }`}
                        >
                          <div className="flex items-start justify-between">
                            <div className="flex-1" onClick={() => applyTemplate(template)}>
                              <img
                                src={template.thumbnail}
                                alt={template.name}
                                className="w-full h-24 object-cover rounded mb-2"
                              />
                              <h4 className="font-medium text-sm text-gray-900">{template.name}</h4>
                              <p className="text-xs text-gray-500">Custom Template</p>
                              <p className="text-xs text-gray-400">{template.pages.length} pages</p>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={(e) => {
                                e.stopPropagation();
                                deleteCustomTemplate(template.id);
                              }}
                              className="text-red-500 hover:text-red-700 hover:bg-red-50 ml-2"
                            >
                              <Trash2 className="w-3 h-3" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                    <div className="border-t border-gray-200 my-4"></div>
                  </div>
                )}

                {/* Default Templates */}
                <div>
                  <h4 className="font-medium text-gray-800 mb-3">Built-in Templates</h4>
                  <div className="space-y-3">
                    {magazineTemplates.map((template) => (
                      <div
                        key={template.id}
                        className={`border rounded-lg p-3 cursor-pointer transition-all hover:border-purple-300 ${
                          selectedTemplate?.id === template.id ? 'border-purple-500 bg-purple-50' : 'border-gray-200'
                        }`}
                        onClick={() => applyTemplate(template)}
                      >
                        <img
                          src={template.thumbnail}
                          alt={template.name}
                          className="w-full h-24 object-cover rounded mb-2"
                        />
                        <h4 className="font-medium text-sm text-gray-900">{template.name}</h4>
                        <p className="text-xs text-gray-500 capitalize">{template.category}</p>
                        <p className="text-xs text-gray-400">{template.pages.length} pages</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="elements" className="p-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Add Elements</h3>
                <div className="grid grid-cols-2 gap-2">
                  {elementTypes.map((element) => (
                    <Button
                      key={element.type}
                      variant="outline"
                      className="h-20 flex flex-col items-center justify-center gap-2"
                      onClick={() => addElement(element.type)}
                    >
                      <div className={`w-8 h-8 rounded-lg ${element.color} flex items-center justify-center`}>
                        <element.icon className="w-4 h-4 text-white" />
                      </div>
                      <span className="text-xs font-medium">{element.label}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="properties" className="p-4">
              <div className="space-y-4">
                {/* Page Content Editing */}
                <div>
                  <h3 className="font-semibold text-gray-900 mb-3">Page Content</h3>
                  <Card className="p-4">
                    <div className="space-y-4">
                      {/* Page Title */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Page Title</label>
                        <input
                          type="text"
                          value={pages[selectedPage]?.title || ''}
                          onChange={(e) => {
                            const updatedPages = [...pages];
                            updatedPages[selectedPage].title = e.target.value;
                            setPages(updatedPages);
                          }}
                          className="w-full px-3 py-2 border border-gray-300 rounded-md"
                        />
                      </div>

                      {/* Background Image */}
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Background Image URL</label>
                        <div className="flex gap-2">
                          <input
                            type="url"
                            value={pages[selectedPage]?.backgroundImage || ''}
                            onChange={(e) => updatePageBackground(selectedPage, e.target.value)}
                            className="flex-1 px-3 py-2 border border-gray-300 rounded-md"
                            placeholder="Enter image URL"
                          />
                          <Button
                            onClick={() => {
                              const input = document.createElement('input');
                              input.type = 'file';
                              input.accept = 'image/*';
                              input.onchange = (e) => {
                                const file = e.target.files[0];
                                if (file) {
                                  const reader = new FileReader();
                                  reader.onload = (event) => {
                                    updatePageBackground(selectedPage, event.target.result);
                                  };
                                  reader.readAsDataURL(file);
                                }
                              };
                              input.click();
                            }}
                            size="sm"
                            className="bg-blue-500 hover:bg-blue-600"
                          >
                            <Upload className="w-4 h-4" />
                          </Button>
                        </div>
                      </div>

                      {/* Template-specific Content Editing */}
                      {pages[selectedPage]?.type === 'cover' && (
                        <>
                          <div className="border-t border-gray-200 pt-4">
                            <h4 className="font-medium text-gray-800 mb-3">Cover Page Content</h4>
                            <div className="space-y-3">
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Magazine Title</label>
                                <input
                                  type="text"
                                  value={pages[selectedPage]?.content?.title || ''}
                                  onChange={(e) => updatePageContent(selectedPage, { title: e.target.value })}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                />
                              </div>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                                <input
                                  type="text"
                                  value={pages[selectedPage]?.content?.subtitle || ''}
                                  onChange={(e) => updatePageContent(selectedPage, { subtitle: e.target.value })}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                />
                              </div>
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">Issue</label>
                                  <input
                                    type="text"
                                    value={pages[selectedPage]?.content?.issue || ''}
                                    onChange={(e) => updatePageContent(selectedPage, { issue: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                                  <input
                                    type="text"
                                    value={pages[selectedPage]?.content?.date || ''}
                                    onChange={(e) => updatePageContent(selectedPage, { date: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        </>
                      )}

                      {/* Other template types */}
                      {pages[selectedPage]?.type !== 'cover' && pages[selectedPage]?.content && (
                        <div className="border-t border-gray-200 pt-4">
                          <h4 className="font-medium text-gray-800 mb-3">Page Content</h4>
                          {Object.entries(pages[selectedPage].content).map(([key, value]) => (
                            <div key={key} className="mb-3">
                              <label className="block text-sm font-medium text-gray-700 mb-1 capitalize">
                                {key.replace(/([A-Z])/g, ' $1').trim()}
                              </label>
                              {key === 'content' || key === 'description' ? (
                                <textarea
                                  value={value || ''}
                                  onChange={(e) => updatePageContent(selectedPage, { [key]: e.target.value })}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                  rows="3"
                                />
                              ) : (
                                <input
                                  type="text"
                                  value={value || ''}
                                  onChange={(e) => updatePageContent(selectedPage, { [key]: e.target.value })}
                                  className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                />
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  </Card>
                </div>

                {/* Element Properties */}
                {selectedElement ? (
                  <div>
                    <h3 className="font-semibold text-gray-900 mb-3">Element Properties</h3>
                    <Card className="p-4">
                      <div className="space-y-4">
                        {(() => {
                          const element = pages[selectedPage]?.elements?.find(el => el.id === selectedElement);
                          if (!element) return null;
                          
                          return (
                            <>
                              <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Content</label>
                                {element.type === 'text' || element.type === 'heading' ? (
                                  <textarea
                                    value={element.content}
                                    onChange={(e) => updateElement(selectedElement, { content: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                    rows="3"
                                  />
                                ) : element.type === 'image' ? (
                                  <div>
                                    <input
                                      type="url"
                                      value={element.content}
                                      onChange={(e) => updateElement(selectedElement, { content: e.target.value })}
                                      className="w-full px-3 py-2 border border-gray-300 rounded-md mb-2"
                                      placeholder="Image URL"
                                    />
                                    <Button 
                                      onClick={() => handleImageUpload(selectedElement)}
                                      className="w-full bg-blue-500 hover:bg-blue-600"
                                    >
                                      <Upload className="w-4 h-4 mr-2" />
                                      Upload Image
                                    </Button>
                                  </div>
                                ) : (
                                  <input
                                    type="text"
                                    value={element.content}
                                    onChange={(e) => updateElement(selectedElement, { content: e.target.value })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                  />
                                )}
                              </div>
                              
                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">Width</label>
                                  <input
                                    type="number"
                                    value={element.width}
                                    onChange={(e) => updateElement(selectedElement, { width: parseInt(e.target.value) })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                  />
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">Height</label>
                                  <input
                                    type="number"
                                    value={element.height}
                                    onChange={(e) => updateElement(selectedElement, { height: parseInt(e.target.value) })}
                                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                  />
                                </div>
                              </div>
                              
                              {(element.type === 'text' || element.type === 'heading') && (
                                <>
                                  <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Font Size</label>
                                    <input
                                      type="number"
                                      value={parseInt(element.style.fontSize)}
                                      onChange={(e) => updateElement(selectedElement, { 
                                        style: { ...element.style, fontSize: `${e.target.value}px` }
                                      })}
                                      className="w-full px-3 py-2 border border-gray-300 rounded-md"
                                    />
                                  </div>
                                  <div>
                                    <label className="block text-sm font-medium text-gray-700 mb-1">Text Color</label>
                                    <input
                                      type="color"
                                      value={element.style.color}
                                      onChange={(e) => updateElement(selectedElement, { 
                                        style: { ...element.style, color: e.target.value }
                                      })}
                                      className="w-full h-10 border border-gray-300 rounded-md"
                                    />
                                  </div>
                                  <div className="flex gap-2">
                                    <Button
                                      variant={element.style.fontWeight === 'bold' ? 'default' : 'outline'}
                                      size="sm"
                                      onClick={() => updateElement(selectedElement, { 
                                        style: { ...element.style, fontWeight: element.style.fontWeight === 'bold' ? 'normal' : 'bold' }
                                      })}
                                    >
                                      <Bold className="w-4 h-4" />
                                    </Button>
                                    <Button
                                      variant={element.style.fontStyle === 'italic' ? 'default' : 'outline'}
                                      size="sm"
                                      onClick={() => updateElement(selectedElement, { 
                                        style: { ...element.style, fontStyle: element.style.fontStyle === 'italic' ? 'normal' : 'italic' }
                                      })}
                                    >
                                      <Italic className="w-4 h-4" />
                                    </Button>
                                  </div>
                                </>
                              )}
                              
                              <Button
                                onClick={() => deleteElement(selectedElement)}
                                className="w-full bg-red-500 hover:bg-red-600 text-white"
                              >
                                <Trash2 className="w-4 h-4 mr-2" />
                                Delete Element
                              </Button>
                            </>
                          );
                        })()}
                      </div>
                    </Card>
                  </div>
                ) : (
                  <div className="text-center text-gray-500 py-8">
                    <Edit3 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p>Select an element to edit its properties</p>
                  </div>
                )}
              </div>
            </TabsContent>
            
            <TabsContent value="settings" className="p-4">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Magazine Title</label>
                  <input
                    type="text"
                    value={magazineData.title}
                    onChange={(e) => setMagazineData({...magazineData, title: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Subtitle</label>
                  <input
                    type="text"
                    value={magazineData.subtitle}
                    onChange={(e) => setMagazineData({...magazineData, subtitle: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Category</label>
                  <select 
                    value={magazineData.category}
                    onChange={(e) => setMagazineData({...magazineData, category: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md"
                  >
                    <option value="fashion">Fashion</option>
                    <option value="real-estate">Real Estate</option>
                    <option value="travel">Travel</option>
                    <option value="brochure">Business</option>
                    <option value="lifestyle">Lifestyle</option>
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
                className="bg-white shadow-xl rounded-lg overflow-hidden relative"
                style={{ aspectRatio: '2/3', height: '600px' }}
              >
                {/* Background Image */}
                {pages[selectedPage]?.backgroundImage && (
                  <img
                    src={pages[selectedPage].backgroundImage}
                    alt="Background"
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
                
                {/* Page Content */}
                <div className="relative w-full h-full p-8">
                  {pages[selectedPage]?.type === 'cover' && (
                    <div className="flex flex-col justify-end h-full text-white">
                      <div 
                        className="cursor-text hover:bg-black/10 rounded p-2 transition-colors"
                        onClick={() => setIsEditingPageContent(true)}
                      >
                        <h1 className="text-4xl font-bold mb-2">
                          {pages[selectedPage].content?.title || 'Magazine Title'}
                        </h1>
                        <p className="text-xl mb-4">
                          {pages[selectedPage].content?.subtitle || 'Subtitle'}
                        </p>
                        <div className="text-sm opacity-75">
                          {pages[selectedPage].content?.issue || 'Issue #1'} • {pages[selectedPage].content?.date || new Date().toLocaleDateString()}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Non-cover pages with editable content */}
                  {pages[selectedPage]?.type !== 'cover' && pages[selectedPage]?.content && (
                    <div className="text-gray-800">
                      <div 
                        className="cursor-text hover:bg-gray-100/50 rounded p-2 transition-colors"
                        onClick={() => setIsEditingPageContent(true)}
                      >
                        <h2 className="text-2xl font-bold mb-4">
                          {pages[selectedPage].content?.title || 'Page Title'}
                        </h2>
                        {pages[selectedPage].content?.content && (
                          <div className="text-base leading-relaxed mb-4">
                            {pages[selectedPage].content.content}
                          </div>
                        )}
                        {pages[selectedPage].content?.description && (
                          <div className="text-sm text-gray-600">
                            {pages[selectedPage].content.description}
                          </div>
                        )}
                      </div>
                    </div>
                  )}
                  
                  {/* Dynamic Elements */}
                  {pages[selectedPage]?.elements?.map((element) => (
                    <div
                      key={element.id}
                      className={`absolute cursor-pointer border-2 transition-all ${
                        selectedElement === element.id 
                          ? 'border-purple-500 shadow-lg' 
                          : 'border-transparent hover:border-purple-300'
                      }`}
                      style={{
                        left: `${element.x}px`,
                        top: `${element.y}px`,
                        width: `${element.width}px`,
                        height: `${element.height}px`,
                        ...element.style
                      }}
                      onClick={() => setSelectedElement(element.id)}
                      onMouseDown={(e) => {
                        // Enable dragging
                        e.preventDefault();
                        let isDragging = false;
                        const rect = e.currentTarget.getBoundingClientRect();
                        const startX = e.clientX - rect.left;
                        const startY = e.clientY - rect.top;
                        
                        const handleMouseMove = (moveEvent) => {
                          if (!isDragging) {
                            isDragging = true;
                          }
                          
                          const parentRect = moveEvent.currentTarget.parentElement.getBoundingClientRect();
                          const newX = Math.max(0, Math.min(moveEvent.clientX - parentRect.left - startX, parentRect.width - element.width));
                          const newY = Math.max(0, Math.min(moveEvent.clientY - parentRect.top - startY, parentRect.height - element.height));
                          
                          updateElement(element.id, { x: newX, y: newY });
                        };

                        const handleMouseUp = () => {
                          document.removeEventListener('mousemove', handleMouseMove);
                          document.removeEventListener('mouseup', handleMouseUp);
                          document.body.style.cursor = 'default';
                        };

                        document.addEventListener('mousemove', handleMouseMove);
                        document.addEventListener('mouseup', handleMouseUp);
                        document.body.style.cursor = 'grabbing';
                      }}
                    >
                      {/* Resize handles when selected */}
                      {selectedElement === element.id && (
                        <>
                          <div className="absolute -top-1 -left-1 w-3 h-3 bg-purple-500 rounded-full cursor-nw-resize"></div>
                          <div className="absolute -top-1 -right-1 w-3 h-3 bg-purple-500 rounded-full cursor-ne-resize"></div>
                          <div className="absolute -bottom-1 -left-1 w-3 h-3 bg-purple-500 rounded-full cursor-sw-resize"></div>
                          <div className="absolute -bottom-1 -right-1 w-3 h-3 bg-purple-500 rounded-full cursor-se-resize"></div>
                        </>
                      )}
                      
                      {element.type === 'text' || element.type === 'heading' ? (
                        <div 
                          style={element.style}
                          className="w-full h-full flex items-center"
                          onDoubleClick={() => {
                            // Enable inline editing
                            const newContent = prompt('Edit text:', element.content);
                            if (newContent !== null) {
                              updateElement(element.id, { content: newContent });
                            }
                          }}
                        >
                          {element.content}
                        </div>
                      ) : element.type === 'image' ? (
                        <img 
                          src={element.content} 
                          alt="" 
                          className="w-full h-full object-cover rounded"
                          onDoubleClick={() => {
                            const newUrl = prompt('Edit image URL:', element.content);
                            if (newUrl !== null) {
                              updateElement(element.id, { content: newUrl });
                            }
                          }}
                        />
                      ) : element.type === 'video' ? (
                        <video src={element.content} className="w-full h-full object-cover rounded" controls />
                      ) : element.type === 'button' ? (
                        <button 
                          style={element.style} 
                          className="w-full h-full rounded"
                          onDoubleClick={() => {
                            const newText = prompt('Edit button text:', element.content);
                            if (newText !== null) {
                              updateElement(element.id, { content: newText });
                            }
                          }}
                        >
                          {element.content}
                        </button>
                      ) : null}
                    </div>
                  ))}

                  {/* Click to add indicator when no elements */}
                  {(!pages[selectedPage]?.elements || pages[selectedPage].elements.length === 0) && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="text-center text-gray-400 pointer-events-none">
                        <Plus className="w-16 h-16 mx-auto mb-4 opacity-50" />
                        <p className="text-lg">Add elements from the sidebar</p>
                        <p className="text-sm">or double-click existing content to edit</p>
                      </div>
                    </div>
                  )}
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
              <Button size="sm" onClick={() => addPage()}>
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            
            <div className="space-y-3">
              {pages.map((page, index) => (
                <motion.div
                  key={page.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className={`border-2 rounded-lg p-3 cursor-pointer transition-all group ${
                    selectedPage === index ? 'border-purple-300 bg-purple-50' : 'border-gray-200 hover:border-gray-300'
                  }`}
                  onClick={() => setSelectedPage(index)}
                >
                  <div className="aspect-[2/3] bg-gray-100 rounded mb-2 relative overflow-hidden">
                    {page.backgroundImage ? (
                      <img src={page.backgroundImage} alt="" className="w-full h-full object-cover" />
                    ) : (
                      <div className="flex items-center justify-center h-full text-xs text-gray-400">
                        {page.type === 'cover' ? 'Cover' : `Page ${index + 1}`}
                      </div>
                    )}
                    
                    <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          deletePage(index);
                        }}
                        className="w-6 h-6 p-0 bg-white/80 hover:bg-white text-red-500"
                      >
                        <Trash2 className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="text-center">
                    <span className="text-sm font-medium text-gray-700">
                      {page.title}
                    </span>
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