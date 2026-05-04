# Roomly — Real-Time Anonymous Chat Application

Roomly is a modern full-stack chat application built for anonymous, real-time group conversations. It pairs a scalable NestJS backend with a polished React + Vite frontend and demonstrates a production-ready architecture using PostgreSQL, Redis, Socket.io, and TypeScript.

## Table of Contents

- [Overview](#overview)
- [Key Features](#key-features)
- [Architecture](#architecture)
- [Tech Stack](#tech-stack)
- [Backend](#backend)
- [Frontend](#frontend)
- [Local Setup](#local-setup)
- [API & WebSocket](#api--websocket)
- [Database Schema](#database-schema)
- [Run the App](#run-the-app)
- [Project Structure](#project-structure)
- [Future Improvements](#future-improvements)

## Overview

Roomly enables anonymous users to create and join chat rooms, send messages in real time, and see active participants in each room. The backend exposes a REST API and a Socket.io gateway, while the frontend offers an elegant, responsive interface built with React.

## Key Features

- Anonymous login with username-based session tokens
- Room creation, listing, details, and deletion
- Persistent message history with cursor-based pagination
- Real-time messaging using Socket.io
- Active user tracking per room via Redis
- Redis pub/sub adapter for multi-instance Socket.io scaling
- API documentation via Swagger

## Architecture

Roomly is structured as a two-part application:

- `backend/` — NestJS server that manages auth, rooms, messages, WebSocket events, PostgreSQL persistence, and Redis state
- `client/` — Vite-powered React app that manages authentication, room browsing, chat UI, and real-time socket connectivity

The backend stores application data in PostgreSQL with Drizzle ORM, while Redis handles session management, active user state, and pub/sub events for real-time fan-out.

## Tech Stack

- Backend: NestJS, TypeScript, Socket.io, Drizzle ORM, PostgreSQL, Redis, Swagger
- Frontend: React, Vite, TypeScript, Tailwind CSS, Zustand, React Query, Socket.io Client
- Infrastructure: Docker Compose, Redis adapter, cloud-friendly database connections

## Backend

The backend implements:

- `POST /api/v1/login` — anonymous login and session token issuance
- `GET /api/v1/rooms` — list all rooms with active user counts
- `POST /api/v1/rooms` — create a new chat room
- `GET /api/v1/rooms/:id` — get room metadata
- `DELETE /api/v1/rooms/:id` — delete a room by its owner
- `GET /api/v1/rooms/:id/messages` — fetch paginated message history
- `POST /api/v1/rooms/:id/messages` — post a new message

The Socket.io gateway validates session tokens and room membership for every connection. It also broadcasts:

- `room:joined`
- `room:user_joined`
- `room:user_left`
- `message:new`
- `room:deleted`

Global validation, error handling, and response shaping are implemented using NestJS pipes, filters, and interceptors.

### Backend Scripts

From `backend/`:

- `npm run build` — compile TypeScript
- `npm run start:dev` — start in development mode with `ts-node`
- `npm run start` — run compiled production build
- `npm run db:migrate` — run Drizzle migrations
- `npm run db:push` — push schema changes to the database

## Frontend

The frontend delivers:

- authentication experience for anonymous users
- a room list with active online user counts
- a chat room experience with message stream and input box
- real-time socket reconnection handling
- polished animations using Framer Motion
- toast notifications for user feedback

Client code highlights:

- `src/services/socket.ts` — Socket.io connection lifecycle and room binding
- `src/store/authStore.ts` — authentication state management with Zustand
- `src/components/` — reusable UI components, room and chat flows

### Frontend Scripts

From `client/`:

- `npm run dev` — start development server
- `npm run build` — build production assets
- `npm run preview` — preview production build locally

## Local Setup

### 1. Clone repository

```bash
git clone <repo-url>
cd "Roomly-Real-Time Anonymous Chat Application"
```

### 2. Install dependencies

```bash
cd backend
npm install

cd ../client
npm install
```

### 3. Configure backend environment

Create `backend/.env` with the following variables:

```env
PORT=5000
NODE_ENV=development
DATABASE_URL=postgresql://<user>:<password>@<host>:5432/<database>
REDIS_URL=rediss://default:<password>@<host>.upstash.io:6379
SESSION_TTL_SECONDS=86400
```

> `REDIS_URL` supports `rediss://` for TLS-secured Upstash connections.

### 4. Configure frontend environment

Create `client/.env` and set the backend API URL if needed:

```env
VITE_API_URL=http://localhost:5000
```

### 5. Run database migrations

```bash
cd backend
npm run db:migrate
```

### 6. Start backend and frontend

Open two terminals:

```bash
cd backend
npm run start:dev
```

```bash
cd client
npm run dev
```

## API & WebSocket

### REST API

- `POST /api/v1/login` — authenticate anonymously
- `GET /api/v1/rooms` — fetch room list
- `POST /api/v1/rooms` — create room
- `GET /api/v1/rooms/:id` — get room details
- `DELETE /api/v1/rooms/:id` — delete room
- `GET /api/v1/rooms/:id/messages` — fetch messages
- `POST /api/v1/rooms/:id/messages` — send message

### Swagger Documentation

After backend startup, view API docs at:

```
http://localhost:5000/docs
```

### WebSocket

Connect to the backend socket gateway at:

```
/ws/chat?token=<sessionToken>&roomId=<roomId>
```

The frontend uses `socket.io-client` to manage the real-time connection and event lifecycle.

## Database Schema

Roomly persists data in PostgreSQL using Drizzle ORM. The schema includes:

- `users` — anonymous user identities
- `rooms` — chat rooms with unique names and owners
- `messages` — messages tied to rooms, ordered with cursor pagination

Redis is used for:

- session token lookup
- active user tracking per room
- socket-to-room mapping
- pub/sub message broadcast across server instances

## Run the App

### Backend

```bash
cd backend
npm run start:dev
```

### Frontend

```bash
cd client
npm run dev
```

## Project Structure

- `backend/`
  - `src/app.module.ts` — application module loader
  - `src/main.ts` — app bootstrap and Socket.io Redis adapter
  - `src/modules/auth` — anonymous login and session logic
  - `src/modules/rooms` — room management APIs
  - `src/modules/messages` — message persistence endpoints
  - `src/modules/chat` — Socket.io gateway and real-time events
  - `src/modules/redis` — Redis session, presence, and pub/sub logic
  - `src/modules/database` — Drizzle schema and migration entrypoint

- `client/`
  - `src/App.tsx` — top-level route and auth gating
  - `src/components` — UI components and page sections
  - `src/services` — API and socket connection helpers
  - `src/store` — client-side state management

## Future Improvements

- add direct file sharing and media support
- enable private one-on-one chats
- implement auto-scaling container deployment
- add end-to-end tests for backend and UI
- support richer message editing and reactions

---

Roomly showcases practical full-stack engineering with a clear, scalable realtime architecture and a clean user experience.

## Author and license

**Md. Salauddin** — Full-stack engineer (backend-focused).

This project is licensed under the **MIT License**.