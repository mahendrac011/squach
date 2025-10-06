import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import ReservationCard from './ReservationCard'
import BackLink from './BackLink'

const Home = () => {
    return (
        <div className='main-wrapper'>
            <div className='container px-0 bg-dark-gray'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1'>
                        <div className='px-40'>
                            <BackLink/>
                            <ReservationCard/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
