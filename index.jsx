import Head from 'next/head'
import Nav from '../components/Nav'
import Hero from '../components/Hero'
import { Stats, Services, WhyEfly } from '../components/Sections'
import KiChat from '../components/KiChat'
import { Testimonials, Contact, Footer } from '../components/ContactFooter'

export default function Home() {
  return (
    <>
      <Head>
        <title>eFLY – Marketing Agentur für Amazon & weitere Marktplätze</title>
        <meta name="description" content="Internationale Amazon PPC Agentur in EU, USA & AU. Mehr Umsatz, mehr Gewinn & bessere organische Rankings auf Amazon. 60+ Experten, 8+ Jahre Erfahrung." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
      </Head>
      <Nav />
      <main>
        <Hero />
        <Stats />
        <Services />
        <WhyEfly />
        <KiChat />
        <Testimonials />
        <Contact />
      </main>
      <Footer />
    </>
  )
}
