# Project Setup Guide

This project consists of a Laravel REST API (Backend) and a Next.js App (Frontend).

## Prerequisites
- PHP 8.2+
- Composer
- Node.js & npm
- MySQL

## Backend Setup (Laravel)
1. **Navigate to backend:**
   ```bash
   cd backend
   ```
2. **Install dependencies:**
   ```bash
   composer install
   ```
3. **Database Setup:**
   - Create a MySQL database named `project_db`.
   - Update `.env` file if your MySQL credentials (username/password) are different.
4. **Run Migrations & Seeders:**
   - This will create the tables and the default admin user.
   ```bash
   php artisan migrate --seed
   ```
5. **Storage Link:**
   - Required for image uploads to be accessible via URL.
   ```bash
   php artisan storage:link
   ```
6. **Start Backend Server:**
   ```bash
   php artisan serve
   ```

## Frontend Setup (Next.js)
1. **Navigate to frontend:**
   ```bash
   cd frontend
   ```
2. **Install dependencies:**
   ```bash
   npm install
   # On Windows, if you get a script error, use: npm.cmd install
   ```
3. **Start Frontend Server:**
   ```bash
   npm run dev
   # On Windows, if you get a script error, use: npm.cmd run dev
   ```

## Admin Credentials
- **URL:** `http://localhost:3000/login`
- **Email:** `admin@gmail.com`
- **Password:** `Admin@123`

## Simple Architecture Explanation
- **Backend (Laravel):**
  - **Sanctum:** Handles secure API token authentication.
  - **Controllers:** `AuthController` for login/logout, `CategoryController` for CRUD.
  - **Storage:** Images are stored in `storage/app/public` and linked to `public/storage`.
- **Frontend (Next.js):**
  - **App Router:** Modern routing structure.
  - **Axios:** Handles HTTP requests with interceptors for attaching tokens.
  - **Tailwind CSS:** Premium and responsive UI design.
  - **Dynamic States:** Real-time updates when categories are created or modified.
