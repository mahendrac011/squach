"use client";
import Image from "next/image";
import React from 'react'
import FillingUpBox from '../../../../public/images/filling-up-box.png'

const BannerBottom = () => {
  return (
    <div className="top-fixed-box px-40">
        <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
            <div className="logo-box">
                <Image src={FillingUpBox} alt=""></Image> 
            </div>
            <ul className="listing-btn d-flex align-items-center gap-2 list-unstyled p-0 m-0">
                <li>
                    <span className="purple-txet-btn">Recurring</span>
                </li>
                <li>
                    <span className="green-txet-btn">#Music Festival</span>
                </li>
            </ul>
        </div>
    </div>
  )
}

export default BannerBottom