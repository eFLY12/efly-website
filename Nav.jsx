import Image from 'next/image'
import { useState } from 'react'

export default function Nav() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <nav style={{
      display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      padding: '16px 40px', borderBottom: '1px solid #f0f0f0',
      background: '#fff', position: 'sticky', top: 0, zIndex: 100,
    }}>
      <a href="/">
        <Image
          src="https://cdn.prod.website-files.com/651e9b79d3f55464374d3c75/6534fa896047abfdf86b1f22_header-logo.png"
          alt="eFLY Logo" width={100} height={36} style={{ objectFit: 'contain' }}
        />
      </a>

      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
        {['Amazon Leistungen', 'Referenzen', 'Über uns', 'Karriere'].map(link => (
          <a key={link} href="#" style={{
            fontSize: '14px', color: '#444', padding: '8px 14px',
            borderRadius: '8px', transition: 'background .15s',
          }}
            onMouseOver={e => e.target.style.background = '#f5f5f5'}
            onMouseOut={e => e.target.style.background = 'transparent'}
          >{link}</a>
        ))}
        <a href="#kontakt" style={{
          fontSize: '14px', fontWeight: 600, padding: '9px 20px',
          borderRadius: '8px', background: '#E8590A', color: '#fff',
          transition: 'background .15s',
        }}
          onMouseOver={e => e.target.style.background = '#c94a08'}
          onMouseOut={e => e.target.style.background = '#E8590A'}
        >Let's Talk</a>
      </div>
    </nav>
  )
}
