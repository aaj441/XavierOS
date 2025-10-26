# 🚀 Quick Deployment Guide - Railway & Vercel

## ✅ Pre-Deployment Checklist Complete

All files are ready for deployment:
- ✅ Project builds successfully
- ✅ Configuration files optimized
- ✅ Dependencies installed and locked
- ✅ Database schema generated
- ✅ Environment templates created

---

## 🎯 Railway Deployment (Primary)

### Step 1: Set Up Railway Project (First Time Only)

1. **Go to Railway Dashboard**
   - Visit: https://railway.app/dashboard
   - Log in to your account

2. **Create/Connect Project**
   - Click "New Project"
   - Select "Deploy from GitHub repo"
   - Choose: `aaj441/XavierOS`
   - Or connect to existing project if already created

3. **Add PostgreSQL Database** (CRITICAL)
   - In your Railway project
   - Click "+ New"
   - Select "Database" → "PostgreSQL"
   - Railway automatically sets `DATABASE_URL` environment variable

4. **Set Environment Variables**
   - Click on your service (not the database)
   - Go to "Variables" tab
   - Add these variables:

```bash
# Required
JWT_SECRET=your-random-32-character-string-here

# Recommended (for AI features)
OPENAI_API_KEY=sk-your-key-here
ANTHROPIC_API_KEY=sk-ant-your-key-here

# Optional (for AI features)
GOOGLE_API_KEY=your-key-here

# Optional (for file storage)
MINIO_ENDPOINT=your-endpoint
MINIO_ACCESS_KEY=your-key
MINIO_SECRET_KEY=your-secret
```

### Step 2: Deploy

**Railway deploys automatically when you push to GitHub!**

The deployment is ready. When changes are pushed:
1. Railway detects the push (10 seconds)
2. Starts build using Nixpacks (2-3 minutes)
3. Runs migrations automatically
4. Starts the app (10-20 seconds)
5. App is live! 🎉

### Step 3: Verify Deployment

Once deployed, check these URLs:
```
https://your-app.up.railway.app/
https://your-app.up.railway.app/login
https://your-app.up.railway.app/register
https://your-app.up.railway.app/dashboard
```

---

## 🌐 Vercel Deployment (Alternative/Additional)

### Option A: Via Vercel Dashboard (Easiest)

1. **Go to Vercel Dashboard**
   - Visit: https://vercel.com/dashboard
   - Log in to your account

2. **Import Project**
   - Click "Add New..." → "Project"
   - Select "Import Git Repository"
   - Choose: `aaj441/XavierOS`

3. **Configure Build Settings**
   - Framework Preset: Other
   - Build Command: `pnpm install && pnpm run build`
   - Output Directory: `.output/public`
   - Install Command: `pnpm install`

4. **Set Environment Variables**
   - Same as Railway variables above
   - Make sure to set `DATABASE_URL` to your database

5. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes
   - Visit your Vercel URL

### Option B: Via Vercel CLI (Advanced)

```bash
# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

---

## 🔧 Environment Variables Generator

### JWT Secret
Generate a secure JWT secret:

```bash
# On Linux/Mac:
openssl rand -base64 32

# Or use Node.js:
node -e "console.log(require('crypto').randomBytes(32).toString('base64'))"
```

### Minimal Setup (No AI features)
```bash
DATABASE_URL=<from-railway-or-your-postgresql>
JWT_SECRET=<generated-random-string>
NODE_ENV=production
```

### Full Setup (All features enabled)
```bash
DATABASE_URL=<from-railway-or-your-postgresql>
JWT_SECRET=<generated-random-string>
NODE_ENV=production
OPENAI_API_KEY=<your-openai-key>
ANTHROPIC_API_KEY=<your-anthropic-key>
GOOGLE_API_KEY=<your-google-key>
```

---

## 🐛 Troubleshooting

### Railway Build Fails

**Error: "Can't find pnpm"**
- ✅ Already fixed - nixpacks.toml specifies pnpm

**Error: "Database connection failed"**
- ❗ Make sure PostgreSQL database is added
- ❗ Check DATABASE_URL is set

**Error: "JWT_SECRET is required"**
- ❗ Add JWT_SECRET environment variable
- ❗ Must be at least 32 characters

### Vercel Build Fails

**Error: "Build exceeded maximum duration"**
- Try deploying from Vercel dashboard instead of CLI
- Check build logs for specific errors

**Error: "Module not found"**
- Clear build cache in Vercel dashboard
- Redeploy

### App Starts But Errors

**"Prisma Client not found"**
- ✅ Should not happen - postinstall script generates it
- If happens: Redeploy to trigger fresh build

**"Cannot connect to database"**
- Check DATABASE_URL format: `postgresql://user:pass@host:port/dbname`
- Verify database is running
- Check if database accepts connections from external IPs

**"401 Unauthorized" errors**
- Check JWT_SECRET is set and same across deployments
- Try logging in again

---

## 🎯 Success Indicators

### Railway Logs Should Show:
```
✅ Installing dependencies
✅ Generating Prisma Client
✅ Building TypeScript
✅ Building routes
✅ Vinxi build completed
✅ Starting application
✅ Server listening on port 3000
✅ Deployment successful
```

### Application Should:
- ✅ Load homepage without errors
- ✅ Show login/register pages
- ✅ Accept new user registrations
- ✅ Display dashboard after login
- ✅ Connect to database successfully

---

## 🔄 Updating Deployment

### After Making Code Changes:

```bash
# Commit changes
git add .
git commit -m "Your update message"
git push origin main
```

Both Railway and Vercel will automatically:
1. Detect the push
2. Build the new version
3. Deploy automatically
4. Zero-downtime deployment

---

## 📊 Deployment Timeline

**Railway:**
- Detection: ~10 seconds
- Build: 2-3 minutes
- Deploy: 10-20 seconds
- **Total: ~3-4 minutes**

**Vercel:**
- Detection: ~5 seconds
- Build: 2-3 minutes
- Deploy: 5-10 seconds
- **Total: ~2-3 minutes**

---

## 🎉 What Happens Next

When deployment completes:

1. **Users can access the app** via your deployment URL
2. **Database is persistent** - data survives redeployments
3. **Auto-scaling** - handles traffic spikes automatically
4. **SSL/HTTPS** - automatic and free
5. **Custom domains** - can be added in Railway/Vercel dashboard

---

## 📞 Need Help?

If you encounter issues:

1. **Check logs** in Railway/Vercel dashboard
2. **Verify environment variables** are set correctly
3. **Ensure PostgreSQL** database is added and running
4. **Check build output** for specific error messages

Common fixes resolve 90% of deployment issues:
- Missing DATABASE_URL → Add PostgreSQL database
- Missing JWT_SECRET → Generate and add it
- Build timeout → Redeploy (usually temporary)
- Database connection → Check DATABASE_URL format

---

**🚀 Your project is ready to deploy! Push to GitHub or deploy via dashboard.**

**Need immediate deployment? Here's what's staged and ready:**
- Updated Railway configuration (pnpm support)
- Updated Vercel configuration (optimized)
- Environment variable templates
- Locked dependencies (pnpm-lock.yaml)

**Status:** ✅ READY FOR PRODUCTION
