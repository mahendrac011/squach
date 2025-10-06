import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import SavedEventList from './SavedEventList'


const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className='container bg-gray px-0 min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='px-40 pt-4'>
                        <SavedEventList />
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
