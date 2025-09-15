import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize2, ExternalLink, Heart, Share2, ShoppingBag } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';

const MagazinePage = ({ pageData, pageNumber, isActive }) => {
  const [hoveredHotspot, setHoveredHotspot] = useState(null);
  const [playingVideo, setPlayingVideo] = useState(null);
  const [showGallery, setShowGallery] = useState(null);
  const videoRef = useRef(null);

  const handleVideoPlay = (videoId) => {
    if (playingVideo === videoId) {
      setPlayingVideo(null);
      if (videoRef.current) {
        videoRef.current.pause();
      }
    } else {
      setPlayingVideo(videoId);
      if (videoRef.current) {
        videoRef.current.play();
      }
    }
  };

  const handleHotspotClick = (hotspot) => {
    if (hotspot.type === 'gallery') {
      setShowGallery(hotspot);
    } else if (hotspot.type === 'product') {
      // Handle product view
      console.log('Product clicked:', hotspot);
    } else if (hotspot.type === 'link') {
      window.open(hotspot.url, '_blank');
    }
  };

  if (!pageData) {
    return (
      <div className="w-full h-full bg-white flex items-center justify-center">
        <div className="text-gray-400">Page {pageNumber + 1}</div>
      </div>
    );
  }

  return (
    <div className="w-full h-full bg-white relative overflow-hidden shadow-2xl">
      {pageData.type === 'cover' && (
        <div className="relative w-full h-full">
          <img 
            src={pageData.backgroundImage} 
            alt="Cover" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent">
            <div className="absolute bottom-0 left-0 right-0 p-8 text-white">
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 30 }}
                transition={{ delay: 0.5 }}
                className="text-4xl font-bold mb-2"
              >
                {pageData.title}
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
                transition={{ delay: 0.7 }}
                className="text-lg opacity-90"
              >
                {pageData.subtitle}
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
                transition={{ delay: 0.9 }}
                className="mt-4 text-sm opacity-75"
              >
                {pageData.issue} • {pageData.date}
              </motion.div>
            </div>
          </div>
        </div>
      )}

      {pageData.type === 'content' && (
        <div className="w-full h-full p-8 flex flex-col">
          {/* Header */}
          {pageData.header && (
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
              className="mb-6"
            >
              <h2 className="text-3xl font-bold text-gray-900 mb-2">{pageData.header.title}</h2>
              {pageData.header.subtitle && (
                <p className="text-gray-600 text-lg">{pageData.header.subtitle}</p>
              )}
            </motion.div>
          )}

          {/* Content Layout */}
          <div className="flex-1 flex flex-col gap-6 relative">
            {/* Main Image with Hotspots */}
            {pageData.mainImage && (
              <div className="relative group">
                <motion.img 
                  src={pageData.mainImage.url} 
                  alt={pageData.mainImage.alt}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.95 }}
                  transition={{ delay: 0.3 }}
                  className="w-full h-64 object-cover rounded-lg shadow-lg"
                />
                
                {/* Hotspots */}
                {pageData.hotspots && pageData.hotspots.map((hotspot, index) => (
                  <motion.button
                    key={index}
                    initial={{ scale: 0 }}
                    animate={{ scale: isActive ? 1 : 0 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="absolute w-8 h-8 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center hover:bg-white hover:scale-110 transition-all duration-200"
                    style={{ 
                      left: `${hotspot.x}%`, 
                      top: `${hotspot.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    onMouseEnter={() => setHoveredHotspot(hotspot)}
                    onMouseLeave={() => setHoveredHotspot(null)}
                    onClick={() => handleHotspotClick(hotspot)}
                  >
                    {hotspot.type === 'product' && <ShoppingBag className="w-4 h-4 text-purple-600" />}
                    {hotspot.type === 'gallery' && <Maximize2 className="w-4 h-4 text-blue-600" />}
                    {hotspot.type === 'link' && <ExternalLink className="w-4 h-4 text-green-600" />}
                  </motion.button>
                ))}

                {/* Hotspot Tooltip */}
                <AnimatePresence>
                  {hoveredHotspot && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.8 }}
                      className="absolute z-10 bg-black/90 text-white px-3 py-2 rounded-lg text-sm font-medium pointer-events-none"
                      style={{ 
                        left: `${hoveredHotspot.x}%`, 
                        top: `${hoveredHotspot.y - 10}%`,
                        transform: 'translate(-50%, -100%)'
                      }}
                    >
                      {hoveredHotspot.title}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )}

            {/* Video Section */}
            {pageData.video && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
                transition={{ delay: 0.4 }}
                className="relative"
              >
                <video
                  ref={videoRef}
                  className="w-full h-48 object-cover rounded-lg shadow-lg"
                  poster={pageData.video.thumbnail}
                  controls={false}
                >
                  <source src={pageData.video.url} type="video/mp4" />
                </video>
                
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button
                    onClick={() => handleVideoPlay(pageData.video.id)}
                    className="w-16 h-16 rounded-full bg-white/90 hover:bg-white shadow-lg"
                  >
                    {playingVideo === pageData.video.id ? 
                      <Pause className="w-6 h-6 text-gray-900" /> : 
                      <Play className="w-6 h-6 text-gray-900 ml-1" />
                    }
                  </Button>
                </div>
              </motion.div>
            )}

            {/* Text Content */}
            {pageData.content && (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
                transition={{ delay: 0.5 }}
                className="flex-1"
              >
                <div className="prose prose-sm max-w-none text-gray-700 leading-relaxed">
                  {pageData.content.split('\n').map((paragraph, index) => (
                    <p key={index} className="mb-4">{paragraph}</p>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Social Actions */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
              transition={{ delay: 0.6 }}
              className="flex items-center justify-between pt-4 border-t border-gray-200"
            >
              <div className="flex items-center gap-4">
                <Button variant="ghost" size="sm" className="text-gray-500 hover:text-red-500">
                  <Heart className="w-4 h-4 mr-2" />
                  Like
                </Button>
                <Button variant="ghost" size="sm" className="text-gray-500 hover:text-blue-500">
                  <Share2 className="w-4 h-4 mr-2" />
                  Share
                </Button>
              </div>
              
              {pageData.pageNumber && (
                <span className="text-xs text-gray-400 font-medium">
                  {pageData.pageNumber}
                </span>
              )}
            </motion.div>
          </div>
        </div>
      )}

      {/* Gallery Modal */}
      <AnimatePresence>
        {showGallery && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setShowGallery(null)}
          >
            <motion.div
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              className="max-w-4xl max-h-full"
              onClick={(e) => e.stopPropagation()}
            >
              <img 
                src={showGallery.image} 
                alt={showGallery.title}
                className="max-w-full max-h-full object-contain rounded-lg"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MagazinePage;