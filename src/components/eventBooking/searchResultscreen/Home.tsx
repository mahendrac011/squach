import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import Link from 'next/link'
import { Button, Dropdown } from 'react-bootstrap'
import SearchBar from './SearchBar'
import FilterTop from './FilterTop'
import Communities from './Communities'
import Events from './Events'
import People from './People'
// import MenuTabs from './MenuTabs'
// import RightTabsDetails from './RightTabsDetails'


const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className='container bg-gray px-0 min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 pt-4'>
                        <div className='position-relative'>
                           <div className='top-back-box d-flex flex-md-nowrap flex-wrap align-items-center justify-content-between mb-4 gap-2  px-40'>
                                <SearchBar />
                            </div>
                            <div className='filter-top-box  px-40'>
                                <FilterTop />
                            </div>
                            <div className='communities-sec bg-gray  px-40'>
                                <Communities />
                            </div>
                            <div className='events-sec bg-gray px-40'>
                                <Events />
                            </div>
                            <div className='events-sec bg-gray px-40'>
                                <People />
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
