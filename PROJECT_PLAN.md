# Stairway to Heaven - Project Plan

A household inventory management system for tracking valuables and estate planning.

## Overview

Users can catalog their belongings (electronics, jewelry, furniture, etc.), attach photos, and designate beneficiaries for estate planning purposes. The system supports CSV export for record-keeping and insurance documentation.

## Tech Stack

- **Frontend:** Vue 3 + Vite + TypeScript
- **Backend:** Node.js + Express + TypeScript
- **Database:** PostgreSQL
- **ORM:** Prisma
- **Authentication:** JWT with bcrypt
- **File Storage:** Local filesystem (with option to migrate to S3)
- **Styling:** Tailwind CSS

## Features

### Core Features
- User registration and authentication
- CRUD operations for inventory items
- Photo upload (multiple photos per item)
- Category management (electronics, jewelry, furniture, etc.)
- Beneficiary assignment (who inherits each item)
- CSV export of full inventory

### Item Properties
- Name
- Description
- Category
- Estimated value
- Purchase date
- Serial number (optional)
- Location in home
- Condition
- Photos (multiple)
- Beneficiary (who it goes to)
- Notes

## Data Models

### User
```
id
email
password_hash
name
created_at
updated_at
```

### Category
```
id
user_id
name
created_at
```

### Beneficiary
```
id
user_id
name
relationship
contact_info
notes
created_at
updated_at
```

### Item
```
id
user_id
category_id
beneficiary_id (nullable)
name
description
estimated_value
purchase_date
serial_number
location
condition
notes
created_at
updated_at
```

### ItemPhoto
```
id
item_id
file_path
filename
uploaded_at
```

## Project Structure

```
stairway-to-heaven/
├── client/                 # Vue frontend
│   ├── src/
│   │   ├── components/
│   │   ├── views/
│   │   ├── stores/         # Pinia stores
│   │   ├── services/       # API calls
│   │   ├── types/
│   │   └── router/
│   └── package.json
├── server/                 # Express backend
│   ├── src/
│   │   ├── routes/
│   │   ├── controllers/
│   │   ├── middleware/
│   │   ├── services/
│   │   └── utils/
│   ├── prisma/
│   │   └── schema.prisma
│   └── package.json
├── uploads/                # Photo storage
└── package.json            # Root workspace
```

## API Endpoints

### Auth
- `POST /api/auth/register` - Create account
- `POST /api/auth/login` - Login
- `GET /api/auth/me` - Get current user

### Items
- `GET /api/items` - List all items (with filters)
- `GET /api/items/:id` - Get single item
- `POST /api/items` - Create item
- `PUT /api/items/:id` - Update item
- `DELETE /api/items/:id` - Delete item
- `POST /api/items/:id/photos` - Upload photos
- `DELETE /api/items/:id/photos/:photoId` - Delete photo

### Categories
- `GET /api/categories` - List categories
- `POST /api/categories` - Create category
- `PUT /api/categories/:id` - Update category
- `DELETE /api/categories/:id` - Delete category

### Beneficiaries
- `GET /api/beneficiaries` - List beneficiaries
- `POST /api/beneficiaries` - Create beneficiary
- `PUT /api/beneficiaries/:id` - Update beneficiary
- `DELETE /api/beneficiaries/:id` - Delete beneficiary

### Export
- `GET /api/export/csv` - Download inventory as CSV

## Implementation Phases

### Phase 1: Foundation
- [ ] Initialize monorepo structure
- [ ] Set up Express server with TypeScript
- [ ] Configure Prisma with PostgreSQL
- [ ] Create database schema and migrations
- [ ] Set up Vue project with Vite
- [ ] Configure Tailwind CSS

### Phase 2: Authentication
- [ ] User registration endpoint
- [ ] User login endpoint
- [ ] JWT middleware
- [ ] Vue auth store and login/register views
- [ ] Protected route handling

### Phase 3: Core CRUD
- [ ] Items API (create, read, update, delete)
- [ ] Categories API
- [ ] Beneficiaries API
- [ ] Vue views for managing items, categories, beneficiaries
- [ ] Item list with filtering and search

### Phase 4: Photos
- [ ] Multer setup for file uploads
- [ ] Photo upload endpoint
- [ ] Photo deletion endpoint
- [ ] Photo display in Vue
- [ ] Image thumbnails

### Phase 5: Export & Polish
- [ ] CSV export endpoint
- [ ] Dashboard with summary stats
- [ ] Responsive design refinements
- [ ] Error handling and validation
- [ ] Loading states

## Default Categories

Pre-seed these categories for new users:
- Electronics
- Jewelry
- Furniture
- Artwork
- Vehicles
- Collectibles
- Clothing
- Tools
- Appliances
- Other
