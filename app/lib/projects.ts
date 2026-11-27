import { Project, ProjectEffort } from '@/app/models/project'
import { IconIds } from '@/app/models/icons'
import { SkillId } from '@/app/models/skill'

const techLabels: Partial<Record<IconIds, string>> = {
  html: 'HTML',
  css: 'CSS',
  sass: 'Sass',
  javascript: 'JavaScript',
  typescript: 'TypeScript',
  react: 'React',
  angular: 'Angular',
  tailwind: 'Tailwind CSS',
  threejs: 'Three.js',
  blender: 'Blender',
  nextjs: 'Next.js',
}

const techSkills: Partial<Record<IconIds, SkillId>> = {
  html: 'html',
  css: 'css',
  sass: 'sass',
  javascript: 'javascript',
  typescript: 'typescript',
  react: 'react',
  angular: 'angular',
  tailwind: 'tailwind',
  threejs: 'threejs',
  blender: 'blender',
  nextjs: 'nextjs',
}

const techOf = (project: Project) =>
  project.techIcons.filter((t): t is IconIds => t !== 'separator')

export const projectTech = (project: Project): string[] =>
  techOf(project).flatMap(t => (techLabels[t] ? [techLabels[t]] : []))

export const projectSkills = (project: Project): SkillId[] =>
  techOf(project).flatMap(t => (techSkills[t] ? [techSkills[t]] : []))

/** Featured projects first, the rest in data order. */
export const orderProjects = (list: Project[]) =>
  list
    .map((p, i) => ({ p, i }))
    .sort((a, b) => Number(!!b.p.featured) - Number(!!a.p.featured) || a.i - b.i)
    .map(({ p }) => p)

export const projectKindLabel = {
  app: 'Web-App',
  landing: 'Landingpage',
  scene: '3D-Szene',
} as const

export const projectEffort: Record<ProjectEffort, { level: number; label: string; hint: string }> =
  {
    small: {
      level: 1,
      label: 'Kompakt',
      hint: 'Klar umrissene Aufgabe mit einer Ansicht und überschaubarer Logik.',
    },
    medium: {
      level: 2,
      label: 'Mittel',
      hint: 'Mehrere Zustände, Interaktionen oder Animationen.',
    },
    large: {
      level: 3,
      label: 'Umfangreich',
      hint: 'Viele Funktionen und Ansichten, eigene Datenverwaltung oder aufwendige Modellierung.',
    },
  }

/** Shortest signed distance from `active` to `i` on a ring of `n` items (negative = before). */
export const ringOffset = (i: number, active: number, n: number) => {
  if (n < 2) return 0
  let d = (((i - active) % n) + n) % n
  if (d > n / 2) d -= n
  return d
}

export const projectId = (project: Project) =>
  project.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
