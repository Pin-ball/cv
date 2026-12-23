import { routing } from '@src/i18n/routing.ts'
import createMiddleware from 'next-intl/middleware'

export default createMiddleware(routing)

export const config = {
  matcher: '/((?!api|trpc|_next|_vercel|.*opengraph-image|.*\\..*).*)',
}
