

import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import UserAuth from '../UserAuth'
import StoreCardInformation from './StoreCardInformation'
import BackLink from './BackLink'
import BrowseSpecialOffers from './BrowseSpecialOffers'
import DetailMenu from './DetailMenu'
import TopPicks from './TopPicks'
import RecommendedProduct from './RecommendedProduct'
import ViewCartMenu from './ViewCartMenu'




import './martdetail.css';
import CardBookingDetails from './CardBookingDetails'


const Home = () => {
  return (
    <div className='main-wrapper'>
      <div className='container px-0 bg-dark-gray'>
        <GetAppsDownload />
        <div className='gradient-1'>
          <div className='px-40'>
            <BackLink />
            <div className='row'>
              <div className='col-md-8'>
                <StoreCardInformation />
                <div className='detail-white-wrapper card-profile-restaurent'>
                  <BrowseSpecialOffers />
                  <DetailMenu />
                  <TopPicks />
                  <RecommendedProduct />
                  <ViewCartMenu />
                </div>
              </div>
              <div className='col-md-4'>
               <CardBookingDetails/>
              </div>
            </div>

          </div>
        </div>

      </div>
    </div>
  )
}

export default Home
