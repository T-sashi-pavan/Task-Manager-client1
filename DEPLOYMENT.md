# Deployment Guide

This guide will help you deploy the Task Manager application with the frontend on Vercel and backend on Render.

## Prerequisites

- GitHub account
- Vercel account (https://vercel.com)
- Render account (https://render.com)
- Git repository pushed to GitHub

## Part 1: Deploy Backend to Render

### Step 1: Push Code to GitHub
```bash
git add .
git commit -m "Prepare for deployment"
git push origin main
```

### Step 2: Deploy on Render
1. Go to [Render Dashboard](https://dashboard.render.com)
2. Click "New +" → "Web Service"
3. Connect your GitHub repository
4. Fill in the deployment settings:
   - **Name**: `task-manager-backend`
   - **Environment**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `node server.cjs`
   - **Plan**: `Free`

### Step 3: Configure Environment Variables
In the Render dashboard, add these environment variables:
- `NODE_ENV` = `production`
- `PORT` = `10000` (Render will override this automatically)

### Step 4: Deploy
- Click "Create Web Service"
- Wait for deployment to complete
- Note your backend URL: `https://your-app-name.onrender.com`

## Part 2: Deploy Frontend to Vercel

### Step 1: Update Environment Variables
1. Update your `.env` file with the Render backend URL:
```bash
VITE_API_URL=https://your-render-app.onrender.com/api
```

2. Commit the changes:
```bash
git add .
git commit -m "Update API URL for production"
git push origin main
```

### Step 2: Deploy on Vercel
1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

### Step 3: Add Environment Variables in Vercel
In the Vercel project settings → Environment Variables:
- `VITE_API_URL` = `https://your-render-app.onrender.com/api`

### Step 4: Deploy
- Click "Deploy"
- Wait for deployment to complete
- Your frontend will be available at: `https://your-project.vercel.app`

## Part 3: Update CORS Configuration

### Step 1: Update Backend CORS
After getting your Vercel URL, update the CORS configuration in `server.cjs`:

```javascript
const corsOptions = {
  origin: process.env.NODE_ENV === 'production' 
    ? ['https://your-project.vercel.app', 'https://*.vercel.app'] 
    : ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization']
};
```

### Step 2: Redeploy Backend
```bash
git add .
git commit -m "Update CORS for production"
git push origin main
```

The backend will automatically redeploy on Render.

## Part 4: Verification

### Test Your Deployment
1. Visit your Vercel frontend URL
2. Try to sign up for a new account
3. Create a task and start a timer
4. Check that data persists between sessions

### Troubleshooting

#### Common Issues:

1. **CORS Errors**
   - Ensure your Vercel URL is added to CORS origins
   - Check that credentials are properly configured

2. **API Connection Errors**
   - Verify `VITE_API_URL` is set correctly in Vercel
   - Check that your Render backend is running

3. **Database Issues**
   - SQLite will create a new database on Render
   - Data will be lost if the free tier goes to sleep

4. **Build Errors**
   - Check that all dependencies are in `package.json`
   - Verify Node.js version compatibility

## URLs Summary

After successful deployment:
- **Frontend**: `https://your-project.vercel.app`
- **Backend**: `https://your-render-app.onrender.com`
- **API Endpoints**: `https://your-render-app.onrender.com/api`

## Important Notes

### Render Free Tier Limitations:
- Service sleeps after 15 minutes of inactivity
- First request after sleep may take 30+ seconds
- Database files are ephemeral (data may be lost on service restart)

### Vercel Free Tier:
- No limitations for this project size
- Automatic HTTPS and CDN
- Instant deployments on Git push

### Database Persistence:
- For production use, consider upgrading to Render's paid tier
- Or migrate to a persistent database service like PlanetScale or Railway

## Next Steps

1. Consider setting up automatic deployments
2. Add monitoring and analytics
3. Set up custom domains
4. Configure backup strategies for the database
5. Add environment-specific configurations
