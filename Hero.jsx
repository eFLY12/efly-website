import Image from 'next/image'

export default function Hero() {
  const clients = [
    'Festool', 'Dr. Beckmann', 'Fackelmann', 'Saint-Gobain Weber',
    'Liebscher & Bracht', 'Sleepling', 'Märklin', 'Develey',
    'Alphazoo', 'Edurino', 'Titan', 'Loewe', 'Ava & May', 'Palado',
  ]

  const logoUrls = [
    'https://cdn.prod.website-files.com/651e9b79d3f55464374d3c75/6718ca9e39ba19bfd2af57d8_1.png',
    'https://cdn.prod.website-files.com/651e9b79d3f55464374d3c75/6718ca9ebae3979d27245c6a_3c927be4d028c863362c5e8b42d88250_2.png',
    'https://cdn.prod.website-files.com/651e9b79d3f55464374d3c75/6718ca9e8397da8b3e62236e_3.png',
    'https://cdn.prod.website-files.com/651e9b79d3f55464374d3c75/6718ca9fc5bda19c8549af01_4.png',
    'https://cdn.prod.website-files.com/651e9b79d3f55464374d3c75/6718ca9e0de0526629ec0d73_5.png',
    'https://cdn.prod.website-files.com/651e9b79d3f55464374d3c75/6718ca9e0df47096e94f71cd_6.png',
    'https://cdn.prod.website-files.com/651e9b79d3f55464374d3c75/6718ca9e0de6bb20e45f3aa3_3f262efb7cff860669f972bf709cf796_7.png',
    'https://cdn.prod.website-files.com/651e9b79d3f55464374d3c75/6718ca9e73a7e06ce18e569c_63eb03f17c400f716d2082c8e52e755d_8.png',
    'https://cdn.prod.website-files.com/651e9b79d3f55464374d3c75/6718ca9e73e8b461606df05f_a32a8c5ccc82fc58c70fde750a84623d_11.png',
    'https://cdn.prod.website-files.com/651e9b79d3f55464374d3c75/6718ca9e12472cf8f113136e_12.png',
    'https://cdn.prod.website-files.com/651e9b79d3f55464374d3c75/6718ca9e07cf275f45896349_13.png',
    'https://cdn.prod.website-files.com/651e9b79d3f55464374d3c75/6718ca9e331bfcadfc375e97_8a49847f17bd7015a5320d5a60373b4c_14.png',
    'https://cdn.prod.website-files.com/651e9b79d3f55464374d3c75/6718ca9fbb70043f30e2e19c_15.png',
    'https://cdn.prod.website-files.com/651e9b79d3f55464374d3c75/6718ca9f4dba0d0d1d7b476f_2aea9b398d009fc1c83a19838d22db62_16.png',
  ]

  return (
    <>
      {/* Hero */}
      <section style={{
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '80px 40px 64px', gap: '40px', borderBottom: '1px solid #f0f0f0',
      }}>
        <div style={{ maxWidth: '560px' }}>
          <h1 style={{ fontSize: '44px', fontWeight: 700, lineHeight: 1.15, marginBottom: '20px' }}>
            Internationale Agentur für{' '}
            <span style={{ color: '#E8590A' }}>Amazon PPC</span>{' '}
            in EU, USA & AU
          </h1>
          <p style={{ fontSize: '16px', color: '#555', lineHeight: 1.7, marginBottom: '32px' }}>
            Wir realisieren für unsere Kunden mehr Umsatz, mehr Gewinn & bessere
            organische Rankings auf Amazon.
          </p>
          <div style={{ display: 'flex', gap: '12px' }}>
            <a href="#kontakt" style={{
              padding: '12px 28px', borderRadius: '8px', background: '#E8590A',
              color: '#fff', fontWeight: 600, fontSize: '15px',
            }}>Jetzt durchstarten</a>
            <a href="#leistungen" style={{
              padding: '12px 28px', borderRadius: '8px', border: '1.5px solid #ddd',
              color: '#333', fontWeight: 500, fontSize: '15px',
            }}>Leistungen ansehen</a>
          </div>
        </div>
        <div style={{ flexShrink: 0 }}>
          <Image
            src="https://cdn.prod.website-files.com/651e9b79d3f55464374d3c75/654f8555746087a0087115f7_hero-image2.svg"
            alt="Globus internationale Amazon Agentur"
            width={400} height={400}
            style={{ objectFit: 'contain' }}
          />
        </div>
      </section>

      {/* Client logo band */}
      <section style={{ padding: '28px 40px', borderBottom: '1px solid #f0f0f0', background: '#fafafa' }}>
        <p style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '16px' }}>
          Vertrauen von Branchenführern
        </p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '24px', alignItems: 'center' }}>
          {logoUrls.map((url, i) => (
            <Image
              key={i} src={url} alt={clients[i] || 'Kundenlogo'}
              width={90} height={36}
              style={{ objectFit: 'contain', filter: 'grayscale(100%)', opacity: 0.7 }}
              onMouseOver={e => { e.currentTarget.style.filter = 'none'; e.currentTarget.style.opacity = '1' }}
              onMouseOut={e => { e.currentTarget.style.filter = 'grayscale(100%)'; e.currentTarget.style.opacity = '0.7' }}
            />
          ))}
        </div>
      </section>
    </>
  )
}
