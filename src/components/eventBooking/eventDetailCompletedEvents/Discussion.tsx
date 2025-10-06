import React from 'react'
import EventHosts from './EventHosts'
import Vendors from './Vendors'
import StoryDetails from './StoryDetails'

const Discussion = () => {
  return (
     <div className='about-network-sec pt-4'>
        <div className='row'>
            <div className='col-lg-5 col-md-6 mb-4'>
                <div className='lrft-network-box'>
                    <EventHosts />
                    <Vendors />
                </div>
            </div>
            <div className='col-lg-7 col-md-6 mb-4'>
                <div className='right-network-box box-card p-24'>
                  <StoryDetails />
                </div>
            </div>

        </div>
    </div>
  )
}

export default Discussion