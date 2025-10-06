import React from 'react'
import SquchmartBookingStatus from './SquchmartBookingStatus'
import GetAppsDownload from '../GetAppsDownload'

const Home = () => {
  return (
    <div className='wrapper-main'>
        <GetAppsDownload />
        <SquchmartBookingStatus />
    </div> 
  )
}

export default Home