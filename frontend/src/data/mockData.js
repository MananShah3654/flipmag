const mockData = {
  magazines: [
    {
      id: '1',
      title: 'VOGUE Fashion Forward',
      description: 'Discover the latest trends in sustainable fashion and eco-conscious design.',
      coverImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      category: 'fashion',
      pages: 32,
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
      title: 'Luxury Real Estate Portfolio',
      description: 'Exclusive properties and investment opportunities in prime locations.',
      coverImage: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'real-estate',
      pages: 24,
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
      title: 'Wanderlust Travel Guide',
      description: 'Discover breathtaking destinations and travel experiences around the world.',
      coverImage: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'travel',
      pages: 28,
      views: 15200,
      shares: 432,
      author: {
        name: 'Alex Thompson',
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80'
      },
      createdAt: '2024-01-08'
    },
    {
      id: '4',
      title: 'Business Solutions Brochure',
      description: 'Professional services and solutions for modern businesses.',
      coverImage: 'https://images.unsplash.com/photo-1560472355-536de3962603?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
      category: 'brochure',
      pages: 16,
      views: 6800,
      shares: 89,
      author: {
        name: 'Emma Rodriguez',
        avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=256&q=80'
      },
      createdAt: '2024-01-10'
    }
  ],

  magazinePages: [
    // Cover Page (Page 1)
    {
      type: 'cover',
      backgroundImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      title: 'FASHION FORWARD',
      subtitle: 'The Future of Sustainable Style',
      issue: 'Issue #47',
      date: 'March 2025',
      pageNumber: 1
    },
    
    // Table of Contents (Page 2)
    {
      type: 'toc',
      title: 'Contents',
      subtitle: 'March 2025 Issue',
      sections: [
        { title: 'Editor\'s Note', page: 3, category: 'Editorial' },
        { title: 'Fashion Forward: Spring Collection', page: 4, category: 'Fashion' },
        { title: 'Behind the Scenes: Photo Shoot', page: 8, category: 'Features' },
        { title: 'Sustainable Fashion Movement', page: 12, category: 'Trends' },
        { title: 'Designer Spotlight: Aria Chen', page: 16, category: 'Interview' },
        { title: 'Street Style: Tokyo Fashion Week', page: 20, category: 'Street Style' },
        { title: 'Beauty Trends 2025', page: 24, category: 'Beauty' },
        { title: 'Shopping Guide: Must-Have Pieces', page: 28, category: 'Shopping' }
      ],
      pageNumber: 2
    },
    
    // Editor's Note (Page 3)
    {
      type: 'content',
      header: {
        title: "Editor's Note",
        subtitle: 'Welcome to a new era of fashion'
      },
      mainImage: {
        url: 'https://images.unsplash.com/photo-1494790108755-2616b612b55b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        alt: 'Editor portrait'
      },
      content: `Dear Readers,\n\nWelcome to our March 2025 issue, where we explore the revolutionary changes happening in the fashion industry. This month, we're focusing on sustainability, innovation, and the designers who are reshaping what it means to be stylish in the modern world.\n\nFashion has always been about expression, but today it's also about responsibility. From innovative eco-friendly materials to circular fashion concepts, designers are pushing boundaries to create pieces that are both beautiful and conscious of our planet's future.\n\nIn this issue, you'll discover the latest sustainable collections, meet the pioneers behind the movement, and learn how you can make more conscious choices in your own wardrobe.\n\nEnjoy the read!\n\nSarah Johnson\nEditor-in-Chief`,
      author: {
        name: 'Sarah Johnson',
        title: 'Editor-in-Chief',
        signature: 'https://images.unsplash.com/photo-1494790108755-2616b612b55b?ixlib=rb-4.0.3&auto=format&fit=crop&w=100&q=80'
      },
      pageNumber: 3
    },
    
    // Spring Collection Feature (Page 4)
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
      content: `This season's collection celebrates the marriage of ethical production and timeless design. Each piece tells a story of craftsmanship and conscious creation.\n\nOur featured organic cotton dress showcases flowing lines that complement the natural movement of the body, while the recycled silk accessories add touches of luxury that align with our values.\n\nEvery garment in this collection is produced using renewable energy and fair-trade practices, proving that style and sustainability can coexist beautifully.\n\n"We're not just making clothes, we're crafting a better future," says designer Aria Chen.`,
      hotspots: [
        {
          type: 'product',
          x: 30,
          y: 40,
          title: 'Organic Cotton Dress - $280',
          description: 'Flowing midi dress in sustainable organic cotton',
          productId: 'dress-001'
        },
        {
          type: 'product',
          x: 70,
          y: 60,
          title: 'Recycled Silk Scarf - $95',
          description: 'Luxurious scarf made from recycled silk fibers',
          productId: 'scarf-001'
        }
      ],
      pageNumber: 4
    },
    
    // Behind the Scenes (Page 5)
    {
      type: 'content',
      header: {
        title: 'Behind the Scenes',
        subtitle: 'The making of our cover story'
      },
      video: {
        id: 'video-001',
        url: 'https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4',
        thumbnail: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
        title: 'Behind the Scenes: Full Video',
        description: 'Watch the complete behind-the-scenes footage'
      },
      content: `Go behind the cameras with our exclusive look at the creative process of our latest photo shoot.\n\nOur team spent three days creating the perfect atmosphere to showcase this season's sustainable collection. From the eco-friendly set design to the natural lighting techniques, every detail was carefully planned.\n\nThis intimate look reveals the collaboration between photographers, stylists, and models that creates the magic you see in every issue.`,
      pageNumber: 5
    },
    
    // Sustainable Fashion Feature (Page 6)
    {
      type: 'content',
      header: {
        title: 'The Sustainable Revolution',
        subtitle: 'How fashion is changing the world'
      },
      mainImage: {
        url: 'https://images.unsplash.com/photo-1539037116277-4db20889f2d4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        alt: 'Sustainable fashion production'
      },
      content: `The fashion industry is undergoing its most significant transformation in decades. Brands are embracing circular economy principles, innovative materials, and transparent supply chains.\n\nFrom lab-grown leather to recycled ocean plastic, the materials revolution is creating new possibilities for designers while reducing environmental impact.\n\nConsumer awareness is driving this change, with more people demanding transparency and sustainability from their favorite brands.`,
      infographic: {
        title: 'Fashion\'s Environmental Impact',
        stats: [
          { label: 'Water Usage Reduction', value: '40%', trend: 'down' },
          { label: 'Carbon Emissions Cut', value: '35%', trend: 'down' },
          { label: 'Recycled Materials Use', value: '60%', trend: 'up' },
          { label: 'Waste Reduction', value: '50%', trend: 'down' }
        ]
      },
      pageNumber: 6
    },
    
    // Designer Spotlight (Page 7)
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
      content: `Meet Aria Chen, the visionary designer who's redefining luxury fashion through sustainable practices and innovative design techniques.\n\nHer latest collection demonstrates that eco-conscious fashion doesn't mean compromising on elegance or quality. Each piece reflects her commitment to both artistry and environmental responsibility.\n\n"Fashion should inspire and protect," says Chen. "We have the power to create beauty while preserving the world that inspires us."\n\nBorn in Taiwan and educated in Milan, Chen brings a unique perspective to sustainable design, blending Eastern philosophy with Western craftsmanship.`,
      quote: {
        text: "We're not just making clothes, we're crafting a better future for everyone.",
        author: "Aria Chen",
        title: "Sustainable Fashion Designer"
      },
      pageNumber: 7
    },
    
    // Street Style Feature (Page 8)
    {
      type: 'content',
      header: {
        title: 'Street Style: Tokyo Fashion Week',
        subtitle: 'Where tradition meets innovation'
      },
      mainImage: {
        url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        alt: 'Tokyo street fashion'
      },
      content: `Tokyo's street fashion scene is more diverse than ever, blending traditional Japanese aesthetics with cutting-edge contemporary design.\n\nFrom the kawaii culture of Harajuku to the sophisticated minimalism beloved in business districts, Tokyo offers something for every fashion sensibility.\n\nWhat makes Tokyo unique is how different styles coexist harmoniously, creating a rich tapestry of self-expression that influences designers worldwide.`,
      hotspots: [
        {
          type: 'link',
          x: 25,
          y: 30,
          title: 'Shop this look',
          url: '#shop-tokyo-1'
        },
        {
          type: 'gallery',
          x: 75,
          y: 60,
          title: 'More Tokyo styles',
          image: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80'
        }
      ],
      pageNumber: 8
    },
    
    // Beauty Trends (Page 9)
    {
      type: 'content',
      header: {
        title: 'Beauty Trends 2025',
        subtitle: 'Natural glamour takes center stage'
      },
      mainImage: {
        url: 'https://images.unsplash.com/photo-1586953208448-b95a79798f07?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
        alt: 'Natural beauty trends'
      },
      content: `This year's beauty trends are all about enhancing natural features while making sustainable choices. Clean beauty continues to dominate, with brands focusing on minimal ingredients and maximum impact.\n\nKey trends include:\n• Dewy, glass-like skin\n• Defined brows with natural texture\n• Subtle metallic accents\n• Bold lip colors in eco-friendly formulas\n• Multi-use products for minimalist routines`,
      tips: [
        {
          title: 'Achieve the Glass Skin Look',
          description: 'Layer lightweight, hydrating products for that coveted dewy finish'
        },
        {
          title: 'Perfect Your Brow Game',
          description: 'Use a spoolie and tinted gel for natural-looking definition'
        }
      ],
      pageNumber: 9
    },
    
    // Shopping Guide (Page 10)
    {
      type: 'shopping',
      header: {
        title: 'Shopping Guide',
        subtitle: 'Must-have pieces for spring'
      },
      products: [
        {
          id: 'product-1',
          name: 'Sustainable Silk Blouse',
          brand: 'EcoLux',
          price: '$145',
          image: 'https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
          sustainability: '100% Peace Silk, Fair Trade'
        },
        {
          id: 'product-2',
          name: 'Organic Cotton Jeans',
          brand: 'Green Thread',
          price: '$89',
          image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&auto=format&fit=crop&w=300&q=80',
          sustainability: 'GOTS Certified Organic'
        }
      ],
      content: `Curated selection of sustainable fashion pieces that don't compromise on style. Each item has been chosen for its ethical production methods and timeless appeal.`,
      pageNumber: 10
    },
    
    // Back Cover (Page 11)
    {
      type: 'back-cover',
      backgroundImage: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=800&q=80',
      logo: 'FASHION FORWARD',
      tagline: 'Style with Purpose',
      nextIssue: {
        title: 'Summer 2025: Coastal Chic',
        date: 'Available June 1st'
      },
      social: {
        instagram: '@fashionforward',
        website: 'fashionforward.com'
      },
      pageNumber: 11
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