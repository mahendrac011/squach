"use client";
import React, { useState } from 'react'
import GetAppsDownload from '../GetAppsDownload'
import SeatingPlanVirtualEvent from './SeatingPlanVirtualEvent';
import Link from 'next/link';
// import TopProfileDetails from './TopProfileDetails';
// import SaveYourSpot from './SaveYourSpot';
// import ProceedToCheckout from './ProceedToCheckout';


const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className='container min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1'>
                        <div className="position-relative pt-4">
                            <div className='top-back-box d-flex flex-md-nowrap flex-wrap align-items-center justify-content-between mb-4 gap-2  px-40 '>
                                <div className='left-btn'>
                                    <Link href="" className='btn btn-back-btn p-0 m-0 d-flex align-items-center gap-2'>
                                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="10" fill="white"/><path d="M17.57 13.9302L11.5 20.0002L17.57 26.0702" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M28.5019 20H11.6719" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                        <span>Create Event</span>
                                    </Link>
                                </div>
                            </div>
                            <div className='px-40 bg-gray'>
                                <SeatingPlanVirtualEvent />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Home
