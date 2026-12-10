import React from 'react'
import BreadCrum from '../Component/BreadCrum'
import Contact from '../Component/Contact'

function ContactUs() {
  return (
    <>
      <BreadCrum
         title="Contact Us"
         description="Welcome to our contact page! We value your feedback and inquiries.
          Please feel free to reach out to us with any questions, comments, or concerns you may have.
           Our dedicated team is here to assist you and provide the support you need. We look forward to hearing from you and 
           will respond promptly to ensure your satisfaction."
      />
    <Contact/>
    </>
  )
}

export default ContactUs