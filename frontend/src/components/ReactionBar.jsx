import React, { useState } from 'react';

const ReactionBar = ({ reactions }) => {
  const [selectedReactions, setSelectedReactions] = useState({});

  const handleReactionClick = (emoji) => {
    setSelectedReactions(prev => ({
      ...prev,
      [emoji]: !prev[emoji]
    }));
  };

  const reactionEmojis = [
    { emoji: '👍', label: 'Like' },
    { emoji: '😄', label: 'Happy' },
    { emoji: '❤️', label: 'Love' },
    { emoji: '😍', label: 'Heart Eyes' },
    { emoji: '👏', label: 'Clap' },
    { emoji: '👊', label: 'Fist Bump' }
  ];

  return (
    <div className="flex items-center space-x-3 mt-4 py-3">
      {reactionEmojis.map(({ emoji, label }) => (
        <button
          key={emoji}
          onClick={() => handleReactionClick(emoji)}
          className={`flex items-center justify-center w-10 h-10 rounded-full transition-all duration-200 hover:scale-110 hover:bg-gray-100 ${
            selectedReactions[emoji] ? 'bg-blue-50 ring-2 ring-blue-200' : 'hover:bg-gray-50'
          }`}
          title={label}
        >
          <span className="text-2xl">{emoji}</span>
        </button>
      ))}
    </div>
  );
};

export default ReactionBar;