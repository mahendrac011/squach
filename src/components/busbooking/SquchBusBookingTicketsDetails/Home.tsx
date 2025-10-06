import React from 'react'
import BackLink from './BackLink'
import GetAppsDownload from '../GetAppsDownload'
import BusTicket from './BusTicket'
import Link from 'next/link'
import FeaturesBox from './FeaturesBox'
import NotifyMeSec from './NotifyMeSec'
import DriverDetails from './DriverDetails'
import LiveTracking from './LiveTracking'
import BoardPointSec from './BoardPointSec'
import TravelTips from './TravelTips'
import SquchAssuranceSec from './SquchAssuranceSec'


const Home = () => {
  return (
    <div className='main-wrapper'>
      <div className='container bg-dark-gray'>
        <GetAppsDownload />
        <BackLink />
        <div className='px-40 bg-custom'>
          <div className='sec-bus-ticket-detail'>
            <div className="row">
              <div className="col-lg-7">
                <BusTicket />
                <div className="update-para">
                  <p className='mb-0'>Bus number and tracking details will be shared on the day of journey on your contact.
                    <Link href="/" className='update-link'>
                      Update Details</Link>
                  </p>
                </div>
                <FeaturesBox />
                <NotifyMeSec />
                <DriverDetails />
              </div>
              <div className="col-lg-5">
                <LiveTracking />
                <BoardPointSec />
                <TravelTips />
                <SquchAssuranceSec />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
