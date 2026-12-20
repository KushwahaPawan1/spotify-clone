# Spotify Clone

A full-stack music streaming app with role-based access. Artists upload songs and create albums, listeners browse, search and play them.

**Live demo:** https://spotify-clone-sable-iota.vercel.app

> The backend runs on Render's free plan, so the first request after a period of inactivity can take 30-50 seconds while the server wakes up.

## Features

- Register and login with two roles: **listener** and **artist**
- JWT authentication stored in an httpOnly cookie, passwords hashed with bcrypt
- Role-based route protection (only artists can upload songs and create albums)
- Song upload (MP3) with files stored on ImageKit
- Albums: create an album from your uploaded songs and view it with its tracklist
- Search songs by title
- Spotify-style UI: sidebar, album grid, numbered song list and a bottom audio player
- Session restore on page refresh

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React, Vite, React Router |
| Backend | Node.js, Express 5 |
| Database | MongoDB Atlas, Mongoose |
| Auth | JWT, bcryptjs, cookie-parser |
| File storage | ImageKit, Multer (memory storage) |
| Hosting | Vercel (client), Render (server) |

## Project Structure

```
spotify-clone/
├── client/   # React app (Vite)
└── server/   # Express API
```

## API Endpoints

| Method | Endpoint | Access | Description |
|---|---|---|---|
| POST | `/api/auth/register` | Public | Create an account (`user` or `artist`) |
| POST | `/api/auth/login` | Public | Login with email and password |
| POST | `/api/auth/logout` | Public | Clear the auth cookie |
| GET | `/api/auth/me` | Logged in | Get the current user |
| GET | `/api/music` | Logged in | List all songs |
| GET | `/api/music/search?q=` | Logged in | Search songs by title |
| GET | `/api/music/albums` | Logged in | List all albums |
| GET | `/api/music/albums/:albumId` | Logged in | Get one album with its songs |
| POST | `/api/music/upload` | Artist | Upload a song (`title` and file field `music`) |
| POST | `/api/music/album` | Artist | Create an album (`title`, `musics` array of song ids) |

## Run Locally

**Prerequisites:** Node.js, a MongoDB Atlas database, and an ImageKit account.

```bash
git clone https://github.com/KushwahaPawan1/spotify-clone.git
cd spotify-clone
```

**1. Server**

```bash
cd server
npm install
```

Create `server/.env`:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=any_long_random_string
IMAGEKIT_PRIVATE_KEY=your_imagekit_private_key
```

```bash
npm run dev
```

The API runs on `http://localhost:3000`.

**2. Client** (in a second terminal)

```bash
cd client
npm install
npm run dev
```

Open the URL Vite prints (usually `http://localhost:5173`). Requests to `/api` are proxied to the server, so no CORS setup is needed locally.

## Deployment

- **Server (Render):** root directory `server`, build command `npm install`, start command `npm start`. Environment variables: `MONGO_URI`, `JWT_SECRET`, `IMAGEKIT_PRIVATE_KEY`, `NODE_ENV=production`, `CLIENT_URL`.
- **Client (Vercel):** root directory `client`. `vercel.json` rewrites `/api/*` to the Render server, so the browser sees one domain and the auth cookie works without third-party cookie issues.

## Future Improvements

- Email OTP verification on register
- Delete songs and albums
- Cover images for songs and albums
- Playlists and liked songs
