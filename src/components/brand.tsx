export function EsArGeeMark({ inverse = false }: { inverse?: boolean }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 44 44" className="brand-mark">
      <path d="M21 8H7L3 12v10l4 4h9v5H3v5h15l4-4V22l-4-4H9v-5h12Z" fill={inverse ? 'white' : 'var(--color-navy-700)'} />
      <path d="M41 8H28l-4 4v20l4 4h13V21H31v5h5v5h-7V13h12Z" fill={inverse ? 'white' : 'var(--color-crimson-600)'} />
    </svg>
  )
}

export function Wordmark({ inverse = false }: { inverse?: boolean }) {
  return <a className="wordmark" href="#top" aria-label="EsArGee home"><EsArGeeMark inverse={inverse} /><span>EsArGee</span></a>
}
