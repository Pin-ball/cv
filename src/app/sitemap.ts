import { SITE_URL } from '@src/data/site.ts'
import { getPathname } from '@src/i18n/navigation.ts'
import { routing } from '@src/i18n/routing.ts'
import type { MetadataRoute } from 'next'
import type { Locale } from 'next-intl'

const homeUrl = (locale: Locale) => new URL(getPathname({ href: '/', locale }), SITE_URL).href

export default function sitemap(): MetadataRoute.Sitemap {
  const languages = Object.fromEntries(routing.locales.map((locale) => [locale, homeUrl(locale)]))

  return routing.locales.map((locale) => ({
    url: homeUrl(locale),
    alternates: { languages },
  }))
}
