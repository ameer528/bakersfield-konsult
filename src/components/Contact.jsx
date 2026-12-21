import { MessageCircle, Phone } from 'lucide-react'
import { address, phones, services, wa } from '../data'
const fields = [['name','Full name','text'],['phone','Phone number','tel'],['email','Email address (optional)','email'],
  ['date','Event date','date'],['guests','Number of guests','number'],['location','Event location','text']]
export default function Contact() {
  const send = e => {
    e.preventDefault()
    const d = new FormData(e.target)
    const lines = [...d].filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)
    window.open(wa(['New catering enquiry', ...lines].join('\n')), '_blank', 'noopener')
  }
  return <section id="contact" className="contact">
    <div><h2>Visit us</h2><p>{address}</p><h3>Call us</h3>
      {phones.map(([l, n]) => <a className="line" key={n} href={`tel:${n}`}><Phone size={18}/>{l}</a>)}
      <a className="btn" href={wa()} target="_blank" rel="noreferrer"><MessageCircle size={18}/>WhatsApp us</a></div>
    <form id="enquire" onSubmit={send}>
      {fields.map(([k, l, t]) => <label key={k}>{l}<input name={k} type={t} min={t === 'number' ? 1 : undefined} required={k !== 'email'}/></label>)}
      <label className="wide">Service required<select name="service" required defaultValue="">
        <option value="" disabled>Choose a service</option>{services.map(([s]) => <option key={s}>{s}</option>)}</select></label>
      <label className="wide">Additional information<textarea name="details" rows="4"/></label>
      <button className="btn wide">Continue on WhatsApp</button>
      <small className="wide">This opens WhatsApp with your details filled in. Press send there to deliver your enquiry.</small>
    </form></section>
}
