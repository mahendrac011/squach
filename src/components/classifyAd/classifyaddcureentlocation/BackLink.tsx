"use client";
import React from 'react'
import Link from 'next/link';


const BackLink = () => {
  return (
    <div className='back-toolbar'>
      <div className='d-flex align-items-center'>
        <Link href="" className='btn btn-back-btn p-0 m-0 d-flex align-items-center gap-2'>
            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="10" fill="white"/>
              <path d="M17.57 13.9302L11.5 20.0002L17.57 26.0702" stroke="#78297F" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
              <path d="M28.5019 20H11.6719" stroke="#78297F" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        </Link>
        <div className="toolbar-title">
          <h2 className="heading02 m-0 d-block">Add Current Location</h2>
        </div>
      </div>
    </div>
  )
}

export default BackLink
