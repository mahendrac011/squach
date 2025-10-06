import React from 'react'
import SquchmartOffers from './SquchmartOffers'
import GetAppsDownload from '../squchmartcategories/GetAppsDownload'
import UserAuth from '../squchmartcategories/UserAuth'
import PageTitle from './PageTitle'
import SearchBar from './SearchBar'


const Home = () => {
    return (
        <div className='main-wrapper'>
            <div className='container px-0 bg-dark-gray'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1'>
                        {/* <div className='px-40'>
                            <UserAuth />
                        </div> */}
                        {/* <PageTitle /> */}
                        <div className='px-40 pt-4'>
                        <SearchBar/>
                            <SquchmartOffers />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
