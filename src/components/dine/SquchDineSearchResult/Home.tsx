"use client";
import Link from "next/link";
import React from 'react'
import GetAppsDownload from '../SquchDineSearchResult/GetAppsDownload'
import BackLinkSearch from "./BackLinkSearch";
import SearchBarList from "./SearchBarList";
import RecentView from "./RecentView";


const Home = () => {
    return (
        <div className='main-wrapper'>
            <div className='container px-0 bg-dark-gray'>
                <GetAppsDownload />
                <div className='wrapper-box smsrp-w-b'>
                    <div className='gradient-1'>
                        <div className='px-40'>
                            <BackLinkSearch />
                            <SearchBarList />
                            <RecentView />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
