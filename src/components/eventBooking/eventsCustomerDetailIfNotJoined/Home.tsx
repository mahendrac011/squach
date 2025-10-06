"use client";
import React, { useState } from 'react'
import GetAppsDownload from '../GetAppsDownload'
import BannerSlider from './BannerSlider';
import EventDetail from './EventDetail';
// import SocialNetwork from './SocialNetwork';
// import EventDetail from './EventDetail';
// import UpcomingEventsTabs from './UpcomingEventsTabs';


const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className='container min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='banner-slider-sec pb-4'>
                        <BannerSlider />
                    </div>
                    <div className='events-about-sec bg-gray px-40 pt-5 pb-5'>
                        <EventDetail />
                    </div>
                </div> 
            </div>

        </div>
    )
}

export default Home
