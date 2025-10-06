import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import SearchBar from './SearchBar'
import DetailsElectronicsRight from './DetailsElectronicsRight'
import DetailsElectronicsLeft from './DetailsElectronicsLeft'
import VolunteerBox from './VolunteerBox'
import DonationTracking from './DonationTracking'

const Home = () => {
    return (
        <div className='wrapper-main '>
            <div className='container bg-gray px-0 min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 px-40'>
                        <SearchBar />
                    </div>
                    <div className='banner-slider position-relative px-40 pt-4 pb-4'>
                        <div className='row'>
                            <div className='col-md-5'>
                                <DetailsElectronicsLeft />
                            </div>
                            <div className='col-md-7 mt-md-0 mt-4'>
                                <DetailsElectronicsRight />
                            </div>
                            <div  className='col-md-12 mt-4'>
                                    <VolunteerBox />
                            </div>
                            <div  className='col-md-12 mt-4'>
                                <DonationTracking />
                            </div>
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
    )
}

export default Home
