export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).end()

  const { messages } = req.body

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 500,
        system: `Du bist der freundliche KI-Assistent von eFLY, einer führenden internationalen Amazon PPC und Marketing Agentur aus Stuttgart mit über 8 Jahren Erfahrung.

eFLY betreut namhafte Kunden wie Festool, Märklin, Dr. Beckmann, Liebscher & Bracht, Loewe, Ava & May und viele mehr.

Leistungen: Amazon PPC Advertising, Content Marketing, SEO, Internationalisierung (EU/USA/AU), Full Service, Schulungen & Workshops, Troubleshooting.

Zahlen: 60+ Festangestellte Experten, 40+ Mio. Ad Spend pro Jahr, 4 eigene Eigenmarken als Testfeld.

Kontakt: kontakt@efly-amz.com | +49 (0)711 27305692

Antworte auf Deutsch, kurz und kompetent (3-5 Sätze). Wenn jemand konkretes Interesse an einer Zusammenarbeit signalisiert, empfiehl das kostenlose Erstgespräch und gib die Kontaktdaten an.`,
        messages: messages.map(m => ({ role: m.role, content: m.content })),
      }),
    })

    const data = await response.json()
    const reply = data.content?.[0]?.text || 'Entschuldigung, bitte versuch es nochmal.'
    res.status(200).json({ reply })
  } catch (error) {
    console.error('Claude API error:', error)
    res.status(500).json({ reply: 'Ein Fehler ist aufgetreten. Bitte versuch es später nochmal.' })
  }
}
