import { NextRequest } from 'next/server'

export function verifyAdminAuth(request: NextRequest): boolean {
  try {
    // Get admin credentials from environment variables only
    const ADMIN_USERNAME = process.env.ADMIN_USERNAME
    const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD
    
    // Require environment variables to be set
    if (!ADMIN_USERNAME || !ADMIN_PASSWORD) {
      console.error('❌ Admin credentials not configured. Please set ADMIN_USERNAME and ADMIN_PASSWORD environment variables.')
      return false
    }

    // Get authorization header
    const authHeader = request.headers.get('authorization')
    
    if (!authHeader || !authHeader.startsWith('Basic ')) {
      return false
    }

    // Decode base64 credentials
    const base64Credentials = authHeader.split(' ')[1]
    const credentials = Buffer.from(base64Credentials, 'base64').toString('ascii')
    const [username, password] = credentials.split(':')

    // Verify credentials
    return username === ADMIN_USERNAME && password === ADMIN_PASSWORD
  } catch (error) {
    console.error('Error verifying admin auth:', error)
    return false
  }
}

export function createAdminAuthResponse(message: string = 'Unauthorized') {
  return new Response(message, {
    status: 401,
    headers: {
      'WWW-Authenticate': 'Basic realm="Admin Access"',
    },
  })
}