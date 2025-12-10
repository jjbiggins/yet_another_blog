# Another Blog - Full-Stack Blogging Platform

A modern, responsive blogging platform built with Next.js 14, TypeScript, Prisma, and SQLite.

## Features

- **Homepage** with full-screen hero image (100vh)
- **Navigation bar** with dropdown menus and search functionality
- **Blog listing** with featured images, titles, and dates
- **Individual post pages** with clean typography and markdown support
- **Full-site search** with instant results (searches titles, content, and tags)
- **Admin authentication** with password protection
- **Admin dashboard** to manage posts
- **Post editor** with Markdown support, image uploads, and tags
- **Responsive design** that works on all devices
- **Lazy-loaded images** for better performance

## Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: TailwindCSS
- **Database**: SQLite with Prisma ORM
- **Authentication**: Cookie-based sessions
- **Markdown Editor**: SimpleMDE
- **Markdown Rendering**: react-markdown

## Getting Started

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up the database:
```bash
npx prisma db push
```

3. Seed the database with sample data:
```bash
npm run db:seed
```

This will create:
- An admin user (username: `admin`, password: `admin123`)
- 3 sample blog posts

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Default Credentials

- **Username**: `admin`
- **Password**: `admin123`

⚠️ **Important**: Change the default password in production!

## Project Structure

```
another-blog/
├── app/
│   ├── admin/              # Admin pages (login, dashboard, editor)
│   ├── api/                # API routes (auth, posts, search)
│   ├── posts/              # Individual post pages
│   ├── globals.css         # Global styles
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Homepage
├── components/             # React components
│   ├── Navbar.tsx          # Navigation bar
│   └── SearchBar.tsx       # Search functionality
├── lib/                    # Utility functions
│   ├── auth.ts             # Authentication helpers
│   └── prisma.ts           # Prisma client
├── prisma/
│   ├── schema.prisma       # Database schema
│   └── seed.ts             # Database seeding script
└── public/                 # Static assets
```

## API Routes

- `POST /api/auth/login` - Admin login
- `POST /api/auth/logout` - Admin logout
- `GET /api/auth/check` - Check authentication status
- `GET /api/posts` - Get all posts
- `POST /api/posts` - Create a new post (admin only)
- `GET /api/posts/[id]` - Get a single post
- `PUT /api/posts/[id]` - Update a post (admin only)
- `DELETE /api/posts/[id]` - Delete a post (admin only)
- `GET /api/search?q=query` - Search posts

## Running in Replit

1. Fork this repository in Replit
2. Run `npm install` in the Replit shell
3. Run `npx prisma db push` to create the database
4. Run `npm run db:seed` to seed sample data
5. Run `npm run dev` to start the server
6. The app will be available at the Replit URL

## Features in Detail

### Search Functionality

The search bar in the navigation provides instant search results as you type. It searches through:
- Post titles
- Post content
- Tags

Results update in real-time with a 300ms debounce for performance.

### Post Editor

The admin post editor includes:
- Markdown editor with live preview
- Title input
- Featured image URL input
- Tags input (comma-separated)
- Publish/Update button

### Responsive Design

The entire application is fully responsive:
- Mobile-first approach
- Breakpoints for tablet and desktop
- Touch-friendly navigation
- Optimized images for different screen sizes

## Database Schema

### Admin
- `id`: Integer (Primary Key)
- `username`: String (Unique)
- `passwordHash`: String
- `createdAt`: DateTime

### Post
- `id`: Integer (Primary Key)
- `title`: String
- `content`: Text
- `featuredImage`: String (Optional)
- `publishedDate`: DateTime
- `tags`: String (JSON array)
- `createdAt`: DateTime
- `updatedAt`: DateTime

## Security Notes

- Passwords are hashed using bcrypt
- Admin routes are protected with authentication checks
- Session cookies are httpOnly
- Input validation on all forms

## Future Enhancements

- User comments
- Post categories
- Draft posts
- Image upload (currently URL-based)
- RSS feed
- SEO optimizations
- Dark mode toggle

## License

MIT

