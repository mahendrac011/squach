"use client";
import React from 'react'
import Link from 'next/link';
import Image from 'next/image';
import SearchPurple from "../../../../public/images/search-purple.svg";
import SharePurple from "../../../../public/images/share-purple.svg";


const BackLink = () => {
  return (
    <div className='back-toolbar'>
      <div className='d-flex align-items-center'>
        <Link href="" className='btn btn-back'>
          <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.57 5.97461L3.5 12.0446L9.57 18.1146" stroke="#652669" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20.4999 12.0449H3.66992" stroke="#652669" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
        <div className="toolbar-title">
          <h2 className="heading02 m-0 d-block">Fruits - Icecream</h2>
        </div>
        <div className='d-flex search-share-icons gap-2 ms-auto'>
          <div className='icon btn rounded-circle bg-white p-0 d-flex align-items-center justify-content-center'>
             <Image src={SearchPurple} alt="" />
          </div>
          <div className='icon btn rounded-circle bg-white d-flex align-items-center justify-content-center'>
             <Image src={SharePurple} alt="" />
          </div>
        </div>

      </div>
    </div>
  )
}

export default BackLink
