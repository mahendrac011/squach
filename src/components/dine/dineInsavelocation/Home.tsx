'use client'
import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import UserAuth from '../UserAuth'
import Link from 'next/link'
import BackLink from './BackLink'
import SaveLocation from './SaveLocation'


const Home = () => {
  return (
    <div className='main-wrapper'>
    <div className='container px-0 bg-dark-gray'>
        <GetAppsDownload />
        <div className='gradient-1 pb-5'>
            <div className='px-40'>
                <UserAuth />
                <BackLink/>
            </div>
            <div className='px-40 p-0'>
                <SaveLocation/>
            </div>
        </div>
    </div>
</div>
  )
}

export default Home
