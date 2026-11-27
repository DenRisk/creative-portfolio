export type SkillId =
  | 'html'
  | 'css'
  | 'sass'
  | 'javascript'
  | 'typescript'
  | 'rxjs'
  | 'angular'
  | 'react'
  | 'nextjs'
  | 'tailwind'
  | 'composable-storefront'
  | 'threejs'
  | 'ux'
  | 'figma'
  | 'git'
  | 'claude-code'
  | 'seo'
  | 'blender'
  | 'responsive'
  | 'performance'
  | 'accessibility'
  | 'state-management'

/** code = frontend technologies, design, workflow = tools, practice = ways of working (know-how). */
export type SkillLayer = 'design' | 'code' | 'workflow' | 'practice'

export type Skill = {
  id: SkillId
  label: string
  layer: SkillLayer
}
