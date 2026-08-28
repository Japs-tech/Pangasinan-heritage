import './Button.css'

/**
 * Button (atom)
 *
 * Usage: any single user action — navigating to a section, submitting the
 * search bar, or the primary call-to-action. Renders as a real <button> for
 * in-page actions, or as an <a> when `href` is provided, so link semantics
 * and keyboard behaviour stay correct for assistive technology.
 *
 * Variants: "primary" (solid gold, for the one main action per view),
 * "secondary" (outlined, for a supporting action), "ghost" (text-only,
 * for low-emphasis actions like "View all").
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  onClick,
  type = 'button',
  disabled = false,
  icon = null,
  className = '',
}) {
  const classes = ['btn', `btn--${variant}`, `btn--${size}`, className]
    .filter(Boolean)
    .join(' ')

  if (href) {
    return (
      <a className={classes} href={href} onClick={onClick}>
        <span>{children}</span>
        {icon}
      </a>
    )
  }

  return (
    <button className={classes} type={type} onClick={onClick} disabled={disabled}>
      <span>{children}</span>
      {icon}
    </button>
  )
}
