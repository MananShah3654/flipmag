# 🚀 FlipMag Platform Deployment Guide

This guide covers deployment options for the FlipMag digital magazine platform.

## 🏗️ Architecture Overview

```
Frontend (React) → Backend (FastAPI) → Database (MongoDB)
     ↓                    ↓                 ↓
   Vercel            Railway/Render    MongoDB Atlas
```

## 🌐 Frontend Deployment (Vercel)

### Prerequisites
- Vercel account
- GitHub repository

### Steps

1. **Install Vercel CLI**
```bash
npm install -g vercel
```

2. **Configure Build Settings**
```json
// vercel.json
{
  "name": "flipmag-frontend",
  "version": 2,
  "builds": [
    {
      "src": "frontend/package.json",
      "use": "@vercel/static-build",
      "config": { "distDir": "build" }
    }
  ],
  "routes": [
    {
      "src": "/(.*)",
      "dest": "frontend/$1"
    }
  ]
}
```

3. **Environment Variables**
```bash
# Add to Vercel dashboard
REACT_APP_BACKEND_URL=https://your-backend-url.com
```

4. **Deploy**
```bash
cd frontend
vercel --prod
```

### Alternative: Netlify

1. **Build Settings**
   - Build command: `yarn build`
   - Publish directory: `build`
   - Base directory: `frontend`

2. **Environment Variables**
```
REACT_APP_BACKEND_URL=https://your-backend-url.com
```

## 🐍 Backend Deployment (Railway)

### Prerequisites
- Railway account
- GitHub repository

### Steps

1. **Install Railway CLI**
```bash
npm install -g @railway/cli
```

2. **Initialize Project**
```bash
railway login
railway init
```

3. **Configure Railway**
```toml
# railway.toml
[build]
builder = "nixpacks"

[deploy]
startCommand = "uvicorn server:app --host 0.0.0.0 --port $PORT"
```

4. **Environment Variables**
```bash
# Set in Railway dashboard
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/flipmag
DB_NAME=flipmag
PORT=8000
```

5. **Deploy**
```bash
railway up
```

### Alternative: Render

1. **Create Web Service**
   - Runtime: Python 3
   - Build command: `pip install -r requirements.txt`
   - Start command: `uvicorn server:app --host 0.0.0.0 --port $PORT`

2. **Environment Variables**
```
MONGO_URL=mongodb+srv://...
DB_NAME=flipmag
```

### Alternative: Google Cloud Run

1. **Create Dockerfile**
```dockerfile
FROM python:3.9-slim

WORKDIR /app

COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

COPY . .

EXPOSE 8080

CMD ["uvicorn", "server:app", "--host", "0.0.0.0", "--port", "8080"]
```

2. **Deploy**
```bash
gcloud builds submit --tag gcr.io/PROJECT_ID/flipmag-backend
gcloud run deploy --image gcr.io/PROJECT_ID/flipmag-backend --platform managed
```

## 🗄️ Database Setup (MongoDB Atlas)

### Steps

1. **Create Cluster**
   - Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Create new cluster
   - Choose region and tier

2. **Configure Access**
   - Create database user
   - Add IP whitelist (0.0.0.0/0 for all)
   - Get connection string

3. **Connection String Format**
```
mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
```

### Local MongoDB (Development)

```bash
# Install MongoDB locally
brew install mongodb-community  # macOS
sudo apt install mongodb        # Ubuntu

# Start MongoDB
brew services start mongodb-community  # macOS
sudo systemctl start mongodb           # Ubuntu

# Connection string
MONGO_URL=mongodb://localhost:27017
```

## 🔐 Environment Variables

### Production Environment Variables

#### Frontend
```bash
REACT_APP_BACKEND_URL=https://your-backend-domain.com
REACT_APP_ENV=production
```

#### Backend
```bash
MONGO_URL=mongodb+srv://username:password@cluster.mongodb.net/flipmag
DB_NAME=flipmag
JWT_SECRET=your-jwt-secret-key
CORS_ORIGINS=https://your-frontend-domain.com
UPLOAD_MAX_SIZE=10485760  # 10MB
```

## 🛡️ Security Configuration

### CORS Setup
```python
# In server.py
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["https://your-frontend-domain.com"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)
```

### Rate Limiting
```python
from slowapi import Limiter, _rate_limit_exceeded_handler
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)
app.state.limiter = limiter
app.add_exception_handler(429, _rate_limit_exceeded_handler)

@app.get("/api/magazines")
@limiter.limit("30/minute")
async def get_magazines(request: Request):
    # Your code here
```

