// Demo stock photos from Unsplash. To use your own, add the JPG to
// public/images/ and delete that photo's line below.
const demo = {
  'hero': '1414235077428-338989a2e8c0',
  'story': '1577219491135-ce391730fb2c',
  'feature-1': '1504674900247-0877df9cc836',
  'feature-2': '1517248135467-4c7edcad34c4',
  'service-1': '1511795409834-ef04bbd61622',
  'service-2': '1505373877841-8d25f7d46678',
  'service-3': '1551218808-94e220e084d2',
  'service-4': '1464366400600-7168b8af9bc3',
  'service-5': '1555244162-803834f70033',
  'service-6': '1547592180-85f173990554',
  'gallery-1': '1467003909585-2f8a72700288',
  'gallery-2': '1476224203421-9ac39bcb3327',
  'gallery-3': '1540189549336-e6e99c3679fe',
  'gallery-4': '1519167758481-83f550bb49b3',
  'gallery-5': '1530103862676-de8c9debad1d',
  'gallery-6': '1565299624946-b28f40a0ae38'
}

export default function Photo({ name, alt, className = '' }) {
  const src = demo[name]
    ? `https://images.unsplash.com/photo-${demo[name]}?auto=format&fit=crop&w=1400&q=75`
    : `/images/${name}.jpg`
  return <figure className={`photo ${className}`}><span aria-hidden="true">{alt}</span>
    <img src={src} alt={alt} loading={name === 'hero' ? 'eager' : 'lazy'}
      onError={e => e.currentTarget.remove()} /></figure>
}
