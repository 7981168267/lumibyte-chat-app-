# Deployment Guide

This guide will help you deploy your Chat App to free hosting platforms.

## Overview

- **Frontend**: Deploy to Vercel (free tier)
- **Backend**: Deploy to Render (free tier)

## Prerequisites

1. A GitHub account
2. Git installed on your machine
3. Accounts on:
   - [Vercel](https://vercel.com) (for frontend)
   - [Render](https://render.com) (for backend)

## Step 1: Prepare Your Repository

1. Create a new repository on GitHub
2. Push your code to GitHub:

```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin YOUR_GITHUB_REPO_URL
git push -u origin main
```

## Step 2: Deploy Backend to Render

1. Go to [Render Dashboard](https://dashboard.render.com/)
2. Click "New +" and select "Web Service"
3. Connect your GitHub repository
4. Configure the service:
   - **Name**: chat-app-backend
   - **Root Directory**: backend
   - **Environment**: Node
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Plan**: Free
5. Click "Create Web Service"
6. Wait for deployment to complete
7. Copy your backend URL (e.g., `https://chat-app-backend.onrender.com`)

**Important Notes:**
- Free tier on Render may spin down after inactivity
- First request after inactivity may take 30-60 seconds

## Step 3: Deploy Frontend to Vercel

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "Add New Project"
3. Import your GitHub repository
4. Configure the project:
   - **Framework Preset**: Create React App
   - **Root Directory**: frontend
   - **Build Command**: `npm run build`
   - **Output Directory**: build
5. Add Environment Variable:
   - **Name**: `REACT_APP_API_URL`
   - **Value**: `https://YOUR-BACKEND-URL.onrender.com/api` (use your Render URL from Step 2)
6. Click "Deploy"
7. Wait for deployment to complete
8. Your frontend will be live at `https://your-app.vercel.app`

## Step 4: Update Backend CORS (if needed)

If you encounter CORS errors, update your backend's CORS configuration:

1. Edit `backend/server.js`
2. Update the CORS configuration:

```javascript
app.use(cors({
  origin: 'https://your-app.vercel.app',
  credentials: true
}));
```

3. Commit and push changes
4. Render will automatically redeploy

## Alternative Free Hosting Options

### Frontend Alternatives
- **Netlify**: Similar to Vercel, great free tier
- **GitHub Pages**: Good for static sites
- **Cloudflare Pages**: Fast global CDN

### Backend Alternatives
- **Railway**: Easy deployment, generous free tier
- **Fly.io**: Global deployment platform
- **Cyclic**: Simple Node.js hosting

## Environment Variables

### Frontend (.env in frontend directory)
```
REACT_APP_API_URL=https://your-backend-url.onrender.com/api
```

### Backend (Render Dashboard)
No environment variables needed for basic setup. The backend will automatically use PORT provided by Render.

## Troubleshooting

### Frontend doesn't connect to backend
- Verify `REACT_APP_API_URL` is set correctly in Vercel
- Ensure it includes `/api` at the end
- Redeploy frontend after changing environment variables

### Backend not responding
- Check Render logs for errors
- Verify backend is running (check Render dashboard)
- Remember: Free tier spins down after inactivity

### CORS Errors
- Update CORS configuration in backend/server.js
- Add your Vercel URL to allowed origins
- Redeploy backend

## Cost

Both Vercel and Render offer generous free tiers:

- **Vercel Free**:
  - 100 GB bandwidth/month
  - Unlimited personal projects
  - Automatic HTTPS

- **Render Free**:
  - 750 hours/month
  - Automatic deployments from Git
  - Spins down after 15 minutes of inactivity

## Monitoring

### Vercel
- View deployments at https://vercel.com/dashboard
- Check build logs and runtime logs
- Monitor analytics and performance

### Render
- View service status at https://dashboard.render.com
- Check logs for errors
- Monitor resource usage

## Automatic Deployments

Both platforms support automatic deployments:

- **Vercel**: Auto-deploys on every push to main branch
- **Render**: Auto-deploys on every push to main branch

Configure branch settings in each platform's dashboard.

## Custom Domain (Optional)

### Vercel
1. Go to Project Settings > Domains
2. Add your custom domain
3. Update DNS records as instructed

### Render
1. Go to Service Settings > Custom Domain
2. Add your custom domain
3. Update DNS records as instructed

## Need Help?

- [Vercel Documentation](https://vercel.com/docs)
- [Render Documentation](https://render.com/docs)
- Check platform status pages for outages
