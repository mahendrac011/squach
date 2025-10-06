"use client";
import Image from "next/image";
import Link from "next/link";
import React from 'react'

import ImageBanner from "../../../../public/images/ce-real.png"

const BannerText = () => {
  return (
    <div className='banner-text position-relative'>
        <div className='d-flex align-items-center'>
            <div className='banner-text-area'>
                <h2 className="banner-lead-hd">North India</h2>
                <p>Indulge with the best of North Indian Cuisines.</p>
            </div>
            {/* <div className='banner-figure ms-auto d-none d-md-block'>
                <Image src={ImageBanner} alt=""/>
            </div> */}
        </div>
    </div>
  )
}

export default BannerText
