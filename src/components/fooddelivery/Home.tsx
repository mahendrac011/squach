import React from 'react'
import GetAppsDownload from './GetAppsDownload'
import SearchBar from './SearchBar'
import SpecialOffers from './SpecialOffers'
import Enjoyyourwelcomeoffer from './Enjoyyourwelcomeoffer'
import WhatsOnYourMind from './WhatsOnYourMind'
import TopRatedYou from './TopRatedYou'
import FilterDesign from './FilterDesign'
import TopExplore from './TopExplore'
import UserAuth from './UserAuth'

const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className='container px-0 bg-dark-gray'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 px-40'>
                        <UserAuth />
                        <SearchBar />
                        <SpecialOffers />
                    </div>
                    <Enjoyyourwelcomeoffer />
                    <div className='px-40'>
                        <WhatsOnYourMind />
                    </div>
                    <TopRatedYou />
                    <FilterDesign/>
                    <TopExplore/>
                </div>
            </div>
        </div>
    )
}

export default Home
