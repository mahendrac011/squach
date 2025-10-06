import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import UserAuth from '../UserAuth'
import DineDinoutCategoriesTitle from './DineDinoutCategoriesTitle'
import MyBookingTabs from './MyBookingTabs'

const Home = () => {
  return (
    <div className='main-wrapper'>
        <div className='container px-0 bg-dark-gray'>
            <GetAppsDownload />
            <div className='wrapper-box'>
                <div className='gradient-1 mb-4'>
                    <div className='px-40'>
                        <UserAuth />
                    </div>
                    <DineDinoutCategoriesTitle />
                </div>
                <div className='  position-relative'>
                    <MyBookingTabs />
                </div>
            </div>
        </div>
    </div>
  )
}

export default Home