"use client";
import React, { useState } from 'react'
import GetAppsDownload from '../GetAppsDownload'
import Link from 'next/link'
import { Dropdown } from 'react-bootstrap'
import SearchBar from './SearchBar';
import PropertyMoveOutChecklist from './PropertyMoveOutChecklist';


const Home = () => {
        
    return (
         <div className='wrapper-main '>
            <div className='container bg-gray px-0 min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 px-40'>
                        <SearchBar />
                    </div>
                    <div className='banner-slider bg-gray position-relative px-40 pt-5 pb-4'>
                        <PropertyMoveOutChecklist />
                    </div>
                    
                </div>
            </div>
        </div>
    )
}

export default Home
