import React from 'react'
import BreadCrum from '../Component/BreadCrum'
import PrivacyPolicy from '../Component/PrivacyPolicy'

export default function PrivacyPolicyPage() {
  return (
    <>
       <BreadCrum
       title="Privacy Policy"
       description="Please read our privacy policy carefully before using our services."
       />
       <PrivacyPolicy/>
    </>
  )
}
