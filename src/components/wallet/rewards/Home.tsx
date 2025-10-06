import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import Myrewards from './Myrewards'


const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className='container px-0 bg-dark-gray'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 px-40 pt-4 pb-4'>
                        <div className="">
                            <Myrewards />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
