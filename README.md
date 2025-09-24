# 📖 FlipMag - Digital Magazine Platform

A comprehensive digital magazine platform with realistic 3D page curl effects, professional templates, and full editing capabilities.

![FlipMag Demo](https://images.unsplash.com/photo-1441986300917-64674bd600d8?auto=format&fit=crop&w=1200&q=80)

## ✨ Features

### 🎨 Magazine Editor
- **Professional WYSIWYG Editor** with live preview
- **Multi-Industry Templates**: Fashion, Real Estate, Travel, Business Brochures
- **Element Library**: Text, Images, Videos, Buttons, Galleries
- **Real-time Editing**: Live content editing with properties panel
- **Image Upload**: Custom image upload functionality
- **Template Switching**: Easy category-based template selection

### 📚 Magazine Viewer
- **3D Page Curl Animation**: Realistic book-like page turning effects
- **Fullscreen Reading Mode**: Immersive reading experience
- **Interactive Hotspots**: Clickable product links and galleries
- **Table of Contents**: Quick navigation between sections
- **Social Sharing**: Share magazines across platforms
- **Zoom Controls**: Adjustable viewing size

### 🏗️ Dashboard
- **Magazine Management**: Create, edit, and organize magazines
- **Template Gallery**: Browse and preview available templates
- **Category Filtering**: Filter by Fashion, Real Estate, Travel, Business
- **Search Functionality**: Find magazines quickly
- **Grid/List Views**: Multiple viewing options

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- Python 3.8+
- MongoDB

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/YOUR_USERNAME/flipmag-platform.git
cd flipmag-platform
```

2. **Frontend Setup**
```bash
cd frontend
yarn install
yarn start
```

3. **Backend Setup**
```bash
cd backend
pip install -r requirements.txt
uvicorn server:app --reload --host 0.0.0.0 --port 8001
```

4. **Environment Variables**

Create `.env` files:

**Frontend (.env)**
```
REACT_APP_BACKEND_URL=http://localhost:8001
```

**Backend (.env)**
```
MONGO_URL=mongodb://localhost:27017
DB_NAME=flipmag
```

## 🎯 Usage

### Creating a Magazine

1. **Choose Template**: Select from Fashion, Real Estate, Travel, or Business templates
2. **Add Elements**: Use the element library to add text, images, videos
3. **Customize Content**: Edit text, upload images, adjust styling
4. **Preview**: Use the live preview to see changes in real-time
5. **Save & Share**: Save your magazine and share with others

### Available Templates

#### 📸 Fashion Templates
- Fashion Editorial
- Luxury Fashion

#### 🏠 Real Estate Templates  
- Property Showcase
- Luxury Homes
- Commercial Properties

#### ✈️ Travel Templates
- Destination Guide
- Adventure Travel
- City Explorer

#### 💼 Business Brochure Templates
- Business Brochure
- Product Catalog
- Event Program

## 🛠️ Tech Stack

### Frontend
- **React 19**: Modern React with hooks
- **React Router**: Client-side routing
- **React PageFlip**: 3D page turning animations
- **Framer Motion**: Smooth animations
- **Tailwind CSS**: Utility-first styling
- **Shadcn/ui**: Professional UI components
- **Lucide React**: Modern icons

### Backend
- **FastAPI**: High-performance Python API
- **Motor**: Async MongoDB driver
- **Pydantic**: Data validation
- **Python Multipart**: File upload support

### Database
- **MongoDB**: Document-based storage
- **GridFS**: Large file storage

## 📁 Project Structure

```
flipmag-platform/
├── frontend/                 # React application
│   ├── src/
│   │   ├── pages/           # Main pages
│   │   │   ├── Dashboard.jsx
│   │   │   ├── MagazineEditor.jsx
│   │   │   └── MagazineViewer.jsx
│   │   ├── components/      # Reusable components
│   │   │   ├── MagazinePage.jsx
│   │   │   ├── TableOfContents.jsx
│   │   │   └── ui/          # Shadcn components
│   │   ├── data/           # Mock data and templates
│   │   └── hooks/          # Custom React hooks
│   ├── public/             # Static assets
│   └── package.json        # Dependencies
├── backend/                # FastAPI application
│   ├── server.py          # Main server file
│   ├── models/            # Database models
│   ├── routes/            # API endpoints
│   └── requirements.txt   # Python dependencies
└── README.md              # This file
```

## 🎨 Customization

### Adding New Templates

1. **Create Template Data**
```javascript
const newTemplate = {
  id: 'custom-template',
  name: 'Custom Template',
  category: 'custom',
  thumbnail: 'template-image-url',
  pages: [
    { type: 'cover', title: 'Cover Page' },
    { type: 'content', title: 'Content Page' }
  ]
};
```

2. **Add to Template Array**
```javascript
// In src/data/mockData.js
magazineTemplates.push(newTemplate);
```

### Custom Element Types

```javascript
const customElement = {
  type: 'custom-element',
  icon: CustomIcon,
  label: 'Custom Element',
  color: 'bg-custom-color'
};
```

## 🚀 Deployment

### Vercel (Frontend)
```bash
npm install -g vercel
vercel --prod
```

### Railway (Backend)
```bash
# Connect to Railway and deploy
railway login
railway init
railway up
```

### MongoDB Atlas
1. Create cluster on [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Update `MONGO_URL` in environment variables

## 🤝 Contributing

1. Fork the repository
2. Create feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -am 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit pull request

## 📝 API Documentation

### Magazines
- `GET /api/magazines` - Get all magazines
- `POST /api/magazines` - Create new magazine
- `PUT /api/magazines/:id` - Update magazine
- `DELETE /api/magazines/:id` - Delete magazine

### Templates
- `GET /api/templates` - Get available templates
- `GET /api/templates/:category` - Get templates by category

### Upload
- `POST /api/upload/image` - Upload image
- `POST /api/upload/video` - Upload video

## 🎯 Roadmap

- [ ] Real-time collaboration
- [ ] Advanced animations
- [ ] PDF export
- [ ] Mobile app
- [ ] AI content generation
- [ ] Custom template builder
- [ ] Analytics dashboard
- [ ] Multi-language support

## 📄 License

MIT License - see [LICENSE](LICENSE) file for details.

## 🙋 Support

- **Documentation**: [Wiki](https://github.com/YOUR_USERNAME/flipmag-platform/wiki)
- **Issues**: [GitHub Issues](https://github.com/YOUR_USERNAME/flipmag-platform/issues)
- **Discussions**: [GitHub Discussions](https://github.com/YOUR_USERNAME/flipmag-platform/discussions)

## 🏆 Acknowledgments

- [React PageFlip](https://github.com/Nodlik/react-pageflip) for 3D animations
- [Shadcn/ui](https://ui.shadcn.com/) for UI components
- [Unsplash](https://unsplash.com) for demo images
- [Lucide](https://lucide.dev) for icons

---

**Built with ❤️ for digital publishing**