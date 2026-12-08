import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Component/Navbar'
import Home from './Pages/Home'
import Footer from './Component/Footer'

function App() {
  return (
   <>
   <BrowserRouter>
   <Navbar/>
   <Routes>
    <Route path="" element={<Home/>} />
    <Route path="/faq" element={<FaqPage/>} />
    <Route path="/feature" element={<FeaturePage/>} />
    <Route path="/contact" element={<ContactPage/>} />
    <Route path="/about" element={<AboutPage/>} />
   </Routes>
   <Footer/>
   </BrowserRouter>
   </>
  )
}

export default App