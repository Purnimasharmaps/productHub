import React from 'react'
import BreadCrum from '../Component/BreadCrum'
import About from '../Component/About'
import Features from '../Component/Features'
import TestiMonial from '../Component/TestiMonial'
import Faq from '../Component/Faq'



function AboutPage() {
  return (
    <>
        <BreadCrum
           title="About Us"
           description="Welcome to our e-commerce website! We are dedicated to providing you with the best online shopping experience.
            Our mission is to offer a wide range of high-quality products at competitive prices, while ensuring excellent customer service.
             We strive to make your shopping journey enjoyable and convenient, with a user-friendly interface and secure payment options.
              Thank you for choosing us as your preferred online shopping destination."
        />

    <About/>
    <Features/>
    <TestiMonial/>
    <Faq/>
    </>
  )
}

export default AboutPage