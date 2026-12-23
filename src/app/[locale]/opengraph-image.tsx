import { PROFILE } from '@src/data/cv.ts'
import { resolveLocale } from '@src/i18n/locale.ts'
import { routing } from '@src/i18n/routing.ts'
import { ImageResponse } from 'next/og'
import { getTranslations } from 'next-intl/server'

export const alt = PROFILE.name
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

const COLORS = {
  background: '#09090b',
  foreground: '#fafafa',
  primary: '#51a2ff',
  muted: '#9f9fa9',
  border: '#3f3f46',
}

type OpenGraphImageProps = {
  params: Promise<{ locale: string }>
}

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }))
}

export default async function OpenGraphImage({ params }: OpenGraphImageProps) {
  const locale = await resolveLocale(params)
  const t = await getTranslations({ locale, namespace: 'profile' })

  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: 56,
        background: COLORS.background,
        color: COLORS.foreground,
      }}
    >
      <svg
        aria-hidden="true"
        width={160}
        height={160}
        viewBox="0 0 24 24"
        fill="none"
        stroke={COLORS.primary}
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="m18 16 4-4-4-4" />
        <path d="m6 8-4 4 4 4" />
        <path d="m14.5 4-5 16" />
      </svg>
      <div style={{ width: 2, height: 180, background: COLORS.border }} />
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <div style={{ fontSize: 84 }}>{PROFILE.name}</div>
        <div style={{ fontSize: 44, color: COLORS.muted }}>{t('position')}</div>
      </div>
    </div>,
    size,
  )
}
