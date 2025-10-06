import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import SearchBar from './SearchBar'
import VechicleTabs from './VechicleTabs'

const Home = () => {
    return (
        <div className='wrapper-main '>
            <div className='container bg-gray px-0 min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 px-40'>
                        <SearchBar />
                    </div>
                    <div className='banner-slider bg-gray vechicle-tabs-white position-relative'>
                        <div className='vechicle-tabs-sec'>
                            <VechicleTabs />
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
    )
}

export default Home
