const mockData = {
  video: {
    id: '44225968',
    title: 'Online Magazine Maker. Create a Digital Magazine - Flipsnack',
    description: 'Learn how to create stunning digital magazines with Flipsnack. This tutorial shows the complete process from start to finish.',
    thumbnail: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1920&q=80',
    videoUrl: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
    duration: 596, // 9:56 in seconds
    views: 1248,
    createdAt: '2024-01-15T10:30:00Z',
    author: {
      name: 'TechFusion Team',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80'
    },
    reactions: {
      '👍': 24,
      '😄': 12,
      '❤️': 8,
      '😍': 6,
      '👏': 15,
      '👊': 3
    },
    comments: [
      // Empty for now to match "No comments yet"
    ]
  },
  
  user: {
    id: null,
    name: null,
    avatar: null,
    isLoggedIn: false
  },

  settings: {
    autoplay: false,
    quality: '1080p',
    volume: 1.0,
    playbackSpeed: 1.0
  }
};

export default mockData;