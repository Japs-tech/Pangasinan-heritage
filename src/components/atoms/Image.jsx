import './Image.css'

/**
 * Image (atom)
 *
 * Usage: any photograph in the site (heritage sites, hero backgrounds).
 * Wraps a plain <img> so every image in the project gets the same
 * performance and accessibility defaults for free: native lazy-loading,
 * async decoding, a fixed aspect-ratio box (so the layout doesn't jump
 * while a photo loads on a slow connection), and a required `alt`.
 *
 * `priority` should be true only for the single image that appears
 * above the fold (the hero photo) so it loads eagerly instead of lazily.
 */
export default function Image({
  src,
  alt,
  ratio = '4 / 3',
  priority = false,
  className = '',
  objectPosition = 'center',
}) {
  return (
    <span
      className={`img-frame ${className}`.trim()}
      style={{ aspectRatio: ratio }}
    >
      <img
        src={src}
        alt={alt}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        style={{ objectPosition }}
      />
    </span>
  )
}
