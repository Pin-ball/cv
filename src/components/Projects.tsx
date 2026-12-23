import { PROJECTS } from '@src/data/cv.ts'
import { Badge } from '@src/ui/Badge.tsx'
import { Card } from '@src/ui/Card.tsx'
import { SectionTitle } from '@src/ui/SectionTitle.tsx'
import { Circle, ExternalLink, LaptopMinimal } from 'lucide-react'
import { useTranslations } from 'next-intl'

export function Projects() {
  const t = useTranslations('projects')

  return (
    <section>
      <SectionTitle icon={LaptopMinimal}>{t('title')}</SectionTitle>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 print:grid-cols-2 print:gap-2">
        {PROJECTS.map(({ id, name, demo, repository, languages }) => (
          <Card key={id}>
            <header className="flex items-start justify-between gap-1.5 font-semibold">
              <h3>
                {demo ? (
                  <a
                    href={demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary focus-visible:after:ring-ring/50 flex items-center gap-2 outline-none after:absolute after:inset-0 after:rounded-xl hover:underline focus-visible:after:ring-[3px]"
                  >
                    {name}
                    <ExternalLink aria-hidden="true" className="text-muted-foreground size-3" />
                  </a>
                ) : (
                  <span className="text-primary">{name}</span>
                )}
              </h3>

              {repository ? (
                <a
                  href={repository}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${t('access.public')} – ${name} (GitHub)`}
                  className="relative z-10 hover:underline"
                >
                  <Badge>{t('access.public')}</Badge>
                </a>
              ) : (
                <Badge>{t('access.private')}</Badge>
              )}
            </header>

            <div className="flex h-full flex-col justify-between">
              <p className="text-muted-foreground mb-3 line-clamp-5 text-sm">
                {t(`${id}.description`)}
              </p>

              <ul className="text-muted-foreground flex items-center gap-3 text-xs">
                {languages.map((language) => (
                  <li key={language.name} className="flex items-center gap-1">
                    <Circle
                      aria-hidden="true"
                      fill="currentColor"
                      className="size-2"
                      style={{ color: language.color }}
                    />
                    {language.name}
                  </li>
                ))}
              </ul>
            </div>
          </Card>
        ))}
      </div>
    </section>
  )
}
