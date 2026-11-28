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
import Safe from './components/Safe'
import { useMotion } from './hooks/useMotion'
import './App.css'

export default function App() {
  const page = useRef<HTMLDivElement>(null)
  useMotion(page)

  return (
    <div className="page" ref={page}>
      <Safe name="Loader">
        <Loader />
      </Safe>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Safe name="Header">
        <Header />
      </Safe>
      <Safe name="Hero">
        <Hero />
      </Safe>
      <main id="main">
        <Safe name="Statement">
          <Statement />
        </Safe>
        <Safe name="RevealVideo">
          <RevealVideo />
        </Safe>
        <Safe name="ServiceIndex">
          <ServiceIndex />
        </Safe>
        <Safe name="Day">
          <Day />
        </Safe>
        <Safe name="Story">
          <Story />
        </Safe>
        <Safe name="Compare">
          <Compare />
        </Safe>
        <Safe name="Process">
          <Process />
        </Safe>
        <Safe name="Faq">
          <Faq />
        </Safe>
        <Safe name="Finale">
          <Finale />
        </Safe>
      </main>
      <div className="grain" aria-hidden />
      <Safe name="Cursor">
        <Cursor />
      </Safe>
    </div>
  )
}
