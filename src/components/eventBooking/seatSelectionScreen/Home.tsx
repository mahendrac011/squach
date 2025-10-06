"use client";
import React, { useState } from 'react'
import GetAppsDownload from '../GetAppsDownload'
import TopProfileDetails from './TopProfileDetails';
import SaveYourSpot from './SaveYourSpot';
import ProceedToCheckout from './ProceedToCheckout';


const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className='container min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 px-40 pt-4 bg-gray'>
                        <div className="position-relative">
                            <TopProfileDetails />
                            <div className='row'>
                                <div className='col-lg-7 col-md-12'>
                                    <SaveYourSpot />
                                </div>
                                <div className='col-lg-5 col-md-12'>
                                    <ProceedToCheckout />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Home
