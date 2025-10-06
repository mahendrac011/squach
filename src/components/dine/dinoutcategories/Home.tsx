"use client";
import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import UserAuth from '../UserAuth'
import CuisinesCategories from './CuisinesCategories'
import SearchBar from '../SearchBar'
import DinoutCategoriesTitle from './DinoutCategoriesTitle'

const Home = () => {
    return (
        <div className='main-wrapper'>
            <div className='container px-0 bg-dark-gray'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 mb-4'>
                        <div className='px-40'>
                            <UserAuth />
                        </div>
                        <DinoutCategoriesTitle />
                        <div className='px-40'>
                            <SearchBar />
                        </div>
                    </div>
                    <CuisinesCategories />
                </div>
            </div>
        </div>
    )
}

export default Home
