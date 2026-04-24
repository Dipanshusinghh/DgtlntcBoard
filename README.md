# Digital Notice Board Web Application

A full-stack web application built with the MERN stack (MongoDB, Express, React, Node.js) + Tailwind CSS.

## Features

- **Public Users**: View all notices sorted by latest, with search and dark mode support.
- **Admin**: Secure login with JWT, full CRUD (Create, Read, Update, Delete) for notices through a custom dashboard.
- **Real-time feel**: The public frontend polls for new notices without page reloads.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, Lucide React (Icons), Axios, React Router.
- **Backend**: Node.js, Express, MongoDB (Mongoose), JWT Auth, bcryptjs.

## Installation & Setup

### Prerequisites

- Node.js (v16+)
- MongoDB (Running locally on `mongodb://127.0.0.1:27017/digital_notice_board` or via Atlas)

### 1. Backend Setup

1. Open a terminal and navigate to the `server` directory:
   ```bash
   cd server
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Set up the environment variables:
   A `.env` file is already created. By default it uses `mongodb://127.0.0.1:27017/digital_notice_board`. If you are using MongoDB Atlas, replace `MONGO_URI` with your connection string.
4. Seed the database (Creates the default Admin user):
   ```bash
   npm run data:import
   ```
   *Default Admin Credentials:*
   - **Username**: `admin`
   - **Password**: `password123`
5. Start the backend server:
   ```bash
   npm run dev
   ```
   The backend will run on `http://localhost:5000`.

### 2. Frontend Setup

1. Open a new terminal and navigate to the `client` directory:
   ```bash
   cd client
   ```
2. Install dependencies:
   ```bash
   npm install --legacy-peer-deps
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
   The frontend will run on `http://localhost:5173`.

## Usage

- **Home Page**: `http://localhost:5173/`
- **Admin Login**: `http://localhost:5173/admin/login`

> **Note**: For GitHub deployment/pushing, this directory has been initialized with `git`. You can add your remote origin and push the code.
