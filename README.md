# 🔗 DevConnect — Developer Networking Platform

A full-stack social networking platform for developers to showcase projects, connect with peers, share code snippets, and collaborate on ideas. Think LinkedIn × GitHub for developers.

## 🚀 Tech Stack

- **Frontend**: React.js, Redux Toolkit, TailwindCSS, Socket.io-client
- **Backend**: Node.js, Express.js, Socket.io
- **Database**: MongoDB (profiles, posts) + Redis (sessions, caching)
- **Auth**: JWT + Google OAuth 2.0
- **File Storage**: AWS S3 (avatars, project screenshots)
- **Deployment**: AWS EC2 + Nginx

## ✨ Features

- 👤 Developer profile with skills, GitHub stats, project showcase
- 📝 Code-aware posts with syntax highlighting (Prism.js)
- 💬 Real-time messaging with Socket.io
- 🔔 Live notifications (likes, follows, messages)
- 🔍 Search developers by skills, location, tech stack
- 🤝 Connection requests and network feed
- 📊 GitHub integration — auto-import repos and commit stats
- 🏷️ Skill endorsements and project upvotes

## 🏗️ Folder Structure

```
backend/
  models/          # Mongoose schemas
  routes/          # Express route handlers
  controllers/     # Business logic
  middleware/      # Auth, rate limiting, upload
  sockets/         # Socket.io event handlers
frontend/
  src/
    components/    # Reusable UI
    pages/         # Route-level views
    store/         # Redux slices
    hooks/         # Custom hooks
```

## ⚙️ Setup

```bash
# Backend
cd backend && npm install
cp .env.example .env   # fill in secrets
npm run dev

# Frontend
cd frontend && npm install
npm start
```

## 🔌 Key API Routes

| Method | Route | Description |
|--------|-------|-------------|
| POST | `/api/auth/register` | Register |
| POST | `/api/auth/google` | Google OAuth |
| GET | `/api/users/:id` | User profile |
| POST | `/api/posts` | Create post |
| GET | `/api/posts/feed` | Paginated feed |
| POST | `/api/connections/:id` | Send request |
| GET | `/api/search?skills=react` | Search devs |

## 📄 License
MIT
