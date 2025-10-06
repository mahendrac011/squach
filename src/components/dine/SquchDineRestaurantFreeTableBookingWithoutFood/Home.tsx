import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import BackLink from './BackLink'
import DetailsThumbSlider from './DetailsThumbSlider'
import RightBookingDetails from './RightBookingDetails'
import StoreCardInformation from './StoreCardInformation'
import RestaurantAccordion from './RestaurantAccordion'

const Home = () => {
    return (
        <div className='main-wrapper'>
            <div className='container bg-dark-gray'>
                <GetAppsDownload />
                <div className='gradient-1 pb-5'>
                    <div className='px-40'>
                        <BackLink />
                        <div className='row'>
                            <div className='col-lg-12'>
                                <DetailsThumbSlider />
                            </div>
                            <div className='col-lg-12'>
                                <div className='card white-card mb-24'>
                                    <StoreCardInformation/>
                                </div>
                            </div>
                            
                        <div className='col-lg-8'>
                            
                            
                            <div className='card white-card'>
                                 <RestaurantAccordion/>
                            </div>
                        </div>
                        <div className='col-lg-4'>
                            <RightBookingDetails/>
                        </div>
                    </div>
                    </div>
                    
                </div>
            </div>
        </div>
    )
}

export default Home
