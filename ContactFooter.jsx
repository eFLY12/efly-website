import { useState } from 'react'

export function Testimonials() {
  const reviews = [
    {
      name: 'Andreas Peerenboom', role: 'Geschäftsführer',
      text: 'Nach eineinhalb Jahren Zusammenarbeit mit der eFLY können wir eine sehr positive Bilanz ziehen. Es ist uns gelungen, die Werbeumsätze bei besserer Kosteneffizienz auszubauen.',
      stars: 4,
    },
    {
      name: 'Nicolas Buske', role: 'eCommerce Manager',
      text: 'eFLY hat unsere Content-Marketing-Erwartungen übertroffen. Ihr Team liefert hochwertigen Content, der unsere Zielgruppe anspricht und unsere Marketingziele erfüllt.',
      stars: 4,
    },
    {
      name: 'Fabian Ertinger', role: 'Head of Marketing Communication',
      text: 'Mit eFLY bringt unser Unternehmen seine Amazon-Aktivitäten auf ein neues Level. Die Expertise des eFLY Teams hat uns geholfen, unseren Produktcontent in kürzester Zeit zu optimieren.',
      stars: 5,
    },
    {
      name: 'Stefan Baumgarten', role: 'Head of eCommerce',
      text: 'Wir arbeiten schon eine ganze Weile mit eFLY zusammen und sind immer wieder begeistert. Professionell, auf Augenhöhe und voll kreativer Ideen.',
      stars: 5,
    },
  ]

  return (
    <section style={{ padding: '64px 40px', borderBottom: '1px solid #f0f0f0', background: '#fafafa' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <p style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '8px' }}>
          Kundenstimmen
        </p>
        <h2 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '48px' }}>
          Das sagen unsere Kunden
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {reviews.map(r => (
            <div key={r.name} style={{
              padding: '28px', background: '#fff', borderRadius: '12px',
              border: '1px solid #f0f0f0',
            }}>
              <div style={{ display: 'flex', gap: '4px', marginBottom: '16px' }}>
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} style={{ color: i < r.stars ? '#E8590A' : '#ddd', fontSize: '16px' }}>★</span>
                ))}
              </div>
              <p style={{ fontSize: '14px', color: '#444', lineHeight: 1.7, marginBottom: '20px', fontStyle: 'italic' }}>
                "{r.text}"
              </p>
              <div>
                <div style={{ fontSize: '14px', fontWeight: 600 }}>{r.name}</div>
                <div style={{ fontSize: '13px', color: '#888' }}>{r.role}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Contact() {
  const [sent, setSent] = useState(false)
  const [form, setForm] = useState({ company: '', name: '', email: '', message: '' })

  const handleSubmit = async (e) => {
    e.preventDefault()
    // Hier kannst du später eine E-Mail API (z.B. Resend.com) einbinden
    await new Promise(r => setTimeout(r, 800))
    setSent(true)
  }

  return (
    <section id="kontakt" style={{ padding: '64px 40px', borderBottom: '1px solid #f0f0f0' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'start' }}>
        <div>
          <p style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '8px' }}>
            Kontakt
          </p>
          <h2 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '16px' }}>
            Mit eFLY neue Flughöhen erreichen.
          </h2>
          <p style={{ fontSize: '15px', color: '#555', lineHeight: 1.7, marginBottom: '32px' }}>
            Du hast Fragen zu Amazon-Optimierungen oder möchtest mehr über unsere Dienstleistungen erfahren?
            Meld dich — wir melden uns innerhalb von 24 Stunden.
          </p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {[
              { label: 'E-Mail', value: 'kontakt@efly-amz.com' },
              { label: 'Telefon', value: '+49 (0)711 27305692' },
              { label: 'Adresse', value: 'Neckarstraße 189–191, 70190 Stuttgart' },
            ].map(item => (
              <div key={item.label}>
                <div style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase', letterSpacing: '.06em', marginBottom: '2px' }}>{item.label}</div>
                <div style={{ fontSize: '14px', color: '#333' }}>{item.value}</div>
              </div>
            ))}
          </div>
        </div>

        <div>
          {sent ? (
            <div style={{
              padding: '40px', background: '#f0faf5', borderRadius: '12px',
              border: '1px solid #c0e8d0', textAlign: 'center',
            }}>
              <div style={{ fontSize: '32px', marginBottom: '12px' }}>✓</div>
              <h3 style={{ fontSize: '18px', fontWeight: 600, marginBottom: '8px', color: '#1a7a40' }}>Vielen Dank!</h3>
              <p style={{ fontSize: '14px', color: '#555' }}>Wir melden uns innerhalb von 24 Stunden bei dir.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              {[
                { key: 'company', placeholder: 'Unternehmen *', required: true },
                { key: 'name', placeholder: 'Vor- und Nachname *', required: true },
                { key: 'email', placeholder: 'E-Mail *', type: 'email', required: true },
              ].map(f => (
                <input key={f.key} type={f.type || 'text'} placeholder={f.placeholder} required={f.required}
                  value={form[f.key]} onChange={e => setForm({ ...form, [f.key]: e.target.value })}
                  style={{
                    padding: '12px 16px', fontSize: '14px', borderRadius: '8px',
                    border: '1px solid #e8e8e8', background: '#fafafa',
                    fontFamily: 'inherit', outline: 'none',
                  }}
                />
              ))}
              <textarea placeholder="Nachricht *" required rows={4}
                value={form.message} onChange={e => setForm({ ...form, message: e.target.value })}
                style={{
                  padding: '12px 16px', fontSize: '14px', borderRadius: '8px',
                  border: '1px solid #e8e8e8', background: '#fafafa',
                  fontFamily: 'inherit', resize: 'vertical', outline: 'none',
                }}
              />
              <button type="submit" style={{
                padding: '14px', borderRadius: '8px', border: 'none',
                background: '#E8590A', color: '#fff', fontSize: '15px',
                fontWeight: 600, cursor: 'pointer', fontFamily: 'inherit',
              }}>
                Nachricht senden
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}

export function Footer() {
  return (
    <footer style={{ padding: '32px 40px', background: '#1a1a1a', color: '#aaa' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <div>
          <div style={{ fontSize: '18px', fontWeight: 700, color: '#fff', marginBottom: '4px' }}>
            e<span style={{ color: '#E8590A' }}>FLY</span>
          </div>
          <div style={{ fontSize: '13px' }}>Where Brands take off</div>
        </div>
        <div style={{ fontSize: '13px', textAlign: 'right' }}>
          <div>eFLY Marketplace Services GmbH</div>
          <div>Neckarstraße 189–191 · 70190 Stuttgart</div>
          <div style={{ marginTop: '8px', display: 'flex', gap: '16px', justifyContent: 'flex-end' }}>
            <a href="#" style={{ color: '#aaa' }}>Impressum</a>
            <a href="#" style={{ color: '#aaa' }}>Datenschutz</a>
            <a href="#" style={{ color: '#aaa' }}>AGB</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
