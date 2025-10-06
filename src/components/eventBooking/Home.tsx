import React from 'react'
import UserAuth from './UserAuth'
import GetAppsDownload from './GetAppsDownload'
import SearchBar from './SearchBar'
import BannerSlider from './BannerSlider'
import ExploreCategories from './ExploreCategories'
import UpcomingEvents from './UpcomingEvents'
import DestinationNearYouSlider from './DestinationNearYouSlider'
import PopularCities from './PopularCities'
import Communities from './Communities'
import YourInterests from './YourInterests'
import RecommendedYou from './RecommendedYou'
import StoryDetails from './StoryDetails'

const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className='container px-0 bg-dark-gray'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 px-40'>
                        <UserAuth />
                        <SearchBar />
                    </div>
                    <div className='banner-slider px-40 pe-0'>
                        <BannerSlider />
                    </div>
                    <div className='explore-Cat px-40 pt-4 pe-0'>
                        <ExploreCategories />
                    </div>
                    <div className='upcoming-events px-40 pt-4 pe-0'>
                        <UpcomingEvents />
                    </div>
                    <div className='card-and-details-sec px-40 pt-5'>
                        <div className='row'>
                            <div className='col-lg-4 col-md-5 mb-4 '>
                                <div className='d-md-block d-none'>
                                    <Communities />
                                    <YourInterests />
                                    <RecommendedYou />
                                </div>
                            </div>
                            <div className='col-lg-8 col-md-7'>
                                <StoryDetails />
                            </div>
                        </div>
                    </div>
                    <div className='near-you px-40 pt-4 pe-0'>
                        <DestinationNearYouSlider />
                    </div>
                    <div className='popular-cities px-40 pt-4'>
                        <PopularCities />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
