import './Heading.css'

/**
 * Heading (atom)
 *
 * Usage: every titled moment in the page — hero title, section titles,
 * card titles. `level` controls the semantic tag (h1–h4) so document
 * structure stays correct for screen readers; `look` controls the visual
 * size independently, so a card can use an <h3> that is styled small
 * without skipping heading levels for sighted users either.
 */
export default function Heading({
  children,
  level = 2,
  look,
  italic = false,
  as,
  className = '',
}) {
  const Tag = as || `h${level}`
  const visualLook = look || `h${level}`

  const classes = ['heading', `heading--${visualLook}`, italic && 'heading--italic', className]
    .filter(Boolean)
    .join(' ')

  return <Tag className={classes}>{children}</Tag>
}
