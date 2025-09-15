import React, { useState, useRef, useEffect } from 'react';
import { Play, Pause, Volume2, Maximize, Settings, Search, Share, MoreHorizontal } from 'lucide-react';
import { Button } from './ui/button';
import Header from './Header';
import CommentsSidebar from './CommentsSidebar';
import VideoControls from './VideoControls';
import ReactionBar from './ReactionBar';
import mockData from '../data/mockData';

const VideoViewer = () => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(1);
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = useRef(null);

  const video = mockData.video;

  const togglePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      setCurrentTime(videoRef.current.currentTime);
    }
  };

  const handleLoadedMetadata = () => {
    if (videoRef.current) {
      setDuration(videoRef.current.duration);
    }
  };

  const handleSeek = (newTime) => {
    if (videoRef.current) {
      videoRef.current.currentTime = newTime;
      setCurrentTime(newTime);
    }
  };

  const handleVolumeChange = (newVolume) => {
    if (videoRef.current) {
      videoRef.current.volume = newVolume;
      setVolume(newVolume);
      setIsMuted(newVolume === 0);
    }
  };

  const toggleMute = () => {
    if (videoRef.current) {
      const newMuted = !isMuted;
      videoRef.current.muted = newMuted;
      setIsMuted(newMuted);
    }
  };

  const toggleFullscreen = () => {
    if (videoRef.current) {
      if (document.fullscreenElement) {
        document.exitFullscreen();
      } else {
        videoRef.current.requestFullscreen();
      }
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="flex max-w-7xl mx-auto p-4 gap-6">
        {/* Video Player Section */}
        <div className="flex-1">
          <div className="relative bg-black rounded-lg overflow-hidden shadow-lg">
            <video
              ref={videoRef}
              className="w-full aspect-[16/10] object-cover"
              poster={video.thumbnail}
              onTimeUpdate={handleTimeUpdate}
              onLoadedMetadata={handleLoadedMetadata}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
            >
              <source src={video.videoUrl} type="video/mp4" />
              Your browser does not support the video tag.
            </video>

            {/* Play Button Overlay */}
            {!isPlaying && (
              <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-20">
                <button
                  onClick={togglePlayPause}
                  className="w-20 h-20 bg-white bg-opacity-90 hover:bg-opacity-100 rounded-full flex items-center justify-center transition-all duration-200 hover:scale-105 shadow-lg"
                >
                  <Play className="w-10 h-10 text-blue-600 ml-1" fill="currentColor" />
                </button>
              </div>
            )}

            {/* Video Controls */}
            <VideoControls
              isPlaying={isPlaying}
              currentTime={currentTime}
              duration={duration}
              volume={volume}
              isMuted={isMuted}
              onPlayPause={togglePlayPause}
              onSeek={handleSeek}
              onVolumeChange={handleVolumeChange}
              onToggleMute={toggleMute}
              onToggleFullscreen={toggleFullscreen}
            />
          </div>

          {/* Reaction Bar */}
          <ReactionBar reactions={video.reactions} />

          {/* Video Title */}
          <div className="mt-4">
            <h1 className="text-xl font-medium text-gray-800">
              {video.title}
            </h1>
          </div>
        </div>

        {/* Comments Sidebar */}
        <CommentsSidebar comments={video.comments} />
      </main>
    </div>
  );
};

export default VideoViewer;