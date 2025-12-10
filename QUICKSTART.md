# Quick Start Guide

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Initialize Database
```bash
npx prisma db push
```

### 3. Seed Database
```bash
npm run db:seed
```

This creates:
- Admin user: `admin` / `admin123`
- 3 sample blog posts

### 4. Start Development Server
```bash
npm run dev
```

### 5. Access the Application
- **Homepage**: http://localhost:3000
- **Admin Login**: http://localhost:3000/admin/login
  - Username: `admin`
  - Password: `admin123`

## Features Checklist

✅ Full-screen hero image (100vh)  
✅ Navigation bar with 5 dropdown menus  
✅ Search icon with instant search  
✅ Blog listing grid (image, title, date)  
✅ Individual post pages  
✅ Admin login (password protected)  
✅ Admin dashboard with post list  
✅ Post editor (Markdown, image, tags)  
✅ Full-site search (titles, content, tags)  
✅ Responsive design  
✅ Lazy-loaded images  
✅ Clean URLs for posts  

## Creating Your First Post

1. Go to `/admin/login`
2. Login with credentials above
3. Click "Create New Post"
4. Fill in:
   - Title (required)
   - Content (Markdown supported)
   - Featured Image URL (optional)
   - Tags (comma-separated)
5. Click "Publish Post"

## Search Tips

- Click the search icon in the navbar
- Type to search instantly
- Searches through titles, content, and tags
- Results update as you type

## Troubleshooting

### Database Issues
If you get database errors:
```bash
rm -rf prisma/dev.db prisma/dev.db-journal
npx prisma db push
npm run db:seed
```

### Port Already in Use
Change the port:
```bash
PORT=3001 npm run dev
```

### Build Issues
Clear Next.js cache:
```bash
rm -rf .next
npm run build
```

## Production Deployment

1. Build the application:
```bash
npm run build
```

2. Start production server:
```bash
npm start
```

3. **Important**: Change the default admin password before deploying!

## Support

For issues or questions, check the main README.md file.

