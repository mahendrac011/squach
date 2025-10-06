import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import BackLink from './BackLink'

import SummaryTrip from './SummaryTrip';
import EnhancementsServices from './EnhancementsServices';
import CouponsOffers from './CouponsOffers';
import HowToPay from './HowToPay';
import PaymentMethod from './PaymentMethod';
import PolicyGuidelines from './PolicyGuidelines';
import PriceDetails from './PriceDetails';
import OrderMatter from './OrderMatter';
import DateChangeRequest from './DateChangeRequest';


const Home = () => {
  return (
        <div className='main-wrapper bg-dark-gray'>
            <div className='container'>
                <GetAppsDownload />
                <div className='bg-white'>
                    <div className=''>
                        <BackLink />
                    </div>
                </div>
                <div className='payDetailSec'>
                    <div className='px-40 px-xl-0'>
                    <div className='row'>
                        <div className='col-lg-7'>
                            <DateChangeRequest/>
                            <SummaryTrip/>
                            <EnhancementsServices/>
                            <CouponsOffers/>
                            <HowToPay/>
                           <PaymentMethod/>
                           <div className="divider"></div>
                          <PolicyGuidelines/>           
                          <button className="btn btn-primary mb-4 w-sm-100">Confirm & Pay</button>
                        </div>
                        <div className='col-lg-5'>
                            <PriceDetails/>
                            <OrderMatter/>
                        </div>
                    </div>
                    </div>
                  
                </div>
            </div>
        </div>
  )
}

export default Home
