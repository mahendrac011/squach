"use client";
import Link from "next/link";
import React from 'react'
import GetAppsDownload from '../squchmartcategories/GetAppsDownload'
import UserAuth from '../squchmartcategories/UserAuth'
import BannerText from "./BannerText";
import SquchmartOffers from "../squchmartoffers/SquchmartOffers";
import SearchSortFilter from "./SearchSortFilter";
import BackLink from "./BackLink";
import Banner from "./Banner";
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
                            <SquchmartOffers/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Home
