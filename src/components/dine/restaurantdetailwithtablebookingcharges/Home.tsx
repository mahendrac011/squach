import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import BackLink from './BackLink'
import DetailsThumbSlider from './DetailsThumbSlider'
import BrowseSpecialOffers from './BrowseSpecialOffers'
import Amenities from './Amenities'
import RightBookingDetails from './RightBookingDetails'
import StoreCardInformation from './StoreCardInformation'
import RestaurantTabs from './RestaurantTabs'
import RestauranMenu from './RestauranMenu'
import Location from './Location'
import TablePreferences from './TablePreferences'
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
                        <div className='col-lg-8'>
                            <DetailsThumbSlider />
                            <div className='card white-card'>
                                 <StoreCardInformation/>
                                 <RestaurantTabs/>
                                 <BrowseSpecialOffers/>
                                 <RestauranMenu/>
                                 <Location/>
                                 <Amenities/>
                                 <TablePreferences/>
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
