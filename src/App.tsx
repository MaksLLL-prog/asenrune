import { useEffect, useState } from 'react'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Story from './components/Story'
import Features from './components/Features'
import Characters from './components/Characters'
import Battle from './components/Battle'
import Gallery from './components/Gallery'
import Finale from './components/Finale'
import Join from './components/Join'
import Footer from './components/Footer'

export default function App() {
  const [rewritten, setRewritten] = useState(false)

  useEffect(() => {
    document.documentElement.classList.toggle('rewritten', rewritten)
  }, [rewritten])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Story />
        <Features />
        <Characters />
        <Battle />
        <Gallery />
        <Finale rewritten={rewritten} onChoose={setRewritten} />
        <Join rewritten={rewritten} />
      </main>
      <Footer />
    </>
  )
}
