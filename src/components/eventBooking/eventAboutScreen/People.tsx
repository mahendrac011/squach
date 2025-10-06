import React from 'react'
import UpcomingEvents from './UpcomingEvents'
import AllAttendees from './AllAttendees'

const People = () => {
  return (
    
     <div className='about-network-sec pt-4 '>
        <div className='row'>
            <div className='col-lg-4 col-md-5 mb-4'>
                <div className='lrft-network-box'>
                   <UpcomingEvents />
                </div>
            </div>
            <div className='col-lg-8 col-md-7 mb-4'>
                <div className='right-network-box'>
                  <AllAttendees />
                </div>
            </div>

        </div>
    </div>
  )
}

export default People