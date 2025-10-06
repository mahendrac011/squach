import Link from 'next/link'
import React from 'react'

const SummaryTrip = () => {
  return (
    <div className='tripSummarySec'>
        <h2 className="heading02 mb-3 mt-4">Your Trip Summary</h2>
        <div className='stayCard'>
            <div className='cardhead'>
                <h6>Stay Details</h6>
            </div>
            <div className='cart-detail-box d-flex justify-content-between align-items-center'>
                <div className='card-content'>
                    <h6>Dates</h6>
                    <div className='date-view'>
                        <span>Wed, 06 Jan 2025</span> <span>–</span>  <span>Thus, 10 Jan 2025</span>
                    </div>
                </div>
                <Link href='' className='editView'>Edit</Link>
            </div>
            <div className='cart-detail-box d-flex justify-content-between align-items-center'>
                <div className='card-content'>
                    <h6>Room & Guests</h6>
                    <div className='date-view'>
                        <span>1 Classic</span> <span>–</span>  <span>3 guests, 5 infants</span>
                    </div>
                </div>
                <Link href='' className='editView'>Edit</Link>
            </div>
        </div>
    </div>
  )
}

export default SummaryTrip
