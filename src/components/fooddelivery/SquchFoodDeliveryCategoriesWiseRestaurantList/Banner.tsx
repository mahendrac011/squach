"use client";
import Image from "next/image";
import Link from "next/link";
import React from 'react'

import ImageBannerTop from "../../../../public/images/fd-search-result-banner.png"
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
