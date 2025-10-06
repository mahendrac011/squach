import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import TopRatedServiceProviders from './TopRatedServiceProviders'
import NearbyYou from './NearbyYou'

const Home = () => {
    return (
        <div className='wrapper-main '>
            <div className='container bg-gray px-0 min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className=' position-relative gradient-1 px-40'>
                        <div className='position-relative  pt-4 pb-4'>
                            <TopRatedServiceProviders />
                        </div>
                        <div className='position-relative  pt-4 pb-4'>
                            <NearbyYou />
                        </div>

                            
                    </div>
                    
                </div>
            </div>
        </div>
    )
}

export default Home
