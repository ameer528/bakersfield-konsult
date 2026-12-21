import Nav from './components/Nav'
import Photo from './components/Photo'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import { address, nav, phones, services, wa } from './data'
const values = ['Thoughtful preparation','Attention to presentation','Professional service','Flexible catering enquiries','Commitment to quality']
const steps = [['Share your requirements','Tell us the date, place, guest number and occasion.'],
  ['Discuss your catering needs','Talk through food, service and arrangements with us directly.'],
  ['Confirm your enquiry','Agree the details with the business before your event.']]
export default function App() {
  return <><Nav/><main>
    <section id="home" className="hero"><Photo name="hero" alt="Plated cuisine"/>
      <div><h1>The Art of Exceptional Catering.</h1>
        <p>Thoughtfully prepared food. Impeccable presentation. Experiences worth remembering.</p>
        <a className="btn" href="#services">Explore Our Services</a><a className="btn ghost" href="#enquire">Make an Enquiry</a></div></section>
    <section id="story" className="split"><div><h2>Where Culinary Craft Meets Exceptional Hospitality.</h2>
      <p>At Bakersfield Konsult, a good meal begins well before it is served. It begins with listening, then careful preparation, considered presentation and attentive service.</p>
      <p>Our aim is simple: a dining experience your guests are glad to remember.</p></div><Photo name="story" alt="Chef finishing a dish" className="arch"/></section>
    <section id="services"><h2>Catering for your occasion</h2><p>Every event differs. Contact us to discuss your specific requirements.</p>
      <div className="services">{services.map(([t, d], i) => <article key={t}><Photo name={`service-${i + 1}`} alt={t}/>
        <h3>{t}</h3><p>{d}</p><a href={wa(`Hello, I would like to enquire about ${t}.`)} target="_blank" rel="noreferrer">Enquire about this</a></article>)}</div></section>
    <section id="food" className="food"><h2>Good Food Is Only the Beginning.</h2>
      <Photo name="feature-1" alt="Contemporary African cuisine" className="big"/>
      <p>Every detail matters, from the first presentation to the final experience.</p>
      <Photo name="feature-2" alt="Elegant table setting"/></section>
    <section className="values"><h2>Why Bakersfield</h2><ul>{values.map(v => <li key={v}>{v}</li>)}</ul></section>
    <Gallery/>
    <section><h2>How to enquire</h2><ol>{steps.map(([t, d]) => <li key={t}><h3>{t}</h3><p>{d}</p></li>)}</ol></section>
    <Contact/>
  </main>
  <footer><div><a className="mark" href="#home">Bakersfield Konsult</a><p>Catering and hospitality in Ikoyi, Lagos.</p></div>
    <div>{nav.map(([l, id]) => <a key={id} href={`#${id}`}>{l}</a>)}</div>
    <div>{services.map(([s]) => <a key={s} href="#services">{s}</a>)}</div>
    <div><p>{address}</p>{phones.map(([l, n]) => <a key={n} href={`tel:${n}`}>{l}</a>)}<a href={wa()} target="_blank" rel="noreferrer">WhatsApp</a></div>
    <small>© {new Date().getFullYear()} Bakersfield Konsult Incorporation</small></footer></>
}
