# Awesome Screenshot Clone - API Contracts

## Overview
This document outlines the API contracts and integration plan for the Awesome Screenshot clone. The frontend currently uses mock data that will be replaced with real backend endpoints.

## Mock Data Currently Used
Located in `/app/frontend/src/data/mockData.js`:

### Video Data Structure
```json
{
  "id": "string",
  "title": "string",
  "description": "string", 
  "thumbnail": "string (URL)",
  "videoUrl": "string (URL)",
  "duration": "number (seconds)",
  "views": "number",
  "createdAt": "string (ISO date)",
  "author": {
    "name": "string",
    "avatar": "string (URL)"
  },
  "reactions": {
    "👍": "number",
    "😄": "number", 
    "❤️": "number",
    "😍": "number",
    "👏": "number",
    "👊": "number"
  },
  "comments": "array"
}
```

## Required Backend Endpoints

### 1. Video Management
- **GET /api/videos/:id** - Get video details
- **POST /api/videos** - Upload new video
- **PUT /api/videos/:id** - Update video metadata
- **DELETE /api/videos/:id** - Delete video

### 2. Reactions System  
- **POST /api/videos/:id/reactions** - Add/toggle reaction
- **GET /api/videos/:id/reactions** - Get reaction counts

### 3. Comments System
- **GET /api/videos/:id/comments** - Get video comments
- **POST /api/videos/:id/comments** - Add new comment
- **PUT /api/comments/:id** - Update comment
- **DELETE /api/comments/:id** - Delete comment

### 4. User Authentication
- **POST /api/auth/login** - User login
- **POST /api/auth/register** - User registration  
- **POST /api/auth/logout** - User logout
- **GET /api/auth/me** - Get current user

### 5. File Upload
- **POST /api/upload/video** - Upload video file
- **POST /api/upload/thumbnail** - Upload thumbnail image

## Database Models

### Video Model
```javascript
{
  _id: ObjectId,
  title: String,
  description: String,
  thumbnail: String,
  videoUrl: String,
  duration: Number,
  views: Number,
  author: ObjectId, // Reference to User
  reactions: Map,
  createdAt: Date,
  updatedAt: Date
}
```

### Comment Model
```javascript
{
  _id: ObjectId,
  videoId: ObjectId,
  author: ObjectId,
  content: String,
  likes: Number,
  replies: [ObjectId],
  createdAt: Date,
  updatedAt: Date
}
```

### User Model
```javascript
{
  _id: ObjectId,
  name: String,
  email: String,
  avatar: String,
  createdAt: Date,
  updatedAt: Date
}
```

## Frontend Integration Plan

### Replace Mock Data
1. **VideoViewer.jsx** - Replace `mockData.video` with API call to `/api/videos/:id`
2. **CommentsSidebar.jsx** - Replace `comments` prop with API call to `/api/videos/:id/comments`
3. **ReactionBar.jsx** - Connect reactions to `/api/videos/:id/reactions` endpoint

### Add API Service Layer
Create `/app/frontend/src/services/api.js` with:
- Video service methods
- Comment service methods  
- Reaction service methods
- Authentication service methods
- File upload utilities

### State Management
- Add React Context for user authentication state
- Add loading and error states for API calls
- Implement optimistic updates for reactions and comments

## Key Features to Implement

### 1. Video Upload & Processing
- Chunked file upload for large videos
- Video thumbnail generation
- Video format conversion (if needed)
- Progress tracking during upload

### 2. Real-time Features
- Live comment updates
- Real-time reaction counts
- User presence indicators

### 3. User Authentication
- JWT-based authentication
- Social login integration (optional)
- User profile management

### 4. Enhanced Video Player
- Video quality selection
- Playback speed controls
- Keyboard shortcuts
- Full-screen mode
- Picture-in-picture mode

## Implementation Priority

### Phase 1: Core Backend
1. User authentication system
2. Video CRUD operations  
3. File upload functionality
4. Basic video viewing

### Phase 2: Interactive Features
1. Comments system
2. Reactions system
3. User profiles
4. Video metadata management

### Phase 3: Advanced Features
1. Real-time updates
2. Video processing
3. Search functionality
4. Analytics and reporting

## Notes
- All API endpoints should use `/api` prefix for proper routing
- File uploads should be handled with multipart/form-data
- Video files should be stored securely with proper access controls
- Implement proper error handling and validation
- Add rate limiting for API endpoints
- Use MongoDB for data persistence as configured in the environment