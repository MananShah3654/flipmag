import React, { useState, useRef, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import HTMLFlipBook from 'react-pageflip';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, 
  ChevronRight, 
  Home, 
  Share2, 
  Download, 
  Fullscreen, 
  Volume2, 
  VolumeX,
  Play,
  Pause,
  Eye,
  Heart,
  MessageCircle,
  Bookmark,
  ZoomIn,
  ZoomOut,
  RotateCcw
} from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import mockData from '../data/mockData';
import MagazinePage from '../components/MagazinePage';
import TableOfContents from '../components/TableOfContents';
import SocialShareModal from '../components/SocialShareModal';

const MagazineViewer = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const flipBookRef = useRef();
  
  const [currentPage, setCurrentPage] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [showTOC, setShowTOC] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isFavorited, setIsFavorited] = useState(false);
  const [magazine, setMagazine] = useState(null);
  const [magazinePages, setMagazinePages] = useState([]);
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    // Check if this is a preview from the editor
    const previewData = sessionStorage.getItem('magazine-preview');
    
    if (previewData) {
      // Use editor data for preview
      const editorMagazine = JSON.parse(previewData);
      setMagazine(editorMagazine);
      setMagazinePages(editorMagazine.pages || []);
      setTotalPages(editorMagazine.pages?.length || 0);
    } else {
      // Use mock data for regular viewing
      const foundMagazine = mockData.magazines.find(m => m.id === id) || mockData.magazines[0];
      setMagazine(foundMagazine);
      setMagazinePages(mockData.magazinePages);
      setTotalPages(mockData.magazinePages.length);
    }
  }, [id]);

  const nextPage = () => {
    if (flipBookRef.current) {
      try {
        flipBookRef.current.pageFlip().flipNext();
      } catch (error) {
        console.error('Error flipping to next page:', error);
      }
    }
  };

  const prevPage = () => {
    if (flipBookRef.current) {
      try {
        flipBookRef.current.pageFlip().flipPrev();
      } catch (error) {
        console.error('Error flipping to previous page:', error);
      }
    }
  };

  const goToPage = (pageNumber) => {
    if (flipBookRef.current) {
      try {
        flipBookRef.current.pageFlip().flip(pageNumber);
      } catch (error) {
        console.error('Error flipping to page:', pageNumber, error);
      }
    }
    setShowTOC(false);
  };

  const onFlip = (e) => {
    setCurrentPage(e.data);
  };

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // Listen for fullscreen changes
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => {
      document.removeEventListener('fullscreenchange', handleFullscreenChange);
    };
  }, []);

  const handleZoomIn = () => {
    setZoom(prev => Math.min(prev + 0.2, 2));
  };

  const handleZoomOut = () => {
    setZoom(prev => Math.max(prev - 0.2, 0.5));
  };

  const resetZoom = () => {
    setZoom(1);
  };

  if (!magazine) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-gray-900 relative overflow-hidden">
      {/* Background with subtle animation */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800 to-black">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiMyMjIiIGZpbGwtb3BhY2l0eT0iMC4xIj48Y2lyY2xlIGN4PSIzMCIgY3k9IjMwIiByPSIxLjUiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20"></div>
      </div>

      {/* Top Navigation - Hide in fullscreen or show as overlay */}
      {!isFullscreen && (
        <motion.div 
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          className="relative z-50 bg-black/20 backdrop-blur-sm border-b border-white/10"
        >
          <div className="max-w-7xl mx-auto px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/')}
                  className="text-white hover:bg-white/10"
                >
                  <Home className="w-4 h-4 mr-2" />
                  Home
                </Button>
                
                <div className="h-6 w-px bg-white/20"></div>
                
                <h1 className="text-white font-medium">{magazine.title}</h1>
              </div>

              <div className="flex items-center gap-2">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleZoomOut}
                  className="text-white hover:bg-white/10"
                >
                  <ZoomOut className="w-4 h-4" />
                </Button>
                
                <span className="text-white text-sm font-medium min-w-[60px] text-center">
                  {Math.round(zoom * 100)}%
                </span>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleZoomIn}
                  className="text-white hover:bg-white/10"
                >
                  <ZoomIn className="w-4 h-4" />
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={resetZoom}
                  className="text-white hover:bg-white/10"
                >
                  <RotateCcw className="w-4 h-4" />
                </Button>
                
                <div className="h-6 w-px bg-white/20"></div>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowTOC(!showTOC)}
                  className="text-white hover:bg-white/10"
                >
                  Contents
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setIsFavorited(!isFavorited)}
                  className="text-white hover:bg-white/10"
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current text-red-500' : ''}`} />
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setShowShareModal(true)}
                  className="text-white hover:bg-white/10"
                >
                  <Share2 className="w-4 h-4" />
                </Button>
                
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={toggleFullscreen}
                  className="text-white hover:bg-white/10"
                >
                  <Fullscreen className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Fullscreen Controls Overlay */}
      {isFullscreen && (
        <div className="fullscreen-controls">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowTOC(!showTOC)}
            className="text-white hover:bg-white/20 bg-black/40 backdrop-blur-sm"
          >
            Contents
          </Button>
          
          <Button
            variant="ghost"
            size="sm"
            onClick={toggleFullscreen}
            className="text-white hover:bg-white/20 bg-black/40 backdrop-blur-sm"
          >
            <Fullscreen className="w-4 h-4" />
          </Button>
        </div>
      )}

      {/* Magazine Container with Perfect Fullscreen Support */}
      <div className={`relative z-10 flex items-center justify-center ${
        isFullscreen ? 'h-screen w-screen fixed inset-0 bg-black' : 'min-h-[calc(100vh-80px)] p-6'
      }`}>
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: zoom, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative magazine-flipbook-container"
          style={{ transform: `scale(${zoom})` }}
        >
          <HTMLFlipBook
            ref={flipBookRef}
            width={isFullscreen ? 800 : 600}
            height={isFullscreen ? 1000 : 800}
            size="fixed"
            minWidth={400}
            maxWidth={1200}
            minHeight={500}
            maxHeight={1400}
            drawShadow={true}
            maxShadowOpacity={0.3}
            shadowOpacity={0.2}
            showCover={true}
            mobileScrollSupport={false}
            onFlip={onFlip}
            className={`magazine-flipbook-clean ${isFullscreen ? 'fullscreen-magazine' : ''}`}
            startPage={0}
            flippingTime={1000}
            usePortrait={false}
            startZIndex={0}
            autoSize={false}
            clickEventForward={true}
            useMouseEvents={true}
            swipeDistance={50}
            showPageCorners={false}
            disableFlipByClick={false}
            style={{
              boxShadow: isFullscreen ? '0 20px 80px rgba(0,0,0,0.6)' : 'none'
            }}
          >
            {mockData.magazinePages && mockData.magazinePages.map((page, index) => (
              <div key={index} className="magazine-page-wrapper">
                <MagazinePage 
                  pageData={page} 
                  pageNumber={index}
                  isActive={Math.abs(currentPage - index) <= 1}
                />
              </div>
            ))}
          </HTMLFlipBook>
        </motion.div>
      </div>

      {/* Navigation Controls - Always visible but positioned differently in fullscreen */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className={isFullscreen ? "fullscreen-navigation" : "fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50"}
      >
        <Card className={`${isFullscreen ? 'bg-black/40 backdrop-blur-sm border-white/20' : 'bg-black/20 backdrop-blur-sm border-white/10'} p-4`}>
          <div className="flex items-center gap-6">
            <Button
              variant="ghost"
              size="sm"
              onClick={prevPage}
              disabled={currentPage === 0}
              className={`${isFullscreen ? 'text-white hover:bg-white/20' : 'text-white hover:bg-white/10'} disabled:opacity-50`}
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            
            <div className="flex items-center gap-4">
              <span className={`${isFullscreen ? 'text-white' : 'text-white'} text-sm font-medium`}>
                Page {currentPage + 1} of {totalPages}
              </span>
              <div className={`h-4 w-px ${isFullscreen ? 'bg-white/30' : 'bg-white/20'}`}></div>
              <span className={`${isFullscreen ? 'text-white/90' : 'text-white'} text-xs opacity-75`}>
                {magazine?.title}
              </span>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={nextPage}
              disabled={currentPage >= totalPages - 1}
              className={`${isFullscreen ? 'text-white hover:bg-white/20' : 'text-white hover:bg-white/10'} disabled:opacity-50`}
            >
              <ChevronRight className="w-5 h-5" />
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Reading Progress */}
      <div className="fixed top-0 left-0 right-0 h-1 bg-black/20 z-40">
        <motion.div
          className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
          initial={{ width: 0 }}
          animate={{ width: `${((currentPage + 1) / totalPages) * 100}%` }}
          transition={{ duration: 0.3 }}
        />
      </div>

      {/* Table of Contents */}
      <AnimatePresence>
        {showTOC && (
          <TableOfContents
            magazine={magazine}
            currentPage={currentPage}
            onPageSelect={goToPage}
            onClose={() => setShowTOC(false)}
          />
        )}
      </AnimatePresence>

      {/* Social Share Modal */}
      <AnimatePresence>
        {showShareModal && (
          <SocialShareModal
            magazine={magazine}
            onClose={() => setShowShareModal(false)}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default MagazineViewer;