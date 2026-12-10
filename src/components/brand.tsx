import { imagePath } from '@/content'

export function EsArGeeMark() {
  return <img src={imagePath('esargee-logo.jpg')} alt="" width={200} height={300} className="brand-mark" />
}

export function Wordmark() {
  return <a className="wordmark" href="#top" aria-label="EsArGee home"><EsArGeeMark /><span>EsArGee</span></a>
}
