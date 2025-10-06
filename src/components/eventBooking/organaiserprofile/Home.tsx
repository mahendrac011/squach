import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import Organaiserprofile from './Organaiserprofile'


const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className='container px-0 bg-dark-gray'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 px-40 pt-4'>
                        <div className="position-relative">
                            <Organaiserprofile />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
