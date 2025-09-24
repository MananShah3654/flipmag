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
  const [zoom, setZoom] = useState(1);

  useEffect(() => {
    const foundMagazine = mockData.magazines.find(m => m.id === id) || mockData.magazines[0];
    setMagazine(foundMagazine);
    setTotalPages(mockData.magazinePages.length);
  }, [id]);

  const nextPage = () => {
    if (currentPage < totalPages - 2) {
      // Add curl animation
      const rightPage = document.querySelector('.magazine-spread .w-1\\/2:last-child');
      if (rightPage) {
        rightPage.classList.add('page-curl-right');
        setTimeout(() => {
          setCurrentPage(currentPage + 2);
          rightPage.classList.remove('page-curl-right');
        }, 750);
      } else {
        setCurrentPage(currentPage + 2);
      }
    }
  };

  const prevPage = () => {
    if (currentPage > 1) {
      // Add curl animation
      const leftPage = document.querySelector('.magazine-spread .w-1\\/2:first-child');
      if (leftPage) {
        leftPage.classList.add('page-curl-left');
        setTimeout(() => {
          setCurrentPage(currentPage - 2);
          leftPage.classList.remove('page-curl-left');
        }, 750);
      } else {
        setCurrentPage(currentPage - 2);
      }
    } else {
      setCurrentPage(0);
    }
  };

  const goToPage = (pageNumber) => {
    // Ensure we land on even page numbers for proper spreads
    const targetPage = pageNumber % 2 === 0 ? pageNumber : pageNumber - 1;
    setCurrentPage(Math.max(0, Math.min(targetPage, totalPages - 2)));
    setShowTOC(false);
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

      {/* Top Navigation */}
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

      {/* Magazine Container */}
      <div className="relative z-10 flex items-center justify-center min-h-[calc(100vh-80px)] p-6 overflow-hidden">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: zoom, opacity: 1 }}
          transition={{ duration: 0.6 }}
          className="relative magazine-container"
          style={{ transform: `scale(${zoom})` }}
        >
          {/* Full Screen Two-Page Spread Container */}
          <div 
            className="flex bg-white rounded-lg shadow-2xl overflow-hidden magazine-spread relative" 
            style={{ 
              width: isFullscreen ? '100vw' : '1400px', 
              height: isFullscreen ? '100vh' : '900px',
              maxWidth: '100vw',
              maxHeight: '100vh'
            }}
          >
            {/* Left Page */}
            <div className={`w-1/2 h-full relative border-r border-gray-300 transition-all duration-1000 ${
              currentPage > 0 ? 'page-flip-left' : ''
            }`}>
              {currentPage > 0 && mockData.magazinePages[currentPage - 1] ? (
                <MagazinePage 
                  pageData={mockData.magazinePages[currentPage - 1]} 
                  pageNumber={currentPage - 1}
                  isActive={true}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">📖</div>
                    <span className="text-gray-500 text-xl font-medium">Inside Front Cover</span>
                  </div>
                </div>
              )}
              
              {/* Page Curl Shadow Effect */}
              <div className="absolute top-0 right-0 w-8 h-full bg-gradient-to-l from-black/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
            
            {/* Right Page */}
            <div className={`w-1/2 h-full relative transition-all duration-1000 ${
              currentPage < mockData.magazinePages.length ? 'page-flip-right' : ''
            }`}>
              {currentPage < mockData.magazinePages.length && mockData.magazinePages[currentPage] ? (
                <MagazinePage 
                  pageData={mockData.magazinePages[currentPage]} 
                  pageNumber={currentPage}
                  isActive={true}
                />
              ) : (
                <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <div className="text-6xl mb-4">📚</div>
                    <span className="text-gray-500 text-xl font-medium">Inside Back Cover</span>
                  </div>
                </div>
              )}
              
              {/* Page Curl Shadow Effect */}
              <div className="absolute top-0 left-0 w-8 h-full bg-gradient-to-r from-black/10 to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
            </div>
            
            {/* Central Spine Shadow */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-2 h-full bg-gradient-to-r from-black/20 via-black/10 to-black/20 pointer-events-none"></div>
          </div>
          
          {/* Page Turn Animation Overlay */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Left page turn effect */}
            <div className="absolute left-0 top-0 w-1/2 h-full bg-gradient-to-r from-transparent via-white/20 to-white/40 opacity-0 transition-opacity duration-1000 page-turn-left"></div>
            
            {/* Right page turn effect */}
            <div className="absolute right-0 top-0 w-1/2 h-full bg-gradient-to-l from-transparent via-white/20 to-white/40 opacity-0 transition-opacity duration-1000 page-turn-right"></div>
          </div>
          
          {/* Page Curl Animation on Click */}
          <div 
            className="absolute left-0 top-0 w-1/2 h-full cursor-pointer z-10"
            onClick={prevPage}
            onMouseEnter={() => {
              const leftCurl = document.querySelector('.page-turn-left');
              if (leftCurl) leftCurl.style.opacity = '0.3';
            }}
            onMouseLeave={() => {
              const leftCurl = document.querySelector('.page-turn-left');
              if (leftCurl) leftCurl.style.opacity = '0';
            }}
          ></div>
          
          <div 
            className="absolute right-0 top-0 w-1/2 h-full cursor-pointer z-10"
            onClick={nextPage}
            onMouseEnter={() => {
              const rightCurl = document.querySelector('.page-turn-right');
              if (rightCurl) rightCurl.style.opacity = '0.3';
            }}
            onMouseLeave={() => {
              const rightCurl = document.querySelector('.page-turn-right');
              if (rightCurl) rightCurl.style.opacity = '0';
            }}
          ></div>
        </motion.div>
      </div>

      {/* Navigation Controls */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        className="fixed bottom-6 left-1/2 transform -translate-x-1/2 z-50"
      >
        <Card className="bg-black/20 backdrop-blur-sm border-white/10 p-4">
          <div className="flex items-center gap-6">
            <Button
              variant="ghost"
              size="sm"
              onClick={prevPage}
              disabled={currentPage <= 0}
              className="text-white hover:bg-white/10 disabled:opacity-50"
            >
              <ChevronLeft className="w-5 h-5" />
            </Button>
            
            <div className="flex items-center gap-4">
              <span className="text-white text-sm font-medium">
                Spread {Math.floor(currentPage / 2) + 1} of {Math.ceil(totalPages / 2)}
              </span>
              <div className="h-4 w-px bg-white/20"></div>
              <span className="text-white text-xs opacity-75">
                Pages {currentPage === 0 ? 'Cover' : currentPage} - {currentPage + 1 > totalPages ? 'Back' : currentPage + 1}
              </span>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={nextPage}
              disabled={currentPage >= totalPages - 2}
              className="text-white hover:bg-white/10 disabled:opacity-50"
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