"use client";
import React, { useState } from 'react'
import GetAppsDownload from '../GetAppsDownload'
import TopProfileDetails from './TopProfileDetails';
import ExperinceSpot from './ExperinceSpot';
import AreaSelectionRight from './AreaSelectionRight';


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
                                    <ExperinceSpot />
                                </div>
                                <div className='col-lg-5 col-md-12'>
                                    <AreaSelectionRight />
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
