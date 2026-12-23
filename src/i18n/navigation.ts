import { createNavigation } from 'next-intl/navigation'
import { routing } from './routing.ts'

export const { getPathname, Link, usePathname, useRouter } = createNavigation(routing)
