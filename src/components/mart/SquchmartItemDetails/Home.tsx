"use client";
import Link from "next/link";
import React from 'react'
import GetAppsDownload from '../squchmartcategories/GetAppsDownload'
import BackLink from "./BackLink";
import SliderBannerItemDetails from "./SliderBannerItemDetails";
import ItemDetails from "./ItemDetails";

const Home = () => {
  return (
    <div className='main-wrapper'>
            <div className='container px-0 bg-dark-gray'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1'>
                        <div className='px-40'>
                            <BackLink/>
                            <SliderBannerItemDetails/>
                            <ItemDetails/>
                        </div>
                    </div>
                </div>
            </div>
        </div>
  )
}

export default Home
