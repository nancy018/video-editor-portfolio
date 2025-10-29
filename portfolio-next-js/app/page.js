import Hero from '../components/Hero'
import About from '../components/About'
import WorkGrid from '../components/WorkGrid'
import Contact from '../components/Contact'
import Footer from '../components/Footer'

export default function Page() {
  return (
    <main className="min-h-screen">
      <Hero />
      <section id="about"><About /></section>
      <section id="work" className="py-24"><WorkGrid /></section>
      <section id="contact"><Contact /></section>
      <Footer />
    </main>
  )
}
