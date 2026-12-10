import React from 'react'
import BreadCrum from '../Component/BreadCrum'
import Features from '../Component/Features'
import Faq from '../Component/Faq'

function FeaturePage() {
  return (
   
    <>
       <BreadCrum 
       title="Feature Page"
         description="welcome to our feature page, where you can explore the unique features and functionalities of our products and services.
         Discover how our offerings can enhance your experience and meet your specific needs."
       />
       <Features />
        <Faq/>
    </>
  )
}

export default FeaturePage