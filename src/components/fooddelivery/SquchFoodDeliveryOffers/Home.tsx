import React from 'react'
// import UserAuth from '../SquchFoodDeliveryOffers/UserAuth'
import PageTitle from './PageTitle'
import SearchBar from './SearchBar'
import GetAppsDownload from '../GetAppsDownload'
import SquchOffers from './SquchOffers'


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
                            <SquchOffers />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
