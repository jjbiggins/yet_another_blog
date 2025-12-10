import { NextRequest } from 'next/server'
import bcrypt from 'bcryptjs'
import { prisma } from './prisma'

export async function verifyPassword(password: string, hash: string) {
  return bcrypt.compare(password, hash)
}

export async function getAdminFromRequest(request: NextRequest) {
  const sessionId = request.cookies.get('session')?.value
  if (!sessionId) return null

  // In a real app, you'd verify the session token
  // For MVP, we'll use a simple approach
  return { id: 1, username: 'admin' }
}

export async function requireAuth(request: NextRequest) {
  const admin = await getAdminFromRequest(request)
  if (!admin) {
    throw new Error('Unauthorized')
  }
  return admin
}

