import Link from 'next/link'
import React from 'react'

const PrivacyPolicy = () => {
  return (
    <div className='privacy-policy-details-sec pb-4'>
        <p className='mb-3'>By selecting the button below, I agree to the <strong className='text-decoration-underline'>Host's House Rules, Stay guidelines  rules for guests, Squch Stay Rebooking and Refund Policy, Pay Less Upfront Terms </strong> and that Squch Stay can <strong className='text-decoration-underline'>charge my payment method</strong> if I’m responsible for damage. I agree to pay the total amount shown if the Host accepts my booking request. </p>
        <p>I also agree to the <Link href="" className='text-purple text-decoration-underline'> updated Terms of Service, Payments Terms of Service</Link> and I acknowledge the<Link href="" className='text-purple text-decoration-underline'> Privacy Policy.</Link></p>
        <Link href="" className='btn btn-primary mt-4'>Confirm & Pay </Link>
    </div>
  )
}

export default PrivacyPolicy