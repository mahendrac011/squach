"use client";
import React, { useState } from 'react'
import GetAppsDownload from '../GetAppsDownload'
import BackLink from './BackLink'
import DetailsThumbSlider from './DetailsThumbSlider'
import WhybookfromSquch from './WhybookfromSquch'
import BrowseSpecialOffers from './BrowseSpecialOffers'
import RoomCategories from './RoomCategories'
import Amenities from './Amenities'
import WhatIsNearBy from './WhatIsNearBy'
import RatingAndReviews from './RatingAndReviews'
import Housepolicies from './Housepolicies'
import AboutSquch from './AboutSquch'
import Cancellationpolicy from './Cancellationpolicy'
import YouMightAlsoLike from './YouMightAlsoLike'
import SimilarPropertiesNearby from './SimilarPropertiesNearby'
import RightBookingDetails from './RightBookingDetails'
import { Heading } from 'rsuite'
import ViewOnMap from './ViewOnMap'
import EnhanceAccordion from './EnhanceAccordion'
import AboutPlace from './AboutPlace'
import UserDetails from './UserDetails'
import SquchStayReviews from './SquchStayReviews'


const Home = () => {
    const [showDateChange, setShowDateChange] = useState(false);
    return (
        <div className='main-wrapper'>
            <button className='btn btn-primary' onClick={() => setShowDateChange(true)}>Squch Stay Reviews</button>
            <div className='container squch-details-main bg-white'>
                <GetAppsDownload />
                <div className='position-relative pb-5'>
                        <div className='backtoolbar px-40'>
                            <BackLink />
                        </div>
                        <div className='details-banner-slider'>
                            <DetailsThumbSlider />
                        </div>
                        <div className='px-40 px-xl-0'>
                            <div className='row '>
                                <div className='col-lg-8'>
                                    <div className='contentBox'>
                                        <ViewOnMap/>
                                        <WhybookfromSquch/> 
                                        <EnhanceAccordion/>
                                        <Amenities/>
                                        <AboutPlace/>
                                        
                                        
                                        {/* <RoomCategories/> */}
                                        {/* <BrowseSpecialOffers/>
                                        
                                        <WhatIsNearBy/>
                                        
                                        <Housepolicies/>
                                        <AboutSquch/>
                                        <Cancellationpolicy/>
                                        <YouMightAlsoLike/>
                                        <SimilarPropertiesNearby/> */}
                                    </div>
                                </div>
                                <div className='col-lg-4'>
                                    <RightBookingDetails/>
                                </div>
                            </div>
                            <div className='row '>
                                <div className='col-lg-12'>
                                    <RatingAndReviews/>
                                    <UserDetails/>
                                
                                </div>
                            </div>
                        </div>
                </div>
            </div>
            <SquchStayReviews show={showDateChange} handleClose={() => setShowDateChange(false)}/>
        </div>
    )
}

export default Home
