import Link from 'next/link'
import React, { useState } from 'react'
import PaymentConfirmationCheck from './PaymentConfirmationCheck'
import { Button } from 'react-bootstrap';

const PrivacyPolicy = ({ show, handleClose }: any) => {
    const [checkInDate, setCheckInDate] = useState(null);
    const [checkOutDate, setCheckOutDate] = useState(null);

    const [showCancelConfirmation, setShowCancelConfirmation] = useState(false);

    const [showPromoChange, setShowPromoChange] = useState(false);
  return (
    <>
    <div className='privacy-policy-details-sec pb-4'>
        <p className='mb-3'>By selecting the button below, I agree to the <strong className='text-decoration-underline'>Host's House Rules, Stay guidelines  rules for guests, Squch Stay Rebooking and Refund Policy, Pay Less Upfront Terms </strong> and that Squch Stay can <strong className='text-decoration-underline'>charge my payment method</strong> if I’m responsible for damage. I agree to pay the total amount shown if the Host accepts my booking request. </p>
        <p>I also agree to the <Link href="" className='text-purple text-decoration-underline'> updated Terms of Service, Payments Terms of Service</Link> and I acknowledge the<Link href="" className='text-purple text-decoration-underline'> Privacy Policy.</Link></p>
        <Button type='button' className='btn btn-primary mt-4' onClick={() => setShowPromoChange(true)}>Confirm & Pay </Button>
    </div>

     <PaymentConfirmationCheck show={showPromoChange} handleClose={() => setShowPromoChange(false)} />
     </>
  )
}

export default PrivacyPolicy