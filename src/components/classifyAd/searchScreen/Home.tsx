import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import SearchBar from './SearchBar'
import RecentlyViewed from './RecentlyViewed'
import RecentSearches from './RecentSearches'

const Home = () => {
    return (
        <div className='wrapper-main '>
            <div className='container bg-gray px-0 min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 px-40'>
                        <SearchBar />
                    </div>
                    <div className='banner-slider bg-gray position-relative'>
                        <RecentSearches />
                        <RecentlyViewed />
                    </div>
                    
                </div>
            </div>
        </div>
    )
}

export default Home
