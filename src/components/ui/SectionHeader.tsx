import { clsx } from 'clsx'

interface SectionHeaderProps {
  label?: string
  title: string
  gradientWord?: string
  subtitle?: string
  align?: 'center' | 'left'
  className?: string
}

export default function SectionHeader({
  label,
  title,
  gradientWord,
  subtitle,
  align = 'center',
  className,
}: SectionHeaderProps) {
  const renderTitle = () => {
    if (!gradientWord) return title

    const parts = title.split(new RegExp(`(${gradientWord})`, 'i'))
    return parts.map((part, i) =>
      part.toLowerCase() === gradientWord.toLowerCase() ? (
        <span key={i} className="gradient-text">
          {part}
        </span>
      ) : (
        part
      )
    )
  }

  return (
    <div
      className={clsx(
        'mb-12 md:mb-16',
        align === 'center' && 'text-center',
        align === 'left' && 'text-left',
        className
      )}
    >
      {label && (
        <div className="inline-flex items-center gap-2 mb-4">
          <div className="w-8 h-px bg-blue-accent" />
          <span className="text-blue-accent text-sm font-semibold uppercase tracking-widest">
            {label}
          </span>
          <div className="w-8 h-px bg-blue-accent" />
        </div>
      )}
      <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-bold text-off-white leading-tight mb-4">
        {renderTitle()}
      </h2>
      {subtitle && (
        <p
          className={clsx(
            'text-lg text-slate-400 leading-relaxed',
            align === 'center' && 'max-w-2xl mx-auto'
          )}
        >
          {subtitle}
        </p>
      )}
    </div>
  )
}
