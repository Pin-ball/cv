import { PROFILE } from '@src/data/cv.ts'
import { GithubIcon } from '@src/ui/GithubIcon.tsx'
import { IconLink } from '@src/ui/IconButton.tsx'
import { LinkedinIcon } from '@src/ui/LinkedinIcon.tsx'
import { Mail } from 'lucide-react'

export function Footer() {
  return (
    <footer className="bg-background flex items-center justify-end gap-2 border-t px-4 py-1 print:hidden">
      <IconLink label="GitHub" href={PROFILE.github} target="_blank" rel="noopener noreferrer">
        <GithubIcon aria-hidden="true" className="size-4" />
      </IconLink>
      <IconLink label="LinkedIn" href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer">
        <LinkedinIcon aria-hidden="true" className="size-4" />
      </IconLink>
      <IconLink label="Email" href={`mailto:${PROFILE.email}`}>
        <Mail aria-hidden="true" className="size-4" />
      </IconLink>
    </footer>
  )
}
