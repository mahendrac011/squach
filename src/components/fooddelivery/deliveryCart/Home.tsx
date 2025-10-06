import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import BackLink from './BackLink'
import BookingSummaryCart from './BookingSummaryCart'




const Home = () => {
    return (
            <div className='main-wrapper'>
                <div className='container px-0 pb-5 bg-dark-gray'>
                    <GetAppsDownload />
                    <div className='wrapper-box'>
                        <div className='gradient-1'>
                            <div className='px-40'>
                                <BackLink />
                                <BookingSummaryCart />
                                
                            </div>
                        </div>
                    </div>
                </div>
            </div>
    )
}

export default Home
