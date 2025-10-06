"use client";
import DineOutAddLocations from './DineOutAddLocations'
import GetAppsDownload from '../GetAppsDownload'
import UserAuth from './UserAuth'
import SearchBar from './SearchBar'
import Link from 'next/link'
import React from 'react'
import SavedAddress from './SavedAddress'
import BackLink from './BackLink';


const Home = () => {
  return (
    <>
    <div className='main-wrapper'>
      <div className='container px-0 bg-dark-gray'>
        <GetAppsDownload />
        <div className='gradient-1 pb-5'>
          <div className='px-40'>
            {/* <UserAuth /> */}
            <BackLink/>
            {/* <SearchBar/> */}
            <DineOutAddLocations />
            <SavedAddress />
          </div>
        </div>
      </div>
    </div>
    </>
  )
}

export default Home
