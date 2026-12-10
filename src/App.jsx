import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Navbar from './Component/Navbar'
import Home from './Pages/Home'
import Footer from './Component/Footer'
import AboutPage from './Pages/AboutPage'
import ShopPage from './Pages/ShopPage'
import FeaturePage from './Pages/FeaturePage'
import FaqPage from './Pages/FaqPage'
import ContactUs from './Pages/ContactUs'
import ErrorPage from './Pages/ErrorPage'
import PrivacyPolicyPage from './Pages/PrivacyPolicyPage'
 
function App() {
  return (
   <>  
   <BrowserRouter>
   <Navbar/>
   <Routes>
    <Route path="/" element={<Home/>} />
    <Route path="/about" element={<AboutPage/>} />
    <Route path="/shop" element={<ShopPage/>} />
     <Route path="/feature" element={<FeaturePage/>} />
    <Route path="/faq" element={<FaqPage/>} />
    <Route path="/contact" element={<ContactUs/>} />
    <Route path="/privacy" element={<PrivacyPolicyPage/>} />
    <Route path="/*" element={<ErrorPage/>} />
 
   </Routes>
   <Footer/>
   </BrowserRouter> 
   </>
  )
}

export default App 