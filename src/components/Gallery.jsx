import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { gallery } from '../data'
import Photo from './Photo'
export default function Gallery() {
  const ref = useRef(), [i, setI] = useState(0)
  const move = d => setI((i + d + gallery.length) % gallery.length)
  return <section id="gallery"><h2>From the table</h2>
    <div className="masonry">{gallery.map((alt, n) =>
      <button key={alt} aria-label={`Enlarge: ${alt}`} onClick={() => { setI(n); ref.current.showModal() }}>
        <Photo name={`gallery-${n + 1}`} alt={alt}/></button>)}</div>
    <dialog ref={ref} onKeyDown={e => { if (e.key === 'ArrowLeft') move(-1); if (e.key === 'ArrowRight') move(1) }}>
      <Photo key={i} name={`gallery-${i + 1}`} alt={gallery[i]}/>
      <div><button aria-label="Previous" onClick={() => move(-1)}><ChevronLeft/></button>
        <button aria-label="Close" onClick={() => ref.current.close()}><X/></button>
        <button aria-label="Next" onClick={() => move(1)}><ChevronRight/></button></div>
    </dialog></section>
}
