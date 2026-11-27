import { useRef } from 'react'

import Navbar from '../components/Navbar.jsx'
import Footer from '../components/Footer.jsx'
import MobileBottomNav from '../components/MobileBottomNav.jsx'

import Hero from '../components/home/Hero.jsx'
import Proof from '../components/home/Proof.jsx'
import HomeServices from '../components/home/Services.jsx'
import HomePackages from '../components/home/Packages.jsx'
import Why from '../components/home/Why.jsx'
import Projects from '../components/home/Projects.jsx'
import Areas from '../components/home/Areas.jsx'
import About from '../components/home/About.jsx'
import Vision from '../components/home/Vision.jsx'
import Faq from '../components/home/Faq.jsx'
import Quote from '../components/home/Quote.jsx'
import useRevealOnScroll from '../components/home/useRevealOnScroll.js'
import '../components/home/home.css'

export default function HomePage() {
  const mainRef = useRef(null)
  useRevealOnScroll(mainRef)

  return (
    <>
      <Navbar />
      <main className="vr-home" ref={mainRef}>
        <Hero />
        <Proof />
        <HomeServices />
        <HomePackages />
        <Why />
        <Projects />
        <Areas />
        <About />
        <Vision />
        <Faq />
        <Quote />
      </main>
      <Footer />
      <MobileBottomNav />
    </>
  )
}
