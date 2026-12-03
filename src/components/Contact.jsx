import { useState } from 'react'
import emailjs from '@emailjs/browser'

const vide = { nom: '', email: '', message: '' }

export default function Contact() {
  const [form, setForm] = useState(vide)
  const [status, setStatus] = useState('idle') // idle | sending | success | error

  const onChange = e => setForm({ ...form, [e.target.name]: e.target.value })

  const onSubmit = async e => {
    e.preventDefault()
    setStatus('sending')
    try {
      await emailjs.send(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        {
          // Plusieurs noms pour chaque champ, pour coller à n'importe quel modèle EmailJS
          nom: form.nom, name: form.nom, from_name: form.nom, user_name: form.nom,
          email: form.email, user_email: form.email, from_email: form.email, reply_to: form.email,
          message: form.message,
          title: `Message de ${form.nom}`, subject: `Message de ${form.nom}`,
          time: new Date().toLocaleString('fr-FR'),
        },
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY,
      )
      setStatus('success')
      setForm(vide)
    } catch (err) {
      console.error(err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className="section contact">
      <div className="section__head">
        <p className="eyebrow">Contact</p>
        <h2>Un mot sur une œuvre ?</h2>
        <p className="section__sub">Une question, un message : je vous réponds sous 48 h.</p>
      </div>

      <form className="form" onSubmit={onSubmit}>
        <div className="form__row">
          <label>
            <span>Nom</span>
            <input name="nom" value={form.nom} onChange={onChange} required autoComplete="name" />
          </label>
          <label>
            <span>Email</span>
            <input type="email" name="email" value={form.email} onChange={onChange} required autoComplete="email" />
          </label>
        </div>
        <label>
          <span>Message</span>
          <textarea name="message" rows={5} value={form.message} onChange={onChange} required />
        </label>

        <button type="submit" className="btn btn--dark" disabled={status === 'sending'}>
          {status === 'sending' ? 'Envoi…' : 'Envoyer'}
        </button>

        {status === 'success' && <p className="form__ok">Merci, votre message est bien parti.</p>}
        {status === 'error' && <p className="form__err">L’envoi a échoué. Réessayez ou écrivez-moi sur Instagram.</p>}
      </form>
    </section>
  )
}
