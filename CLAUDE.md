# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Stairway to Heaven is a household inventory management system for tracking valuables and estate planning. Users can catalog belongings, attach photos, designate beneficiaries, and export to CSV.

## Tech Stack

- **Frontend:** Vue 3 + Vite + TypeScript + Tailwind CSS + Pinia
- **Backend:** Node.js + Express + TypeScript
- **Database:** PostgreSQL with Prisma ORM
- **Auth:** JWT with bcrypt
- **File Upload:** Multer

## Build Commands

```bash
# Install dependencies (from root)
npm install

# Run both frontend and backend in development
npm run dev

# Run only frontend (port 5173)
npm run dev:client

# Run only backend (port 3000)
npm run dev:server

# Build for production
npm run build

# Database commands
npm run db:generate    # Generate Prisma client
npm run db:migrate     # Run migrations
npm run db:seed        # Seed default categories
```

## Project Structure

```
├── client/                 # Vue 3 frontend
│   ├── src/
│   │   ├── components/     # Reusable components (AppLayout, PhotoUpload, etc.)
│   │   ├── views/          # Page components
│   │   ├── stores/         # Pinia stores (auth, items, categories, beneficiaries)
│   │   ├── services/       # API client functions
│   │   ├── types/          # TypeScript interfaces
│   │   └── router/         # Vue Router config
│   └── package.json
├── server/                 # Express backend
│   ├── src/
│   │   ├── routes/         # API route handlers
│   │   ├── controllers/    # Request handlers
│   │   ├── middleware/     # Auth, validation, upload
│   │   ├── services/       # Business logic
│   │   └── utils/          # Helpers (db.ts, jwt.ts, password.ts)
│   ├── prisma/
│   │   ├── schema.prisma   # Database schema
│   │   └── seed.ts         # Seed script
│   └── package.json
├── uploads/                # Photo storage
└── package.json            # Root workspace config
```

## Database Models

- **User** - Account with email/password
- **Category** - Item categories (Electronics, Jewelry, etc.)
- **Beneficiary** - People who inherit items (name, relationship, contact)
- **Item** - Inventory items with value, location, condition, notes
- **ItemPhoto** - Photos attached to items

## API Routes

All API routes are prefixed with `/api`:

**Auth:**
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

**Items:**
- `GET /api/items` - List items (supports ?search, ?categoryId, ?beneficiaryId)
- `GET /api/items/:id` - Get item
- `POST /api/items` - Create item
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item

**Photos:**
- `GET /api/items/:itemId/photos` - List photos
- `POST /api/items/:itemId/photos` - Upload photos (multipart/form-data)
- `DELETE /api/items/:itemId/photos/:photoId` - Delete photo

**Categories:**
- `GET /api/categories` - List categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

**Beneficiaries:**
- `GET /api/beneficiaries` - List beneficiaries
- `GET /api/beneficiaries/:id` - Get beneficiary with items
- `POST /api/beneficiaries` - Create beneficiary
- `PUT /api/beneficiaries/:id` - Update beneficiary
- `DELETE /api/beneficiaries/:id` - Delete beneficiary

**Export:**
- `GET /api/export/csv` - Download inventory as CSV
- `GET /api/export/summary` - Get inventory summary stats

## Environment Variables

Copy `server/.env.example` to `server/.env` and configure:
- `DATABASE_URL` - PostgreSQL connection string
- `JWT_SECRET` - Secret for signing tokens
- `JWT_EXPIRES_IN` - Token expiration (default: 7d)
- `PORT` - Server port (default: 3000)
- `UPLOAD_DIR` - Photo upload directory
- `MAX_FILE_SIZE` - Max upload size in bytes (default: 5MB)

## Key Files

- `server/prisma/schema.prisma` - Database schema definition
- `server/src/middleware/auth.ts` - JWT authentication middleware
- `server/src/middleware/upload.ts` - Multer file upload config
- `client/src/stores/auth.ts` - Authentication state management
- `client/src/components/AppLayout.vue` - Main app layout with navigation
- `client/src/components/PhotoUpload.vue` - Photo upload component
