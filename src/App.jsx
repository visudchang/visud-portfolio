import { BrowserRouter as Router, Routes, Route, Link, NavLink, useLocation } from 'react-router-dom'
import { useLayoutEffect } from 'react'
import About from './sections/About'
import Projects from './sections/Projects'
import Resume from './sections/Resume'
import Contact from './sections/Contact'
import MissionSimulator from './projects/mission-sim'
import RocketEngine from './projects/rocket-engine'
import MAESTRO from './projects/MAESTRO'
import JupiterVelocityFields from './projects/jupiter-velocity-fields'

function Navbar() {
  const { pathname } = useLocation()
  useLayoutEffect(() => { window.scrollTo(0, 0) }, [pathname])

  return (
    <nav aria-label="Main">
      <Link className="brand" to="/">
        <img src="/me.jpg" alt="" />
        Visud Chang
      </Link>
      <div>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <NavLink to="/resume">Resume</NavLink>
        <NavLink to="/contact">Contact</NavLink>
      </div>
    </nav>
  )
}

function Home() {
  return (
    <>
      <header className="hero">
        <h1>Hi, I'm <br />Visud.</h1>
        <p>
          I’m a student at <span className="font-semibold">UC Berkeley</span> majoring in Aerospace Engineering, with a minor in Electrical Engineering and Computer Science.
          I’m from <span className="font-semibold">Long Beach, California</span>, and I’m passionate about mission control, operations, and the systems that make spaceflight possible.
        </p>
        <a href="#projects">Projects <span aria-hidden="true">↓</span></a>
      </header>
      <Projects embedded />
    </>
  )
}

export default function App() {
  return (
    <Router>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/resume" element={<Resume />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/projects/mission-sim" element={<MissionSimulator />} />
          <Route path="/projects/rocket-engine" element={<RocketEngine />} />
          <Route path="/projects/MAESTRO" element={<MAESTRO />} />
          <Route path="/projects/jupiter-velocity-fields" element={<JupiterVelocityFields />} />
        </Routes>
      </main>
    </Router>
  )
}