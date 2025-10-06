'use client'
import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import Link from 'next/link'
import BackLink from './BackLink'
import SquchmartProductOffer from './SquchmartProductOffer'


const Home = () => {
  return (
    <div className='main-wrapper'>
    <div className='container px-0 bg-dark-gray'>
        <GetAppsDownload />
        <div className='gradient-1 pb-5'>
            <div className='px-40'>
                <BackLink/>
                <SquchmartProductOffer />
            </div>
        </div>
    </div>
</div>
  )
}

export default Home
