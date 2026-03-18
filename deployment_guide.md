# Deployment Guide: Hosting Your Full-Stack Portfolio

Since you've upgraded to a Vite + React + Node.js stack, here is how you can host the website for free or at a low cost.

## 1. Hosting the Frontend (Vite + React)
**Recommended Platform**: [Vercel](https://vercel.com/)

1. **Push to GitHub**: Initialize a Git repository and push your code to a new GitHub repo.
2. **Connect to Vercel**: 
   - Sign up for Vercel using your GitHub account.
   - Click "Add New" -> "Project" and select your portfolio repository.
   - Vercel will automatically detect Vite. Keep the default build settings.
3. **Set Environment Variables**: In Vercel's project settings, add an environment variable `VITE_API_URL` pointing to your backend URL (which you'll get from the next step).

## 2. Hosting the Backend (Node.js/Express)
**Recommended Platform**: [Railway](https://railway.app/) or [Render](https://render.com/)

1. **Connect to Railway**:
   - Sign up for Railway with GitHub.
   - Click "New Project" -> "Deploy from GitHub repo".
   - Select your repository.
2. **Configure Root Directory**:
   - Set the **Root Directory** to `server`.
   - Railway will detect the `package.json` and run `npm start` automatically.
3. **Public URL**: Once deployed, Railway will provide a public URL (e.g., `https://your-backend.up.railway.app`). Update your frontend code (or environment variables) to use this URL.

## 3. Connecting Them
In `src/components/Contact.jsx`, I currently have it pointing to `localhost:5000`. 

**Update the fetch URL to your production backend URL:**
```javascript
const response = await fetch('https://your-backend.up.railway.app/api/contact', { ... });
```

---

### Alternative: Vercel Serverless (Unified)
If you want to keep everything on Vercel, you can move your `server/index.js` logic into `api/` folder as Vercel Serverless functions. This would allow you to host both frontend and backend on the same domain for free.
