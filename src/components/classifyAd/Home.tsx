import React from 'react'
import UserAuth from './UserAuth'
import GetAppsDownload from './GetAppsDownload'
import SearchBar from './SearchBar'
import BannerSlider from './BannerSlider'
import ExploreCategories from './ExploreCategories'
import RecentlyViewed from './RecentlyViewed'
import RecommendedForYou from './RecommendedForYou'
import NearbyYou from './NearbyYou'

const Home = () => {
    return (
        <div className='wrapper-main '>
            <div className='container px-0 bg-dark-gray pb-4'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 px-40'>
                        <UserAuth />
                        <SearchBar />
                    </div>
                    <div className='banner-slider px-40'>
                        <BannerSlider />
                    </div>
                    <div className='explore-Cat px-40 pt-4 position-relative'>
                        <ExploreCategories />
                    </div>
                    <div className='upcoming-events px-40 pt-4 pe-0'>
                        <RecentlyViewed />
                    </div>
                    <div className='upcoming-events pt-4 pe-0'>
                        <RecommendedForYou />
                    </div>
                    <div className='upcoming-events pt-4'>
                        <NearbyYou />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
