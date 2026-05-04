import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Topbar from './component/Topbar'
import Footer from './component/Footer'
import Home from './component/Home'
import View from './component/View'
import { Route, Routes } from 'react-router-dom'
// import Topbar from './Topbar'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Topbar/>
    <Routes><Route path='/'element={<Home/>}/>
    <Route path='/view/:id' element={<View/>}/>
    </Routes>
    <Footer/>
    
    


    </>
  )
}

export default App
