import { ReactNode } from 'react'

type LegalPageProps = {
  title: string
  children?: ReactNode
}

export default function LegalPage({ title, children }: LegalPageProps) {
  return (
    <article className="page-wrap pb-24 pt-[calc(var(--header-h)+72px)]">
      <h1 className="display text-[clamp(48px,8vw,120px)]">{title}</h1>
      <div className="mt-10 flex max-w-[68ch] flex-col gap-4 text-lg">
        {children ?? <p className="text-plum-soft">Die Angaben werden in Kürze ergänzt.</p>}
      </div>
    </article>
  )
}
