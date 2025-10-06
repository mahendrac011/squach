import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import BackLink from './BackLink'
import SearchBar from './SearchBar'
import CouponsList from './CouponsList'
import UpdateCoupons from './UpdateCoupons'

const Home = () => {
  return (
    <div className='main-wrapper'>
    <div className='container px-0 bg-dark-gray'>
        <GetAppsDownload />
        <div className='wrapper-box'>
            <div className='gradient-1'>
                <div className='px-40'>
                   <BackLink/>
                   <SearchBar/>
                   <CouponsList/>
                   <UpdateCoupons/>
                </div>
            </div>
        </div>
    </div>
</div>
  )
}

export default Home