## 📊 Monitoring & Analytics

### Error Tracking (Sentry)

1. **Install Sentry**
```bash
# Frontend
npm install @sentry/react

# Backend
pip install sentry-sdk[fastapi]
```

2. **Configure**
```javascript
// Frontend - src/index.js
import * as Sentry from "@sentry/react";

Sentry.init({
  dsn: "YOUR_SENTRY_DSN",
});
```

```python
# Backend - server.py
import sentry_sdk
from sentry_sdk.integrations.fastapi import FastApiIntegration

sentry_sdk.init(
    dsn="YOUR_SENTRY_DSN",
    integrations=[FastApiIntegration(auto_enable=False)],
)
```

### Performance Monitoring

#### Vercel Analytics
```jsx
// In _app.js or App.js
import { Analytics } from '@vercel/analytics/react';

function MyApp({ Component, pageProps }) {
  return (
    <>
      <Component {...pageProps} />
      <Analytics />
    </>
  );
}
```

#### Backend Logging
```python
import logging
from fastapi import Request
import time

@app.middleware("http")
async def log_requests(request: Request, call_next):
    start_time = time.time()
    response = await call_next(request)
    process_time = time.time() - start_time
    
    logging.info(
        f"{request.method} {request.url.path} - "
        f"{response.status_code} - {process_time:.3f}s"
    )
    return response
```

## 🔄 CI/CD Pipeline

### GitHub Actions

Create `.github/workflows/deploy.yml`:

```yaml
name: Deploy FlipMag Platform

on:
  push:
    branches: [ main ]

jobs:
  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    
    - name: Setup Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
        
    - name: Install dependencies
      run: |
        cd frontend
        yarn install
        
    - name: Build
      run: |
        cd frontend
        yarn build
      env:
        REACT_APP_BACKEND_URL: ${{ secrets.BACKEND_URL }}
        
    - name: Deploy to Vercel
      uses: amondnet/vercel-action@v25
      with:
        vercel-token: ${{ secrets.VERCEL_TOKEN }}
        vercel-org-id: ${{ secrets.VERCEL_ORG_ID }}
        vercel-project-id: ${{ secrets.VERCEL_PROJECT_ID }}
        working-directory: frontend

  deploy-backend:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    
    - name: Deploy to Railway
      uses: railway-deploy@v1
      with:
        railway-token: ${{ secrets.RAILWAY_TOKEN }}
        service: flipmag-backend
```

## 🧪 Testing in Production

### Health Checks

#### Frontend
```javascript
// src/utils/healthCheck.js
export const checkBackendHealth = async () => {
  try {
    const response = await fetch(`${process.env.REACT_APP_BACKEND_URL}/health`);
    return response.ok;
  } catch (error) {
    return false;
  }
};
```

#### Backend
```python
@app.get("/health")
async def health_check():
    return {"status": "healthy", "timestamp": datetime.utcnow()}
```

### Load Testing
```bash
# Using Artillery
npm install -g artillery

# Create load-test.yml
artillery quick --count 100 --num 50 https://your-backend-url.com/api/magazines
```

## 📈 Scaling Considerations

### Database Scaling
- Use MongoDB Atlas auto-scaling
- Implement connection pooling
- Add database indexes for frequently queried fields

### Backend Scaling
- Use Railway's auto-scaling features
- Implement caching with Redis
- Use CDN for static assets

### Frontend Optimization
- Code splitting with React.lazy()
- Image optimization
- Service worker for caching

## 🔧 Troubleshooting

### Common Issues

1. **CORS Errors**
   - Check origin whitelist
   - Verify environment variables

2. **Database Connection**
   - Check MongoDB Atlas IP whitelist
   - Verify connection string format

3. **Build Failures**
   - Check Node.js version compatibility
   - Verify environment variables are set

4. **Performance Issues**
   - Monitor database query performance
   - Check CDN cache settings
   - Analyze bundle size

### Debugging Tools

```bash
# Backend logs
railway logs

# Frontend logs  
vercel logs

# Database monitoring
MongoDB Atlas monitoring dashboard
```

## 📞 Support

For deployment issues:
1. Check the troubleshooting guide above
2. Review platform-specific documentation
3. Create an issue on GitHub
4. Contact support team

---

**Happy Deploying! 🚀**