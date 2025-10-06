import React from 'react'

const EventBookingDetails = () => {
  return (
    <div className='eventBookingSec'>
        <h2>Event Booking Details</h2>
        <div className='row'>
            <div className='col-lg-4 col-md-6 mb-3'>
                <div className='box-events-book bg-light-orange'>                    
                    <span className='d-block'>Mini. Booking Hours</span>
                    <h6>04</h6>
                </div>
            </div>
            <div className='col-lg-4 col-md-6 mb-3'>
                <div className='box-events-book bg-light-purple'>                    
                    <span className='d-block'>Hourly Charges</span>
                    <h6>₦2,000</h6>
                </div>
            </div>
            <div className='col-lg-4 col-md-6 mb-3'>
                <div className='box-events-book bg-light-green'>
                    
                    <span className='d-block'>Booking Deposit</span>
                    <h6>₦1,000</h6>
                </div>
            </div>
        </div>
    </div>
  )
}

export default EventBookingDetails