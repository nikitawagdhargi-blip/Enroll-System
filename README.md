# EduEnroll — Full-stack Student Course Enrollment System

This repository contains a React + Tailwind frontend and an Express + MongoDB backend for EduEnroll.

Quick start

1. Start MongoDB (use MongoDB Atlas or local)
2. Configure server: copy `server/.env.example` to `server/.env` and set `MONGO_URI` and `JWT_SECRET`.
3. Install and run server:
   ```bash
   cd "server"
   npm install
   npm run dev
   ```
4. Install and run client:
   ```bash
   cd "client"
   npm install
   npm run dev
   ```

Deployment
- Frontend: Vercel (build `client` with `npm run build`)
- Backend: Render or Heroku (use `server` folder, set env vars)
- Database: MongoDB Atlas
