"use client";
import React, { useState } from 'react'
import GetAppsDownload from '../GetAppsDownload'
import TopProfileDetails from './TopProfileDetails';
import InternationalBand from './InternationalBand';
import PriceDetails from './PriceDetails';
import OrderMatter from './OrderMatter';
import BookingSomeoneForm from './BookingSomeoneForm';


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
                                   <InternationalBand />
                                </div>
                                <div className='col-lg-5 col-md-12'>
                                   <PriceDetails />
                                   <BookingSomeoneForm />
                                   <OrderMatter />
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
