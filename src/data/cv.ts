import type { LucideIcon } from 'lucide-react'
import { Cloud, Code, Database, Wrench } from 'lucide-react'

type Language = {
  name: string
  color: string
}

const REACT: Language = { name: 'React.js', color: '#61dafb' }
const TYPESCRIPT: Language = { name: 'TypeScript', color: '#3178c6' }
const WEBGL: Language = { name: 'WebGL', color: '#f97316' }

type Project = {
  id: 'automaton' | 'kayoo' | 'biclou' | 'lyonHunt'
  name: string
  demo?: string
  repository?: string
  languages: Language[]
}

type Experience = {
  id: 'koesio' | 'ldlc'
  company: string
  location: string
  technologies: string[]
}

type SkillGroup = {
  id: 'frontend' | 'backend' | 'cloud' | 'tools'
  icon: LucideIcon
  skills: string[]
}

type Education = {
  id: 'epitech' | 'iut'
  institution: string
  location: string
  period: string
  gpa?: string
}

export const PROFILE = {
  name: 'Damien Herrero',
  location: 'Lyon',
  careerStartYear: 2022,
  github: 'https://github.com/Pin-ball',
  linkedin: 'https://www.linkedin.com/in/damien-herrero-b110111bb/',
  email: 'herrero.damien.1@gmail.com',
}

export const PROJECTS: Project[] = [
  {
    id: 'automaton',
    name: 'Automaton',
    demo: 'https://automaton.damien-herrero.fr',
    repository: 'https://github.com/Pin-ball/automaton',
    languages: [REACT, TYPESCRIPT, WEBGL],
  },
  {
    id: 'kayoo',
    name: 'Kayoo',
    demo: 'https://kayoo.damien-herrero.fr',
    repository: 'https://github.com/Pin-ball/mr-patate',
    languages: [REACT, TYPESCRIPT],
  },
  {
    id: 'biclou',
    name: 'Biclou',
    demo: 'https://biclou.damien-herrero.fr',
    languages: [REACT, TYPESCRIPT],
  },
  {
    id: 'lyonHunt',
    name: 'Lyon Treasure Hunt',
    languages: [REACT, TYPESCRIPT],
  },
]

export const EXPERIENCES: Experience[] = [
  {
    id: 'koesio',
    company: 'Koesio',
    location: 'Lyon',
    technologies: [
      'NestJS',
      'React.js',
      'TypeScript',
      'Docker',
      'PostgreSQL',
      'Elasticsearch',
      'Figma',
    ],
  },
  {
    id: 'ldlc',
    company: 'LDLC - LDLC VR Studio',
    location: 'Limonest',
    technologies: ['Symfony', 'React.js', 'TypeScript', 'Python', 'Docker', 'MySQL', 'Figma'],
  },
]

export const SKILLS: SkillGroup[] = [
  {
    id: 'frontend',
    icon: Code,
    skills: ['React.js', 'Next.js', 'Vue.js', 'TypeScript', 'Storybook', 'Tailwind', 'Zustand'],
  },
  {
    id: 'backend',
    icon: Database,
    skills: ['NestJS', 'Express.js', 'Symfony', 'Python', 'PostgreSQL', 'Elasticsearch', 'MongoDB'],
  },
  {
    id: 'cloud',
    icon: Cloud,
    skills: ['Docker', 'Kubernetes', 'Rancher', 'Jenkins', 'CI/CD', 'Nginx', 'Linux'],
  },
  {
    id: 'tools',
    icon: Wrench,
    skills: ['Jira', 'GitLab', 'GitHub', 'Figma', 'Postman'],
  },
]

export const EDUCATION: Education[] = [
  {
    id: 'epitech',
    institution: 'Epitech',
    location: 'Lyon',
    period: '2022',
    gpa: '4.0',
  },
  {
    id: 'iut',
    institution: 'IUT',
    location: 'Montpellier',
    period: '2015 - 2017',
  },
]
