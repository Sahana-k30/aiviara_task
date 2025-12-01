import { useState } from 'react'
import './App.css'
import Hero from './components/Hero'
import Explore from './components/Explore'
import Images from './components/Images'
import Newfeed from './components/Newfeed'
import Footer from './components/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
        <Hero/>
        <Explore/>
        <Images/>
        <Newfeed/>
        <Footer/>
    </>
  )
}

export default App
