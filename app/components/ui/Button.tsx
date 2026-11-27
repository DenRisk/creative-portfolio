import { ButtonHTMLAttributes, ReactNode } from 'react'
import { UiIconName } from '@/app/models/icons'
import { Icon } from '@/app/components/ui/Icon'

type Variant = 'primary' | 'outline' | 'quiet'
type Tone = 'light' | 'dark'

type Shared = {
  children: ReactNode
  variant?: Variant
  tone?: Tone
  icon?: UiIconName
  /** Icon before the label instead of after it. */
  iconFirst?: boolean
  className?: string
}

const base =
  'inline-flex items-center justify-center gap-2 font-semibold text-[15px] leading-none whitespace-nowrap select-none ' +
  'transition-[background-color,color,border-color,transform] duration-200 ease-[var(--ease-out)] active:scale-[0.97]'

const variants: Record<Tone, Record<Variant, string>> = {
  light: {
    primary: 'min-h-12 px-6 rounded-full bg-magenta text-white hover:bg-magenta-strong',
    outline: 'min-h-12 px-6 rounded-full border-[1.5px] border-plum/70 text-plum hover:bg-plum hover:text-rose hover:border-plum',
    quiet: 'min-h-11 px-1 text-plum underline underline-offset-[6px] decoration-1 hover:decoration-2',
  },
  dark: {
    primary: 'min-h-12 px-6 rounded-full bg-magenta text-white hover:bg-pink',
    outline:
      'min-h-12 px-6 rounded-full border-[1.5px] border-on-dark/55 text-on-dark hover:bg-on-dark hover:text-aubergine hover:border-on-dark',
    quiet: 'min-h-11 px-1 text-on-dark underline underline-offset-[6px] decoration-1 hover:decoration-2',
  },
}

export const buttonClass = (variant: Variant = 'primary', tone: Tone = 'light', className = '') =>
  `${base} ${variants[tone][variant]} ${className}`

function Content({ children, icon, iconFirst }: Pick<Shared, 'children' | 'icon' | 'iconFirst'>) {
  const glyph = icon ? <Icon name={icon} size={17} /> : null
  return (
    <>
      {iconFirst && glyph}
      <span>{children}</span>
      {!iconFirst && glyph}
    </>
  )
}

type ButtonLinkProps = Shared & {
  href: string
  external?: boolean
  download?: boolean
}

export function ButtonLink({ href, external, download, variant, tone, className, ...content }: ButtonLinkProps) {
  return (
    <a
      href={href}
      className={buttonClass(variant, tone, className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...(download ? { download: true } : {})}
    >
      <Content {...content} />
      {external && <span className="sr-only">(öffnet in neuem Tab)</span>}
    </a>
  )
}

type ButtonProps = Shared & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'>

export function Button({ variant, tone, className, children, icon, iconFirst, type = 'button', ...rest }: ButtonProps) {
  return (
    <button type={type} className={buttonClass(variant, tone, className)} {...rest}>
      <Content icon={icon} iconFirst={iconFirst}>
        {children}
      </Content>
    </button>
  )
}
