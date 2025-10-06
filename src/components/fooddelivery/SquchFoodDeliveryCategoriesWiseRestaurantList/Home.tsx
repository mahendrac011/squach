"use client";
import Link from "next/link";
import React from 'react'
import BannerText from "./BannerText";
import SearchSortFilter from "./SearchSortFilter";
import BackLink from "./BackLink";
import Banner from "./Banner";
import GetAppsDownload from "../GetAppsDownload";
import SquchfdOffers from "./SquchfdOffers";
import SearchBar from "./SearchBar";

const Home = () => {
    return (
        <div className='main-wrapper'>
            <div className='container px-0 bg-dark-gray'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                <Banner/>
                    <div className='gradient-1'>
                        <div className='px-40'>
                            <BannerText/>
                            <SearchSortFilter/>
                            <SearchBar/>
                            <SquchfdOffers/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
