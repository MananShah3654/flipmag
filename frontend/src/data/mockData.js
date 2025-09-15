const mockData = {
  magazines: [
    {
      id: '1',
      title: 'VOGUE Fashion Forward',
      description: 'Discover the latest trends in sustainable fashion and eco-conscious design.',
      coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      category: 'fashion',
      pages: 24,
      views: 12500,
      shares: 340,
      author: {
        name: 'Sarah Johnson',
        avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b55b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80'
      },
      createdAt: '2024-01-15',
      featured: true
    },
    {
      id: '2',
      title: 'Urban Style Chronicles',
      description: 'Street fashion meets high-end couture in this exclusive urban style guide.',
      coverImage: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      category: 'fashion',
      pages: 18,
      views: 8200,
      shares: 156,
      author: {
        name: 'Marcus Chen',
        avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80'
      },
      createdAt: '2024-01-12'
    },
    {
      id: '3',
      title: 'Beauty & Wellness Weekly',
      description: 'Your guide to natural beauty routines and wellness practices for modern life.',
      coverImage: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      category: 'beauty',
      pages: 16,
      views: 6800,
      shares: 89,
      author: {
        name: 'Emma Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80'
      },
      createdAt: '2024-01-10'
    },
    {
      id: '4',
      title: 'Travel & Style Digest',
      description: 'Explore the world in style with our curated travel fashion and destination guides.',
      coverImage: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      category: 'travel',
      pages: 32,
      views: 15200,
      shares: 432,
      author: {
        name: 'Alex Thompson',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80'
      },
      createdAt: '2024-01-08'
    }
  ],

  magazinePages: [
    // Cover Page
    {
      type: 'cover',
      backgroundImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      title: 'FASHION FORWARD',
      subtitle: 'The Future of Sustainable Style',
      issue: 'Issue #47',
      date: 'March 2025'
    },
    
    // Editor's Note
    {
      type: 'content',
      header: {
        title: "Editor's Note",
        subtitle: 'Welcome to a new era of fashion'
      },
      mainImage: {
        url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        alt: 'Fashion editorial'
      },
      content: `Fashion has always been about expression, but today it's also about responsibility. In this issue, we explore how the industry is evolving towards sustainability without compromising on style.\n\nFrom innovative eco-friendly materials to circular fashion concepts, designers are pushing boundaries to create pieces that are both beautiful and conscious of our planet's future.\n\nJoin us as we showcase the pioneers who are redefining what it means to be fashionable in the 21st century.`,
      pageNumber: 2
    },
    
    // Fashion Collection
    {
      type: 'content',
      header: {
        title: 'Spring Collection 2025',
        subtitle: 'Sustainable luxury meets modern elegance'
      },
      mainImage: {
        url: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        alt: 'Spring fashion collection'
      },
      hotspots: [
        {
          type: 'product',
          x: 30,
          y: 40,
          title: 'Organic Cotton Dress - $280',
          productId: 'dress-001'
        },
        {
          type: 'product',
          x: 70,
          y: 60,
          title: 'Recycled Silk Scarf - $95',
          productId: 'scarf-001'
        }
      ],
      content: `This season's collection celebrates the marriage of ethical production and timeless design. Each piece tells a story of craftsmanship and conscious creation.\n\nOur featured organic cotton dress showcases flowing lines that complement the natural movement of the body, while the recycled silk accessories add touches of luxury that align with our values.\n\nEvery garment in this collection is produced using renewable energy and fair-trade practices, proving that style and sustainability can coexist beautifully.`,
      pageNumber: 3
    },
    
    // Behind the Scenes
    {
      type: 'content',
      header: {
        title: 'Behind the Scenes',
        subtitle: 'The making of our cover story'
      },
      video: {
        id: 'video-001',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80'
      },
      content: `Go behind the cameras with our exclusive video content showing the creative process of our latest photo shoot.\n\nWatch as our creative team brings the vision to life, from concept sketches to the final editorial images that grace our pages.\n\nThis intimate look reveals the collaboration between photographers, stylists, and models that creates the magic you see in every issue.`,
      pageNumber: 4
    },
    
    // Sustainable Fashion
    {
      type: 'content',
      header: {
        title: 'The Sustainable Revolution',
        subtitle: 'How fashion is changing the world'
      },
      mainImage: {
        url: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        alt: 'Sustainable fashion'
      },
      hotspots: [
        {
          type: 'gallery',
          x: 50,
          y: 30,
          title: 'Eco-friendly Materials Gallery',
          image: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
        }
      ],
      content: `The fashion industry is undergoing its most significant transformation in decades. Brands are embracing circular economy principles, innovative materials, and transparent supply chains.\n\nFrom lab-grown leather to recycled ocean plastic, the materials revolution is creating new possibilities for designers while reducing environmental impact.\n\nConsumer awareness is driving this change, with more people demanding transparency and sustainability from their favorite brands.`,
      pageNumber: 5
    },
    
    // Designer Spotlight
    {
      type: 'content',
      header: {
        title: 'Designer Spotlight',
        subtitle: 'Aria Chen: Pioneering sustainable luxury'
      },
      mainImage: {
        url: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        alt: 'Designer Aria Chen'
      },
      content: `Meet Aria Chen, the visionary designer who's redefining luxury fashion through sustainable practices and innovative design techniques.\n\nHer latest collection demonstrates that eco-conscious fashion doesn't mean compromising on elegance or quality. Each piece reflects her commitment to both artistry and environmental responsibility.\n\n"Fashion should inspire and protect," says Chen. "We have the power to create beauty while preserving the world that inspires us."`,
      pageNumber: 6
    }
  ],

  user: {
    id: 'user-001',
    name: 'Sarah Johnson',
    email: 'sarah@example.com',
    avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b55b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80',
    subscription: 'premium',
    createdAt: '2023-01-15'
  }
};

export default mockData;