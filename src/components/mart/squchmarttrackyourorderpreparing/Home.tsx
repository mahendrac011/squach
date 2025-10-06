import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import BackLink from './BackLink'
import SquchmartOrderStatus from './SquchmartOrderStatus'

const Home = () => {
  return (
    <div className='main-wrapper'>
        <div className='container px-0 bg-dark-gray'>
            <GetAppsDownload />
            
            <div className='gradient-1 pb-5'>
                <div className='px-40'>
                    <BackLink />
                   <div className='squchmartOrder-sec'>
                    <SquchmartOrderStatus />
                   </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Home