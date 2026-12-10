import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, X } from 'lucide-react'
import { EsArGeeMark } from '@/components/brand'
import { imagePath } from '@/content'
import { cn } from '@/lib/utils'

interface ShowcaseSection {
  id: string
  title: string
  image: string
  description: string
}

interface EditorialColumnShowcaseProps {
  brandName: string
  taglineTop: string
  taglineBottom: string
  headlineTop: string
  headlineBottom: string
  ctaLabel: string
  scrollHintLabel: string
  theme: 'light'
  sections: ShowcaseSection[]
  onCtaClick?: () => void
}

export function ShowcaseImage({ image, className }: { image: string; className?: string }) {
  return (
    <div className={cn('showcase-image', className)}>
      <img src={imagePath(image)} alt="" onError={(event) => { event.currentTarget.hidden = true }} />
    </div>
  )
}

export function EditorialColumnShowcase(props: EditorialColumnShowcaseProps) {
  const [expanded, setExpanded] = useState<number | null>(null)
  const [hovered, setHovered] = useState<number | null>(null)
  const reduced = useReducedMotion()
  const active = props.sections[expanded ?? hovered ?? 0]
  const isExpanded = expanded !== null

  return (
    <div className="showcase" data-theme={props.theme} onKeyDown={(event) => {
      if (event.key === 'Escape' && isExpanded) {
        setExpanded(null)
        setHovered(null)
        document.getElementById(`showcase-trigger-${expanded}`)?.focus()
      }
    }}>
      <div className={cn('showcase-stage', isExpanded && 'is-expanded')}>
        <div className="showcase-copy">
          <div className="hero-kicker"><EsArGeeMark inverse={isExpanded} /><span>{props.taglineTop} {props.taglineBottom}</span></div>
          <h1 aria-label={`${props.brandName} — ${props.headlineTop} ${props.headlineBottom}`}>
            <span>{props.headlineTop}</span>
            <span>{props.headlineBottom}</span>
          </h1>
          <p>Research at the intersection of artificial intelligence, food, nutrition and health.</p>
          <div className="hero-actions">
            {props.onCtaClick
              ? <a className="hero-cta" href="#contact" onClick={props.onCtaClick}>{props.ctaLabel}<ArrowUpRight aria-hidden="true" /></a>
              : <button className="hero-cta" onClick={() => setExpanded(((expanded ?? -1) + 1) % props.sections.length)}>{props.ctaLabel}<ArrowUpRight aria-hidden="true" /></button>}
            <a className="next-link" href="#vision" aria-label="Next section: Vision"><ArrowDown aria-hidden="true" />{props.scrollHintLabel}</a>
          </div>
        </div>
        <div className="showcase-visual">
          <AnimatePresence initial={false}>
            <motion.div className="stage-photo" key={active.id} initial={reduced ? false : { opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: reduced ? 0 : 0.32 }}>
              <ShowcaseImage image={active.image} className={`showcase-photo-${active.id}`} />
            </motion.div>
          </AnimatePresence>
          <div className="stage-shade" />
        </div>
        {isExpanded && (
          <div className="stage-details" id="showcase-details" aria-live="polite">
            <button className="stage-close" aria-label="Close story" onClick={() => {
              setExpanded(null)
              setHovered(null)
              document.getElementById(`showcase-trigger-${expanded}`)?.focus()
            }}><X aria-hidden="true" /></button>
            <h2>Our {active.title}</h2>
            <p>{active.description}</p>
            <a href={`#${active.id}`}>Read more <ArrowDown aria-hidden="true" /></a>
          </div>
        )}
      </div>
      <div aria-label="Explore EsArGee" className="showcase-columns" onMouseLeave={() => setHovered(null)}>
        {props.sections.map((section, index) => (
          <button
            key={section.id}
            id={`showcase-trigger-${index}`}
            className={cn('showcase-column', (isExpanded ? expanded : hovered ?? 0) === index && 'is-active')}
            aria-expanded={expanded === index}
            aria-controls={isExpanded ? 'showcase-details' : undefined}
            onMouseEnter={() => setHovered(index)}
            onFocus={() => setHovered(index)}
            onBlur={() => setHovered(null)}
            onClick={() => setExpanded(expanded === index ? null : index)}
          >
            <span>Our {section.title}</span>
            <ArrowUpRight aria-hidden="true" />
          </button>
        ))}
      </div>
    </div>
  )
}
