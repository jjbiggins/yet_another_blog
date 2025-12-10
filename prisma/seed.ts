import { PrismaClient } from '@prisma/client'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  // Create admin user
  const passwordHash = await bcrypt.hash('admin123', 10)
  const admin = await prisma.admin.upsert({
    where: { username: 'admin' },
    update: {},
    create: {
      username: 'admin',
      passwordHash: passwordHash,
    },
  })

  console.log('Created admin user:', admin.username)

  // Create sample posts
  const posts = [
    {
      title: 'Getting Started with Next.js 14',
      content: `# Getting Started with Next.js 14

Next.js 14 brings exciting new features and improvements to the React framework. In this post, we'll explore the key updates and how to get started.

## What's New

- **App Router**: The new App Router provides a more intuitive way to structure your applications
- **Server Components**: Improved performance with React Server Components
- **Turbopack**: Faster bundling for development

## Installation

\`\`\`bash
npx create-next-app@latest my-app
\`\`\`

## Conclusion

Next.js 14 is a powerful framework that makes building React applications easier and more performant.`,
      featuredImage: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=800&h=600&fit=crop',
      tags: JSON.stringify(['Next.js', 'React', 'Web Development']),
      publishedDate: new Date('2024-01-15'),
    },
    {
      title: 'The Art of Clean Code',
      content: `# The Art of Clean Code

Writing clean, maintainable code is essential for any developer. Let's explore some key principles.

## Principles of Clean Code

1. **Meaningful Names**: Use descriptive variable and function names
2. **Small Functions**: Keep functions focused and small
3. **Comments**: Write comments that explain why, not what
4. **DRY**: Don't Repeat Yourself

## Benefits

- Easier to understand
- Easier to maintain
- Easier to test
- Easier to collaborate

Start applying these principles today and watch your code quality improve!`,
      featuredImage: 'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=800&h=600&fit=crop',
      tags: JSON.stringify(['Programming', 'Best Practices', 'Software Engineering']),
      publishedDate: new Date('2024-01-10'),
    },
    {
      title: 'Building Responsive Web Designs',
      content: `# Building Responsive Web Designs

Responsive design is crucial in today's multi-device world. Here's how to create websites that work everywhere.

## Mobile-First Approach

Start designing for mobile devices first, then scale up:

\`\`\`css
.container {
  width: 100%;
  padding: 1rem;
}

@media (min-width: 768px) {
  .container {
    max-width: 1200px;
    margin: 0 auto;
  }
}
\`\`\`

## Key Techniques

- Flexible grids
- Media queries
- Flexible images
- CSS Grid and Flexbox

## Tools

- TailwindCSS
- Bootstrap
- CSS Grid
- Flexbox

Create beautiful, responsive designs that work on any device!`,
      featuredImage: 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?w=800&h=600&fit=crop',
      tags: JSON.stringify(['CSS', 'Responsive Design', 'Web Design']),
      publishedDate: new Date('2024-01-05'),
    },
  ]

  for (const post of posts) {
    await prisma.post.create({
      data: post,
    })
  }

  console.log(`Created ${posts.length} sample posts`)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  })

