"use client";
import Image from "next/image";
import Link from "next/link";
import React from 'react'

import ImageBannerTop from "../../../../public/images/search-result-banner.jpg"
import BackLink from "./BackLink";

const Banner = () => {
  return (
    <div className='sec-page-banner position-relative'>
        <Image src={ImageBannerTop} alt=""/>
        <BackLink/>
    </div>
  )
}

export default Banner
