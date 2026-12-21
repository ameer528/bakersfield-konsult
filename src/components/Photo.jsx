export default function Photo({ name, alt, className = '' }) {
  return <figure className={`photo ${className}`}><span aria-hidden="true">{alt}</span>
    <img src={`/images/${name}.jpg`} alt={alt} loading={name === 'hero' ? 'eager' : 'lazy'}
      onError={e => e.currentTarget.remove()} /></figure>
}
