import { Document } from '@src/components/Document.tsx'
import { PROFILE } from '@src/data/cv.ts'
import { SITE_URL } from '@src/data/site.ts'
import { resolveLocale } from '@src/i18n/locale.ts'
import { getPathname } from '@src/i18n/navigation.ts'
import { routing } from '@src/i18n/routing.ts'
import type { Metadata } from 'next'
import type { Locale } from 'next-intl'
import { getTranslations } from 'next-intl/server'

const OPEN_GRAPH_LOCALES: Record<Locale, string> = {
  fr: 'fr_FR',
  en: 'en_US',
}

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const locale = await resolveLocale(params)
  const t = await getTranslations()
  const title = `${PROFILE.name} – ${t('profile.position')}`
  const description = t('metadata.description')
  const path = getPathname({ href: '/', locale })

  return {
    metadataBase: new URL(SITE_URL),
    title,
    creator: PROFILE.name,
    description,
    alternates: { canonical: path },
    openGraph: {
      title,
      description,
      url: path,
      siteName: PROFILE.name,
      locale: OPEN_GRAPH_LOCALES[locale],
      type: 'website',
    },
    twitter: { card: 'summary_large_image' },
  }
}

export const dynamicParams = false

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function LocaleLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const locale = await resolveLocale(params)

  return <Document locale={locale}>{children}</Document>
}
