import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Customnavbar from './components/Customnavbar'
import Customcorosel from './components/Customcarosel'
import Counter from './components/Counterapp'
import { Nav } from './components/Nav'
import Product from './components/Products'


function App() {
  return (
    <>
    <Customnavbar/>
    <Customcorosel/>
    <Nav/>
    <Product/>
    <Counter/>
    
    </>
  )
}

export default App
