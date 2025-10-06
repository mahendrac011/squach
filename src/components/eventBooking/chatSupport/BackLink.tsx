"use client";
import React from 'react'
import Link from 'next/link';
import Image from 'next/image';

import InfoImg from "../../../../public/images/chat-support-dp.png";
import PersonSupport from "../../../../public/images/person-support.svg";


const BackLink = () => {
  return (
    <div className='back-toolbar page-title-back'>
      <div className="d-flex align-items-center justify-content-between">
      <div className='d-flex align-items-center'>
        <Link href="" className='btn btn-back bg-transparent p-0 border-0'>
          <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.57 5.97461L3.5 12.0446L9.57 18.1146" stroke="#fff" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20.4999 12.0449H3.66992" stroke="#fff" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
        <div className="raise-id-info d-flex align-items-center px-lg-3 ps-0 px-2">
          <div className="customer-img">
            <Image src={InfoImg} alt="" className='img-customer'/>
          </div>
          <div className="host-info px-2">
            <span className='font-14'>Hosted by Zara Millers</span>
            <span>Host (Riverside Heritage Bungalow, Kochi)</span>
          </div>
        </div>
      </div>
        <Link href="">
          <Image src={PersonSupport} alt=''/>
        </Link>
      </div>
    </div>
  )
}

export default BackLink
