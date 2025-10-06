import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import BackLink from './BackLink'
import MapDestination from './MapDestination'
import DestinationList from './DestinationList'

const Home = () => {
    return (
        <div className='main-wrapper'>
            <div className='container px-0'>
                <GetAppsDownload />
                <div className='px-40 bg-white'>
                    <BackLink />
                    <DestinationList/>
                </div>
                <div className='position-relative'>
                <MapDestination/>
                </div>
            </div>
        </div>
    )
}

export default Home
