"use client";
import React from 'react'
import Link from 'next/link';


const BackLink = () => {
  return (
    <div className='back-toolbar page-title-back'>
      <div className='d-flex align-items-center'>
        <Link href="" className='btn btn-back'>
          <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M9.57 5.97461L3.5 12.0446L9.57 18.1146" stroke="#652669" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M20.4999 12.0449H3.66992" stroke="#652669" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </Link>
        <div className="toolbar-title">
          <h2 className="heading02 m-0 text-white">Ticket Details</h2>
        </div>
        <div className='ms-auto'>
          <div className='head-busdetails head-busticket d-flex flex-column align-items-end'>
            <p>Ticket id</p>           
            <p>#TTC3245345694</p>           
          </div>
        </div>
      </div>
    </div>
  )
}

export default BackLink
