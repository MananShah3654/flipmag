import React, { useState } from 'react';
import { Play, Pause, Volume2, VolumeX, Maximize, Settings, Search, Share, MoreHorizontal, SkipBack, SkipForward } from 'lucide-react';

const VideoControls = ({
  isPlaying,
  currentTime,
  duration,
  volume,
  isMuted,
  onPlayPause,
  onSeek,
  onVolumeChange,
  onToggleMute,
  onToggleFullscreen
}) => {
  const [showVolumeSlider, setShowVolumeSlider] = useState(false);

  const formatTime = (time) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const handleProgressClick = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const percent = (e.clientX - rect.left) / rect.width;
    onSeek(percent * duration);
  };

  return (
    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-4">
      {/* Progress Bar */}
      <div className="mb-3">
        <div
          className="w-full h-1 bg-white/30 rounded-full cursor-pointer"
          onClick={handleProgressClick}
        >
          <div
            className="h-full bg-white rounded-full relative"
            style={{ width: `${(currentTime / duration) * 100}%` }}
          >
            <div className="absolute right-0 top-1/2 transform translate-x-1/2 -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg"></div>
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-between">
        {/* Left Controls */}
        <div className="flex items-center space-x-3">
          {/* Play/Pause */}
          <button
            onClick={onPlayPause}
            className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/20 rounded transition-colors"
          >
            {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
          </button>

          {/* Skip Back */}
          <button className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/20 rounded transition-colors">
            <SkipBack className="w-4 h-4" />
          </button>

          {/* Skip Forward */}
          <button className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/20 rounded transition-colors">
            <SkipForward className="w-4 h-4" />
          </button>

          {/* Volume */}
          <div className="relative flex items-center">
            <button
              onClick={onToggleMute}
              onMouseEnter={() => setShowVolumeSlider(true)}
              className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/20 rounded transition-colors"
            >
              {isMuted || volume === 0 ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            
            {showVolumeSlider && (
              <div
                className="absolute left-10 bottom-0 bg-black/80 rounded p-2"
                onMouseLeave={() => setShowVolumeSlider(false)}
              >
                <input
                  type="range"
                  min="0"
                  max="1"
                  step="0.1"
                  value={volume}
                  onChange={(e) => onVolumeChange(parseFloat(e.target.value))}
                  className="w-20 h-1 bg-white/30 rounded-lg appearance-none slider"
                />
              </div>
            )}
          </div>

          {/* Time */}
          <span className="text-white text-sm font-medium">
            {formatTime(currentTime)} / {formatTime(duration)}
          </span>
        </div>

        {/* Right Controls */}
        <div className="flex items-center space-x-2">
          <button className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/20 rounded transition-colors">
            <Search className="w-4 h-4" />
          </button>
          
          <button className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/20 rounded transition-colors">
            <Share className="w-4 h-4" />
          </button>
          
          <button className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/20 rounded transition-colors">
            <Settings className="w-4 h-4" />
          </button>
          
          <button
            onClick={onToggleFullscreen}
            className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/20 rounded transition-colors"
          >
            <Maximize className="w-4 h-4" />
          </button>
          
          <button className="w-8 h-8 flex items-center justify-center text-white hover:bg-white/20 rounded transition-colors">
            <MoreHorizontal className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default VideoControls;