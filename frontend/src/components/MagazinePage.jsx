import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Play, Pause, Volume2, VolumeX, Maximize2, ExternalLink, Heart, Share2, ShoppingBag, Eye, ChevronRight } from 'lucide-react';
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
      console.log('Product clicked:', hotspot);
    } else if (hotspot.type === 'link') {
      window.open(hotspot.url, '_blank');
    }
  };

  // Handle both editor and mock data formats
  const getPageContent = () => {
    // Editor format: pageData has content object and elements array
    if (pageData.content || pageData.elements) {
      return {
        ...pageData,
        title: pageData.content?.title || pageData.title || `Page ${pageNumber + 1}`,
        subtitle: pageData.content?.subtitle || pageData.subtitle || '',
        issue: pageData.content?.issue || pageData.issue || '',
        date: pageData.content?.date || pageData.date || '',
        elements: pageData.elements || []
      };
    }
    // Mock data format
    return pageData;
  };

  const pageContent = getPageContent();

  if (!pageData) {
    return (
      <div className="w-full h-full bg-white flex items-center justify-center">
        <div className="text-gray-400">Page {pageNumber + 1}</div>
      </div>
    );
  }

  // Cover Page
  if (pageContent.type === 'cover') {
    return (
      <div className="w-full h-full bg-white relative overflow-hidden shadow-2xl">
        <div className="relative w-full h-full">
          <img 
            src={pageContent.backgroundImage || 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=800&q=80'} 
            alt="Cover"
            className="w-full h-full object-cover"
          />
          
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          
          <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={isActive ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <h1 className="text-6xl font-bold mb-4 leading-tight">
                {pageContent.title}
              </h1>
              <p className="text-2xl mb-6 opacity-90">
                {pageContent.subtitle}
              </p>
              <div className="flex items-center text-lg opacity-75">
                <span className="mr-4">{pageContent.issue}</span>
                <span>•</span>
                <span className="ml-4">{pageContent.date}</span>
              </div>
            </motion.div>
          </div>

          {/* Render custom elements from editor */}
          {pageContent.elements && pageContent.elements.map((element) => (
            <div
              key={element.id}
              className="absolute"
              style={{
                left: `${element.x}px`,
                top: `${element.y}px`,
                width: `${element.width}px`,
                height: `${element.height}px`,
                ...element.style
              }}
            >
              {element.type === 'text' || element.type === 'heading' ? (
                <div style={element.style}>{element.content}</div>
              ) : element.type === 'image' ? (
                <img src={element.content} alt="" className="w-full h-full object-cover rounded" />
              ) : element.type === 'video' ? (
                <video src={element.content} className="w-full h-full object-cover rounded" controls />
              ) : element.type === 'button' ? (
                <button style={element.style} className="w-full h-full rounded">{element.content}</button>
              ) : null}
            </div>
          ))}
        </div>
      </div>
    );
  }
            src={pageData.backgroundImage} 
            alt="Cover" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent">
            <div className="absolute bottom-0 left-0 right-0 p-12 text-white">
              <motion.h1 
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 30 }}
                transition={{ delay: 0.5 }}
                className="text-6xl font-bold mb-4 leading-tight"
              >
                {pageData.title}
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
                transition={{ delay: 0.7 }}
                className="text-2xl opacity-90 mb-6"
              >
                {pageData.subtitle}
              </motion.p>
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
                transition={{ delay: 0.9 }}
                className="text-lg opacity-75"
              >
                {pageData.issue} • {pageData.date}
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Table of Contents
  if (pageData.type === 'toc') {
    return (
      <div className="w-full h-full bg-white p-12 shadow-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="text-5xl font-bold text-gray-900 mb-4">{pageData.title}</h1>
          <p className="text-xl text-gray-600 mb-12">{pageData.subtitle}</p>
          
          <div className="space-y-6">
            {pageData.sections?.map((section, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : -20 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="flex items-center justify-between py-4 border-b border-gray-200 hover:bg-gray-50 transition-colors rounded-lg px-4 cursor-pointer group"
              >
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 group-hover:text-purple-600 transition-colors">
                    {section.title}
                  </h3>
                  <p className="text-sm text-gray-500 mt-1">{section.category}</p>
                </div>
                <div className="flex items-center gap-3">
                  <span className="text-2xl font-bold text-purple-600">{section.page}</span>
                  <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-purple-600 transition-colors" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    );
  }

  // Shopping Guide Page
  if (pageData.type === 'shopping') {
    return (
      <div className="w-full h-full bg-white p-8 shadow-2xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
          transition={{ delay: 0.3 }}
        >
          <h1 className="text-4xl font-bold text-gray-900 mb-2">{pageData.header.title}</h1>
          <p className="text-xl text-gray-600 mb-8">{pageData.header.subtitle}</p>
          
          <div className="grid grid-cols-2 gap-6 mb-6">
            {pageData.products?.slice(0, 4).map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.9 }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition-all duration-300 cursor-pointer group"
              >
                <div className="aspect-square overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-1">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-2">{product.brand}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-lg font-bold text-purple-600">{product.price}</span>
                    <Button size="sm" className="bg-purple-600 hover:bg-purple-700">
                      <ShoppingBag className="w-3 h-3 mr-1" />
                      Shop
                    </Button>
                  </div>
                  <p className="text-xs text-green-600 mt-2">{product.sustainability}</p>
                </div>
              </motion.div>
            ))}
          </div>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
            transition={{ delay: 0.8 }}
            className="text-gray-700 leading-relaxed"
          >
            {pageData.content}
          </motion.p>
        </motion.div>
      </div>
    );
  }

  // Back Cover
  if (pageData.type === 'back-cover') {
    return (
      <div className="w-full h-full bg-white relative overflow-hidden shadow-2xl">
        <div className="relative w-full h-full">
          <img 
            src={pageData.backgroundImage} 
            alt="Back Cover" 
            className="w-full h-full object-cover opacity-30"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-pink-600/20">
            <div className="flex flex-col items-center justify-center h-full p-12 text-center">
              <motion.h1 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.9 }}
                transition={{ delay: 0.3 }}
                className="text-6xl font-bold text-gray-900 mb-4"
              >
                {pageData.logo}
              </motion.h1>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
                transition={{ delay: 0.5 }}
                className="text-2xl text-gray-700 mb-12"
              >
                {pageData.tagline}
              </motion.p>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
                transition={{ delay: 0.7 }}
                className="bg-white/80 backdrop-blur-sm rounded-lg p-8 mb-8"
              >
                <h3 className="text-xl font-semibold text-gray-900 mb-2">Next Issue</h3>
                <p className="text-lg text-gray-700 mb-1">{pageData.nextIssue?.title}</p>
                <p className="text-gray-600">{pageData.nextIssue?.date}</p>
              </motion.div>
              
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
                transition={{ delay: 0.9 }}
                className="text-gray-600 space-y-2"
              >
                <p>Follow us: {pageData.social?.instagram}</p>
                <p>Visit: {pageData.social?.website}</p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Spread Left Page
  if (pageData.type === 'spread-left') {
    return (
      <div className="w-full h-full bg-white p-8 shadow-2xl">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: isActive ? 1 : 0, x: isActive ? 0 : -20 }}
          transition={{ delay: 0.3 }}
          className="h-full flex flex-col"
        >
          <div className="mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">{pageData.header?.title}</h1>
            <p className="text-xl text-gray-600">{pageData.header?.subtitle}</p>
          </div>
          
          <div className="flex-1 flex flex-col justify-between">
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed mb-8">
              {pageData.content?.split('\n').map((paragraph, index) => (
                <p key={index} className="mb-4">{paragraph}</p>
              ))}
            </div>
            
            {pageData.stats && (
              <div className="grid grid-cols-2 gap-4">
                {pageData.stats.map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 10 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="bg-purple-50 rounded-lg p-4 text-center"
                  >
                    <div className="text-2xl font-bold text-purple-600 mb-1">{stat.value}</div>
                    <div className="text-sm text-gray-600">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            )}
            
            {pageData.gallery && (
              <div className="grid grid-cols-2 gap-4 mb-6">
                {pageData.gallery.map((image, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.9 }}
                    transition={{ delay: 0.5 + index * 0.1 }}
                    className="relative group cursor-pointer"
                  >
                    <img
                      src={image.url}
                      alt={image.caption}
                      className="w-full h-32 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity rounded-lg flex items-end">
                      <p className="text-white text-xs p-2">{image.caption}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    );
  }

  // Spread Right Page
  if (pageData.type === 'spread-right') {
    return (
      <div className="w-full h-full bg-white relative overflow-hidden shadow-2xl">
        {pageData.mainImage && (
          <div className="relative group h-full">
            <motion.img 
              src={pageData.mainImage.url} 
              alt={pageData.mainImage.alt}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: isActive ? 1 : 0, scale: isActive ? 1 : 0.95 }}
              transition={{ delay: 0.3 }}
              className="w-full h-full object-cover"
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
                  className="absolute z-20 bg-black/90 text-white px-4 py-3 rounded-lg text-sm font-medium pointer-events-none max-w-xs"
                  style={{ 
                    left: `${hoveredHotspot.x}%`, 
                    top: `${hoveredHotspot.y - 15}%`,
                    transform: 'translate(-50%, -100%)'
                  }}
                >
                  <div className="font-semibold">{hoveredHotspot.title}</div>
                  {hoveredHotspot.description && (
                    <div className="text-xs opacity-90 mt-1">{hoveredHotspot.description}</div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        )}

        {pageData.video && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
            transition={{ delay: 0.4 }}
            className="relative h-full"
          >
            <video
              ref={videoRef}
              className="w-full h-full object-cover"
              poster={pageData.video.thumbnail}
              controls={false}
            >
              <source src={pageData.video.url} type="video/mp4" />
            </video>
            
            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20">
              <button
                onClick={() => handleVideoPlay(pageData.video.id)}
                className="w-20 h-20 bg-white/90 hover:bg-white rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-xl"
              >
                {playingVideo === pageData.video.id ? 
                  <Pause className="w-8 h-8 text-gray-900" /> : 
                  <Play className="w-8 h-8 text-gray-900 ml-1" />
                }
              </button>
            </div>

            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6">
              <h3 className="text-white text-xl font-semibold mb-2">{pageData.video.title}</h3>
              <p className="text-white/90 text-sm">{pageData.video.description}</p>
            </div>
          </motion.div>
        )}
      </div>
    );
  }

  // Regular Content Page
  return (
    <div className="w-full h-full bg-white p-8 flex flex-col shadow-2xl">
      {/* Header */}
      {pageData.header && (
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
          className="mb-8"
        >
          <h2 className="text-4xl font-bold text-gray-900 mb-2">{pageData.header.title}</h2>
          {pageData.header.subtitle && (
            <p className="text-xl text-gray-600">{pageData.header.subtitle}</p>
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
              className="w-full h-80 object-cover rounded-lg shadow-lg"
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

        {/* Text Content */}
        {pageData.content && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
            transition={{ delay: 0.5 }}
            className="flex-1"
          >
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
              {pageData.content.split('\n').map((paragraph, index) => (
                <p key={index} className="mb-4">{paragraph}</p>
              ))}
            </div>
          </motion.div>
        )}

        {/* Quote */}
        {pageData.quote && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
            transition={{ delay: 0.6 }}
            className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-r-lg"
          >
            <blockquote className="text-xl italic text-gray-800 mb-4">
              "{pageData.quote.text}"
            </blockquote>
            <cite className="text-gray-600 font-medium">
              — {pageData.quote.author}, {pageData.quote.title}
            </cite>
          </motion.div>
        )}

        {/* Author Info */}
        {pageData.author && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
            transition={{ delay: 0.7 }}
            className="flex items-center gap-4 pt-6 border-t border-gray-200"
          >
            <img
              src={pageData.author.signature}
              alt={pageData.author.name}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div>
              <p className="font-semibold text-gray-900">{pageData.author.name}</p>
              <p className="text-sm text-gray-600">{pageData.author.title}</p>
            </div>
          </motion.div>
        )}

        {/* Infographic */}
        {pageData.infographic && (
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: isActive ? 1 : 0, y: isActive ? 0 : 20 }}
            transition={{ delay: 0.6 }}
            className="bg-gray-50 rounded-lg p-6"
          >
            <h3 className="text-xl font-semibold text-gray-900 mb-4">{pageData.infographic.title}</h3>
            <div className="grid grid-cols-2 gap-4">
              {pageData.infographic.stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className={`text-2xl font-bold mb-1 ${
                    stat.trend === 'up' ? 'text-green-600' : 
                    stat.trend === 'down' ? 'text-red-600' : 'text-blue-600'
                  }`}>
                    {stat.value}
                  </div>
                  <div className="text-sm text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* Page Number */}
        <div className="text-center mt-auto pt-4">
          <span className="text-xs text-gray-400 font-medium">
            {pageData.pageNumber || pageNumber + 1}
          </span>
        </div>
      </div>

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