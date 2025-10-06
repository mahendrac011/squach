import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import SearchBar from '../SearchBar'
import CommunityGroupTabs from './CommunityGroupTabs'


const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className='container px-0 bg-dark-gray'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 px-40 pt-4'>
                        <SearchBar />
                    </div>
                    <div className='banner-slider position-relative mt-4'>
                        <CommunityGroupTabs />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
