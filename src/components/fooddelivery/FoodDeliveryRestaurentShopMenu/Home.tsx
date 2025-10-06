import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
// import UserAuth from '../UserAuth-old'
import StoreCardInformation from './StoreCardInformation'
import BackLink from './BackLink'
import BrowseSpecialOffers from './BrowseSpecialOffers'
import DetailMenu from './DetailMenu'
import TopPicks from './TopPicks'
import RecommendedProduct from './RecommendedProduct'
import ViewCartMenu from './ViewCartMenu'

import './martdetail.css';


const Home = () => {
  return (
    <div className='main-wrapper'>
      <GetAppsDownload />
      <div className='container px-0 bg-dark-gray'>
        <div className='px-40 purple-flate'>
          <BackLink />
          <StoreCardInformation />
        </div>
        <div className='sec-detail purple-flate'>
          <div className='detail-white-wrapper py-4 px-40'>
              <BrowseSpecialOffers/>
              <DetailMenu/>
              <TopPicks/>
              <RecommendedProduct/>
              <ViewCartMenu/>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Home
