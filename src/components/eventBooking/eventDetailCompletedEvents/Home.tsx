"use client";
import React, { useState } from 'react'
import GetAppsDownload from '../GetAppsDownload'
import BannerSlider from './BannerSlider';
import SocialNetwork from './SocialNetwork';
import SocialNetworkTabs from './SocialNetworkTabs';


const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className='container min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='banner-slider-sec'>
                        <BannerSlider />
                    </div>
                    <div className='social-network-sec'>
                        <SocialNetwork />
                    </div>
                    <div className='events-about-sec'>
                        <SocialNetworkTabs />
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Home
