# Chakravyuh - Deployment Guide

## Environment Variables Setup

### Backend (.env)

Create a `.env` file in the `backend` directory:

```env
PORT=5000
FRONTEND_URL=https://your-frontend-app.vercel.app
```

### Frontend (.env)

Create a `.env` file in the `frontend` directory:

```env
REACT_APP_API_URL=https://your-backend-api.vercel.app
```

## Local Development

### Backend

```bash
cd backend
npm install
npm start
```

### Frontend

```bash
cd frontend
npm install
npm start
```

## Vercel Deployment

### Deploy Backend

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Import the `backend` folder
3. Add environment variables:
   - `PORT` = 5000
   - `FRONTEND_URL` = (your frontend URL once deployed)
4. Deploy

### Deploy Frontend

1. Import the `frontend` folder to Vercel
2. Add environment variables:
   - `REACT_APP_API_URL` = (your backend URL from step above)
3. Deploy

### Update CORS

After both are deployed:

1. Update the backend's `FRONTEND_URL` environment variable with your actual frontend URL
2. Redeploy the backend

## Project Structure

```
Chakravyuh/
├── backend/
│   ├── server.js          # Express server with all API endpoints
│   ├── package.json
│   ├── vercel.json        # Vercel configuration for backend
│   ├── .env.example       # Example environment variables
│   └── .gitignore
│
└── frontend/
    ├── src/
    │   ├── components/    # All stage components
    │   ├── context/       # React Context for state management
    │   └── config.js      # API URL configuration
    ├── package.json
    ├── .env.example       # Example environment variables
    └── .gitignore
```

## API Endpoints

- `POST /api/stage1/login` - Power Stone (Login challenge)
- `POST /api/stage4/sacrifice` - Soul Stone (JSON payload challenge)
- `POST /api/stage5/time` - Time Stone (Git history challenge)
- `POST /api/stage6/assemble` - Mind Stone (Final assembly)

## Notes

- The backend uses CORS with credentials enabled
- All API calls from frontend use `withCredentials: true`
- Environment variables are required for production deployment
- Make sure to add your actual Vercel URLs after deployment
