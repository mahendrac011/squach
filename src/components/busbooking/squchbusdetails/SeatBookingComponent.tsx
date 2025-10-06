import React from 'react'
import Buslayout from './Buslayout'
import TransportCard from './TransportCard'
import AboutBus from './AboutBus'
import Link from 'next/link'

const SeatBookingComponent = () => {
  return (
    <div className='sec-booking-wrapper sec-gap'>
      <div className='row'>
        <div className='col-lg-6'>
          <Buslayout />
        </div>
        <div className='col-lg-6'>
          <div className='bus-review-detail-info'>
            <TransportCard />
            <AboutBus />
          </div>
        </div>
      </div>
      <div className='card-proceed-selections'>
          <div className='container'>
          <div className='d-flex align-items-center proceed-selections-head'>
            <div className='booking-selection-num me-auto'>1 Selected</div>
            <div className='booking-price ms-auto fw-bold'>₵ 170</div>
          </div>
          <Link href="" className='btn btn-primary d-block'>Proceed With Selections</Link>
          </div>
      </div>
    </div>
  )
}

export default SeatBookingComponent
