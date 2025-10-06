"use client";
import Link from 'next/link';
import React, { useState } from 'react';
import PaymentConfirmationCheck from './PaymentConfirmationCheck';

const HowToPay = () => {
  const [selectedOption, setSelectedOption] = useState('pay-now');
  const [showPromoChange, setShowPromoChange] = useState(false);

  return (
    <div className='howToPaySec'>
      <h2 className="heading02 mb-3 mt-4">Choose how to pay</h2>

      {/* Option 1: Pay now */}
      <label className='payment-label d-flex align-items-center p-0'>
        <input
          type='radio'
          name="payment-method"
          value="pay-now"
          checked={selectedOption === 'pay-now'}
          onChange={() => setSelectedOption('pay-now')}
          onClick={() => setShowPromoChange(true)} 
        />
        <div className='flex-grow-1 border-checked'>
          <b className='payment-ttl d-block fw-medium'>Pay now</b>
          <small className='bank-name d-block'>₵302</small>
        </div>
      </label>

      {/* Option 2: Partial pay */}
      <label className='payment-label d-flex align-items-center p-0'>
        <input
          type='radio'
          name="payment-method"
          value="partial-pay"
          checked={selectedOption === 'partial-pay'}
          onChange={() => setSelectedOption('partial-pay')}
        />
        <div className='flex-grow-1 border-checked'>
          <b className='payment-ttl d-block fw-medium'>
            Partial pay <span>(No extra fees)</span>
          </b>
          <b className='payment-ttl d-block'>
            ₵80 due today, ₵222 on Jan 6 2025 <Link href=''>More info</Link>
          </b>
        </div>
      </label>
      <PaymentConfirmationCheck show={showPromoChange} handleClose={() => setShowPromoChange(false)} />
    </div>


  );
};

export default HowToPay;
