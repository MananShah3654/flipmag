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
  ShoppingBag
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import Header from '../components/Header';
import TemplateSelector from '../components/TemplateSelector';
import PageEditor from '../components/PageEditor';
import toast from 'react-hot-toast';
import mockData from '../data/mockData';

const MagazineEditor = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  const [selectedPage, setSelectedPage] = useState(0);
  const [selectedElement, setSelectedElement] = useState(null);
  const [selectedTemplate, setSelectedTemplate] = useState(null);
  const [magazineData, setMagazineData] = useState({
    title: 'New Fashion Magazine',
    subtitle: 'Create your stunning digital magazine',
    category: 'fashion',
    pages: []
  });
  
  const [pages, setPages] = useState([
    {
      id: 1,
      type: 'cover',
      title: 'Cover Page',
      elements: [],
      backgroundImage: '',
      content: {}
    },
    {
      id: 2,
      type: 'content',
      title: 'Page 2',
      elements: [],
      backgroundImage: '',
      content: {}
    }
  ]);

  const elementTypes = [
    { type: 'text', icon: Type, label: 'Text', color: 'bg-blue-500' },
    { type: 'heading', icon: FileText, label: 'Heading', color: 'bg-indigo-500' },
    { type: 'image', icon: Image, label: 'Image', color: 'bg-green-500' },
    { type: 'video', icon: Video, label: 'Video', color: 'bg-red-500' },
    { type: 'gallery', icon: Grid, label: 'Gallery', color: 'bg-purple-500' },
    { type: 'layout', icon: Layout, label: 'Layout', color: 'bg-orange-500' }
  ];

  const pageTypes = [
    { type: 'cover', label: 'Magazine Cover', icon: FileText },
    { type: 'toc', label: 'Table of Contents', icon: List },
    { type: 'content', label: 'Article Page', icon: FileText },
    { type: 'spread-left', label: 'Left Spread', icon: Layers },
    { type: 'spread-right', label: 'Right Spread', icon: Layers },
    { type: 'shopping', label: 'Shopping Guide', icon: ShoppingBag },
    { type: 'back-cover', label: 'Back Cover', icon: FileText }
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

  const duplicatePage = (pageIndex) => {
    const pageToClone = pages[pageIndex];
    const newPage = {
      ...pageToClone,
      id: pages.length + 1,
      title: `${pageToClone.title} (Copy)`
    };
    const newPages = [...pages];
    newPages.splice(pageIndex + 1, 0, newPage);
    setPages(newPages);
    toast.success('Page duplicated!');
  };

  const addElement = (elementType) => {
    const newElement = {
      id: Date.now(),
      type: elementType,
      x: 50,
      y: 50,
      width: 200,
      height: 100,
      content: getDefaultElementContent(elementType),
      style: getDefaultElementStyle(elementType)
    };

    const updatedPages = [...pages];
    updatedPages[selectedPage].elements.push(newElement);
    setPages(updatedPages);
    setSelectedElement(newElement.id);
    toast.success(`${elementType} element added!`);
  };

  const getDefaultContent = (pageType) => {
    switch (pageType) {
      case 'cover':
        return {
          title: 'Magazine Title',
          subtitle: 'Issue Description',
          issue: 'Issue #1',
          date: new Date().toLocaleDateString('en-US', { month: 'long', year: 'numeric' })
        };
      case 'toc':
        return {
          title: 'Contents',
          subtitle: 'This Issue',
          sections: []
        };
      case 'shopping':
        return {
          title: 'Shopping Guide',
          subtitle: 'Featured Products',
          products: []
        };
      default:
        return {
          title: 'Article Title',
          subtitle: 'Article subtitle',
          content: 'Your article content goes here...'
        };
    }
  };

  const getDefaultElementContent = (elementType) => {
    switch (elementType) {
      case 'text':
        return 'Your text here';
      case 'heading':
        return 'Your heading here';
      case 'image':
        return '';
      case 'video':
        return '';
      case 'gallery':
        return [];
      default:
        return '';
    }
  };

  const getDefaultElementStyle = (elementType) => {
    switch (elementType) {
      case 'text':
        return { fontSize: '16px', color: '#333333', fontFamily: 'Arial' };
      case 'heading':
        return { fontSize: '32px', color: '#000000', fontFamily: 'Arial', fontWeight: 'bold' };
      case 'image':
        return { borderRadius: '8px' };
      default:
        return {};
    }
  };

  const updatePageContent = (pageIndex, newContent) => {
    const updatedPages = [...pages];
    updatedPages[pageIndex].content = { ...updatedPages[pageIndex].content, ...newContent };
    setPages(updatedPages);
  };

  const saveDocument = () => {
    const magazineDocument = {
      ...magazineData,
      pages: pages,
      lastModified: new Date().toISOString()
    };
    
    console.log('Saving magazine:', magazineDocument);
    toast.success('Magazine saved successfully!');
    
    // Here you would typically send to backend
    // await saveMagazine(magazineDocument);
  };

  const previewDocument = () => {
    // Create a temporary preview URL and navigate
    const previewData = { ...magazineData, pages };
    sessionStorage.setItem('magazine-preview', JSON.stringify(previewData));
    
    toast.success('Opening preview...');
    window.open('/magazine/preview', '_blank');
  };

  const exportDocument = () => {
    const dataStr = JSON.stringify({ ...magazineData, pages }, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `${magazineData.title.replace(/\s+/g, '-').toLowerCase()}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    toast.success('Magazine exported!');
  };

  const importDocument = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        try {
          const imported = JSON.parse(e.target.result);
          setMagazineData({
            title: imported.title || 'Imported Magazine',
            subtitle: imported.subtitle || '',
            category: imported.category || 'fashion'
          });
          setPages(imported.pages || []);
          toast.success('Magazine imported successfully!');
        } catch (error) {
          toast.error('Error importing magazine file');
        }
      };
      reader.readAsText(file);
    }
  };

  const applyTemplate = (template) => {
    if (template) {
      const templatePages = mockData.magazinePages.slice(0, template.pages || 8).map((page, index) => ({
        id: index + 1,
        type: page.type,
        title: `Page ${index + 1}`,
        elements: [],
        backgroundImage: page.backgroundImage || '',
        content: {
          title: page.title || page.header?.title || `Page ${index + 1}`,
          subtitle: page.subtitle || page.header?.subtitle || '',
          content: page.content || ''
        }
      }));
      
      setPages(templatePages);
      setMagazineData({
        title: `${template.name} Magazine`,
        subtitle: `Professional ${template.category} magazine`,
        category: template.category
      });
      setSelectedTemplate(template);
      toast.success(`${template.name} template applied!`);
    }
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
              <Button variant="outline" size="sm" title="Undo">
                <Undo className="w-4 h-4" />
              </Button>
              <Button variant="outline" size="sm" title="Redo">
                <Redo className="w-4 h-4" />
              </Button>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            <input
              type="file"
              accept=".json"
              onChange={importDocument}
              className="hidden"
              id="import-file"
            />
            <Button
              variant="outline"
              onClick={() => document.getElementById('import-file').click()}
            >
              <Upload className="w-4 h-4 mr-2" />
              Import
            </Button>
            
            <Button variant="outline" onClick={exportDocument}>
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            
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
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="elements">Elements</TabsTrigger>
              <TabsTrigger value="templates">Templates</TabsTrigger>
              <TabsTrigger value="pages">Pages</TabsTrigger>
              <TabsTrigger value="settings">Settings</TabsTrigger>
            </TabsList>
            
            <TabsContent value="elements" className="p-4 space-y-4">
              <div>
                <h3 className="font-semibold text-gray-900 mb-3">Add Elements</h3>
                <div className="grid grid-cols-2 gap-2">
                  {elementTypes.map((element) => (
                    <Button
                      key={element.type}
                      variant="outline"
                      className="h-20 flex flex-col items-center justify-center gap-2 hover:bg-gray-50"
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
              <TemplateSelector
                templates={mockData.magazineTemplates}
                onSelectTemplate={applyTemplate}
                selectedTemplate={selectedTemplate}
              />
            </TabsContent>
            
            <TabsContent value="pages" className="p-4">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">Page Types</h3>
                </div>
                
                <div className="space-y-2 mb-6">
                  {pageTypes.map((pageType) => (
                    <Button
                      key={pageType.type}
                      variant="outline"
                      className="w-full justify-start"
                      onClick={() => addPage(pageType.type)}
                    >
                      <pageType.icon className="w-4 h-4 mr-2" />
                      {pageType.label}
                    </Button>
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
                    value={magazineData.title}
                    onChange={(e) => setMagazineData({...magazineData, title: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Subtitle
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                    value={magazineData.subtitle}
                    onChange={(e) => setMagazineData({...magazineData, subtitle: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Category
                  </label>
                  <select 
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                    value={magazineData.category}
                    onChange={(e) => setMagazineData({...magazineData, category: e.target.value})}
                  >
                    <option value="fashion">Fashion</option>
                    <option value="lifestyle">Lifestyle</option>
                    <option value="beauty">Beauty</option>
                    <option value="travel">Travel</option>
                    <option value="tech">Tech</option>
                    <option value="business">Business</option>
                  </select>
                </div>
                
                <div className="pt-4 border-t border-gray-200">
                  <h4 className="font-medium text-gray-900 mb-3">Publication Info</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Issue Number
                      </label>
                      <input
                        type="text"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                        placeholder="Issue #1"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        Publication Date
                      </label>
                      <input
                        type="date"
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </div>

        {/* Main Canvas */}
        <div className="flex-1 bg-gray-100 overflow-auto">
          <PageEditor
            page={pages[selectedPage]}
            onPageUpdate={(updatedPage) => {
              const updatedPages = [...pages];
              updatedPages[selectedPage] = updatedPage;
              setPages(updatedPages);
            }}
          />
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
                  <div className="aspect-[3/4] bg-gray-100 rounded mb-3 relative overflow-hidden">
                    {page.backgroundImage ? (
                      <img
                        src={page.backgroundImage}
                        alt={`Page ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-xs text-gray-400">
                        {page.type === 'cover' ? 'Cover' : `Page ${index + 1}`}
                      </div>
                    )}
                    
                    <div className="absolute top-2 right-2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button
                        size="sm"
                        variant="ghost"
                        onClick={(e) => {
                          e.stopPropagation();
                          duplicatePage(index);
                        }}
                        className="w-6 h-6 p-0 bg-white/80 hover:bg-white"
                      >
                        <Copy className="w-3 h-3" />
                      </Button>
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
                    <span className={`text-sm font-medium ${
                      selectedPage === index ? 'text-purple-700' : 'text-gray-700'
                    }`}>
                      {page.title}
                    </span>
                    <p className="text-xs text-gray-500 capitalize mt-1">
                      {page.type.replace('-', ' ')}
                    </p>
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