import { useRef } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import Statement from './components/Statement'
import ServiceIndex from './components/ServiceIndex'
import Day from './components/Day'
import Story from './components/Story'
import Compare from './components/Compare'
import Process from './components/Process'
import Faq from './components/Faq'
import Finale from './components/Finale'
import Loader from './components/Loader'
import Cursor from './components/Cursor'
import RevealVideo from './components/RevealVideo'
import { useMotion } from './hooks/useMotion'
import './App.css'

export default function App() {
  const page = useRef<HTMLDivElement>(null)
  useMotion(page)

  return (
    <div className="page" ref={page}>
      <Loader />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <Hero />
      <main id="main">
        <Statement />
        <RevealVideo />
        <ServiceIndex />
        <Day />
        <Story />
        <Compare />
        <Process />
        <Faq />
        <Finale />
      </main>
      <div className="grain" aria-hidden />
      <Cursor />
    </div>
  )
}
