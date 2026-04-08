import { useState, useRef, useEffect } from 'react'

export default function KiChat() {
  const [messages, setMessages] = useState([
    {
      role: 'assistant',
      content: 'Hallo! Ich bin der Amazon-Experte von eFLY. Frag mich alles zu Amazon PPC, Listing-Optimierung, internationaler Expansion oder wie wir dir helfen können!',
    },
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const msgsEnd = useRef(null)

  useEffect(() => {
    msgsEnd.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  const quickQuestions = [
    'Was ist Amazon PPC?',
    'Wie verbessere ich mein Ranking?',
    'Lohnt sich eine USA-Expansion?',
    'Was kostet eine Zusammenarbeit?',
  ]

  const send = async (text) => {
    const msg = text || input.trim()
    if (!msg || loading) return
    setInput('')
    const newMessages = [...messages, { role: 'user', content: msg }]
    setMessages(newMessages)
    setLoading(true)
    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: newMessages }),
      })
      const data = await res.json()
      setMessages([...newMessages, { role: 'assistant', content: data.reply }])
    } catch {
      setMessages([...newMessages, { role: 'assistant', content: 'Entschuldigung, bitte versuch es nochmal.' }])
    }
    setLoading(false)
  }

  return (
    <section style={{ padding: '64px 40px', borderBottom: '1px solid #f0f0f0' }}>
      <div style={{ maxWidth: '700px', margin: '0 auto' }}>
        <p style={{ fontSize: '12px', color: '#999', textTransform: 'uppercase', letterSpacing: '.08em', marginBottom: '8px' }}>
          Neu — KI-Feature
        </p>
        <h2 style={{ fontSize: '32px', fontWeight: 700, marginBottom: '8px' }}>
          Frag den Amazon-KI-Assistenten
        </h2>
        <p style={{ fontSize: '15px', color: '#555', marginBottom: '24px' }}>
          Powered by Claude AI — 24/7 verfügbar, antwortet sofort auf deine Amazon-Fragen.
        </p>

        <div style={{ border: '1px solid #e8e8e8', borderRadius: '16px', overflow: 'hidden' }}>
          {/* Header */}
          <div style={{
            padding: '14px 20px', borderBottom: '1px solid #f0f0f0',
            background: '#fafafa', display: 'flex', alignItems: 'center', gap: '10px',
          }}>
            <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#E8590A' }} />
            <span style={{ fontSize: '14px', fontWeight: 600 }}>eFLY KI-Assistent</span>
            <span style={{
              marginLeft: 'auto', fontSize: '11px', padding: '3px 10px',
              background: '#FEF0E7', color: '#c94a08', borderRadius: '20px',
            }}>Claude AI</span>
          </div>

          {/* Messages */}
          <div style={{
            padding: '20px', minHeight: '260px', maxHeight: '320px',
            overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '14px',
            background: '#fff',
          }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                display: 'flex', gap: '10px',
                flexDirection: m.role === 'user' ? 'row-reverse' : 'row',
                alignItems: 'flex-start',
              }}>
                <div style={{
                  width: '30px', height: '30px', borderRadius: '50%',
                  background: m.role === 'user' ? '#EEEDFE' : '#FEF0E7',
                  color: m.role === 'user' ? '#3C3489' : '#c94a08',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '11px', fontWeight: 600, flexShrink: 0,
                }}>
                  {m.role === 'user' ? 'Du' : 'eF'}
                </div>
                <div style={{
                  fontSize: '14px', lineHeight: 1.6, padding: '10px 14px',
                  borderRadius: m.role === 'user' ? '12px 3px 12px 12px' : '3px 12px 12px 12px',
                  background: m.role === 'user' ? '#EEEDFE' : '#f5f5f5',
                  color: m.role === 'user' ? '#26215C' : '#1a1a1a',
                  maxWidth: '85%',
                }}>
                  {m.content}
                </div>
              </div>
            ))}
            {loading && (
              <div style={{ display: 'flex', gap: '10px', alignItems: 'flex-start' }}>
                <div style={{
                  width: '30px', height: '30px', borderRadius: '50%',
                  background: '#FEF0E7', color: '#c94a08',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: '11px', fontWeight: 600,
                }}>eF</div>
                <div style={{
                  padding: '12px 16px', background: '#f5f5f5', borderRadius: '3px 12px 12px 12px',
                  display: 'flex', gap: '4px', alignItems: 'center',
                }}>
                  {[0, 1, 2].map(i => (
                    <span key={i} style={{
                      width: '6px', height: '6px', borderRadius: '50%',
                      background: '#aaa', display: 'inline-block',
                      animation: `blink 1.2s infinite ${i * 0.2}s`,
                    }} />
                  ))}
                </div>
              </div>
            )}
            <div ref={msgsEnd} />
          </div>

          {/* Input */}
          <div style={{
            padding: '14px 16px', borderTop: '1px solid #f0f0f0',
            display: 'flex', gap: '10px', background: '#fff',
          }}>
            <input
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && send()}
              placeholder="Stell eine Amazon-Frage..."
              style={{
                flex: 1, padding: '10px 14px', fontSize: '14px',
                border: '1px solid #e8e8e8', borderRadius: '8px',
                background: '#fafafa', outline: 'none', fontFamily: 'inherit',
              }}
            />
            <button onClick={() => send()} disabled={loading} style={{
              padding: '10px 18px', borderRadius: '8px', border: 'none',
              background: '#E8590A', color: '#fff', fontSize: '14px',
              fontWeight: 600, cursor: loading ? 'not-allowed' : 'pointer',
              opacity: loading ? 0.7 : 1,
            }}>
              Senden
            </button>
          </div>
        </div>

        {/* Quick questions */}
        <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '16px' }}>
          {quickQuestions.map(q => (
            <button key={q} onClick={() => send(q)} style={{
              fontSize: '13px', padding: '7px 14px', borderRadius: '20px',
              border: '1px solid #e8e8e8', background: '#fafafa',
              color: '#555', cursor: 'pointer', transition: 'all .15s',
              fontFamily: 'inherit',
            }}
              onMouseOver={e => { e.target.style.borderColor = '#E8590A'; e.target.style.color = '#E8590A' }}
              onMouseOut={e => { e.target.style.borderColor = '#e8e8e8'; e.target.style.color = '#555' }}
            >{q}</button>
          ))}
        </div>
      </div>

      <style>{`
        @keyframes blink {
          0%, 100% { opacity: 0.25; }
          50% { opacity: 1; }
        }
      `}</style>
    </section>
  )
}
