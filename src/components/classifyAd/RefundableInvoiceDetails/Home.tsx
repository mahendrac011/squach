import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import SearchBar from './SearchBar'
import InvoiceDetails from './InvoiceDetails'



const Home = () => {
    return (
        <div className='wrapper-main '>
            <div className='container bg-gray px-0 min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 px-40'>
                        <SearchBar />
                    </div>
                    <div className='bg-gray position-relative px-40'>
                       <InvoiceDetails/>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
