import Image from 'next/image'

export function Stats() {
  return (
    <section style={{ padding: '64px 40px', borderBottom: '1px solid #f0f0f0' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <p style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '8px' }}>
          Warum Branchenführer mit eFLY arbeiten
        </p>
        <h2 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '16px' }}>
          Die eFLY Agentur in Zahlen
        </h2>
        <p style={{ fontSize: '15px', color: '#555', maxWidth: '640px', marginBottom: '48px', lineHeight: 1.7 }}>
          In unserem achtjährigen Bestehen sind wir mit unseren Kunden zu einer führenden Agentur
          für Amazon PPC im deutschsprachigen Raum gewachsen.
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '24px', marginBottom: '64px' }}>
          {[
            { n: '+8', label: 'Jahre Amazon Erfahrung' },
            { n: '+60', label: 'Festangestellte Experten' },
            { n: '+40 Mio.', label: 'Ad Spend pro Jahr' },
          ].map(s => (
            <div key={s.n} style={{
              padding: '32px', background: '#fafafa', borderRadius: '12px',
              border: '1px solid #f0f0f0', textAlign: 'center',
            }}>
              <div style={{ fontSize: '40px', fontWeight: 700, color: '#E8590A', marginBottom: '8px' }}>{s.n}</div>
              <div style={{ fontSize: '14px', color: '#666' }}>{s.label}</div>
            </div>
          ))}
        </div>

        {/* Team photo */}
        <div style={{ borderRadius: '16px', overflow: 'hidden' }}>
          <Image
            src="https://cdn.prod.website-files.com/651e9b79d3f55464374d3c75/68778d3c3cb260dec6bc5bf9_Luca%2BLara_klein.jpg"
            alt="eFLY Team"
            width={900} height={400}
            style={{ objectFit: 'cover', width: '100%', height: '360px' }}
          />
        </div>
      </div>
    </section>
  )
}

export function Services() {
  const services = [
    { n: '01', title: 'Strategie', desc: 'Maßgeschneiderte PPC-Strategie basierend auf deinem Markt und Zielen.' },
    { n: '02', title: 'Advertising', desc: 'Sponsored Products, Brands und DSP — täglich von Experten optimiert.' },
    { n: '03', title: 'Content Marketing', desc: 'A+ Content, Brand Stories und Listing-Optimierung für höhere Conversion.' },
    { n: '04', title: 'Amazon SEO', desc: 'Keyword-Recherche und Listing-Optimierung für bessere organische Rankings.' },
    { n: '05', title: 'Troubleshooting', desc: 'Schnelle Hilfe bei Account-Problemen, Sperrungen und Listing-Issues.' },
    { n: '06', title: 'Full Service', desc: 'Komplette Betreuung deines Amazon-Accounts — von A bis Z.' },
    { n: '07', title: 'Schulungen', desc: 'Amazon PPC Schulungen und Workshops für dein internes Team.' },
    { n: '08', title: 'Internationalisierung', desc: 'Expansion in EU, USA und Australien mit lokalem Know-how.' },
    { n: '09', title: 'Weitere Marktplätze', desc: 'Zalando, Otto, MediaMarkt und weitere Plattformen.' },
  ]

  return (
    <section id="leistungen" style={{ padding: '64px 40px', borderBottom: '1px solid #f0f0f0' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <p style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '8px' }}>
          Leistungen
        </p>
        <h2 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '48px' }}>
          Alles aus einer Hand
        </h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '1px', background: '#f0f0f0', borderRadius: '12px', overflow: 'hidden' }}>
          {services.map(s => (
            <div key={s.n} style={{
              padding: '28px', background: '#fff', cursor: 'pointer', transition: 'background .15s',
            }}
              onMouseOver={e => e.currentTarget.style.background = '#fafafa'}
              onMouseOut={e => e.currentTarget.style.background = '#fff'}
            >
              <div style={{ fontSize: '12px', color: '#E8590A', fontWeight: 600, marginBottom: '8px' }}>{s.n}</div>
              <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>{s.title}</h3>
              <p style={{ fontSize: '13px', color: '#666', lineHeight: 1.6 }}>{s.desc}</p>
              <div style={{ marginTop: '12px', color: '#E8590A', fontSize: '18px' }}>→</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function WhyEfly() {
  const reasons = [
    {
      title: 'Eigene Eigenmarken als Testfeld',
      desc: 'Bevor Strategien bei Kunden eingesetzt werden, erproben wir sie an unseren eigenen Amazon-Produkten — du wirst nie zum Versuchskaninchen.',
    },
    {
      title: '24/7 persönlicher Ansprechpartner',
      desc: 'Du bekommst einen festen Berater — kein Ticket-System, kein Callcenter. Echte Partnerschaft auf Augenhöhe, jederzeit erreichbar.',
    },
    {
      title: 'Vollständige Transparenz',
      desc: 'Regelmäßige Reportings mit klaren KPIs — du siehst immer genau, was wir tun und was es bringt. Keine Black-Box.',
    },
    {
      title: 'International seit 2019',
      desc: 'EU, USA und Australien — wir kennen die Besonderheiten jedes Marktplatzes aus eigener Erfahrung seit Jahren.',
    },
  ]

  return (
    <section style={{ padding: '64px 40px', borderBottom: '1px solid #f0f0f0', background: '#fafafa' }}>
      <div style={{ maxWidth: '900px', margin: '0 auto' }}>
        <p style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '8px' }}>
          Warum eFLY
        </p>
        <h2 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '12px' }}>
          Nicht nur eine Agentur
        </h2>
        <p style={{ fontSize: '15px', color: '#555', marginBottom: '48px', lineHeight: 1.7 }}>
          Verfünffachung des Umsatzes bei gleichbleibender Profitabilität ist keine Seltenheit —
          dank perfektionierter, in der Praxis erprobter Amazon PPC Strategien.
        </p>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
          {reasons.map(r => (
            <div key={r.title} style={{
              padding: '28px', background: '#fff', borderRadius: '12px',
              border: '1px solid #f0f0f0',
            }}>
              <div style={{
                width: '36px', height: '36px', borderRadius: '8px',
                background: '#FEF0E7', display: 'flex', alignItems: 'center',
                justifyContent: 'center', marginBottom: '16px',
              }}>
                <span style={{ color: '#E8590A', fontSize: '16px', fontWeight: 700 }}>✦</span>
              </div>
              <h3 style={{ fontSize: '16px', fontWeight: 600, marginBottom: '8px' }}>{r.title}</h3>
              <p style={{ fontSize: '13px', color: '#666', lineHeight: 1.65 }}>{r.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
