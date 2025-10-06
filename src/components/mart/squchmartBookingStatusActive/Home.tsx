import React from 'react'
import SquchmartBookingStatus from './SquchmartBookingStatus'
import GetAppsDownload from '../GetAppsDownload'
import UserAuth from '../UserAuth'
import DinoutCategoriesTitle from './DinoutCategoriesTitle'

const Home = () => {
  return (
    <div className='wrapper-main mark-page'>
        <GetAppsDownload />
        <UserAuth />
        <DinoutCategoriesTitle />
        <SquchmartBookingStatus />
    </div> 
  )
}

export default Home