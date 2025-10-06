import React from 'react'
import GetAppsDownload from '../GetAppsDownload';
import BackLink from './BackLink';
import SummaryTrip from './SummaryTrip';
import EnhancementsServices from './EnhancementsServices';
import PolicyGuidelines from './PolicyGuidelines';
import PriceDetails from './PriceDetails';
import ReminderBlock from './ReminderBlock';
const Home = () => {
  return (
        <div className='main-wrapper bg-light-grey'>
            <div className='container'>
                <GetAppsDownload />
                <div className='gradient-1'>
                    <div className='px-40'>
                      <BackLink/>
                      <div className="payDetailSec">
                          <div className=' px-xl-0'>
                    <div className='row row flex-column-reverse flex-lg-row'>
                        <div className="col-lg-7">
                            <SummaryTrip/>
                            <EnhancementsServices/>
                            <div className="divider"></div>
                            <PolicyGuidelines/>
                        </div>
                        <div className="col-lg-5">
                            <PriceDetails/>
                            <ReminderBlock/>
                        </div>
                    </div>

                          </div>
                      </div>
                    </div>
                    </div>               
            </div>
        </div>
  )
}

export default Home
