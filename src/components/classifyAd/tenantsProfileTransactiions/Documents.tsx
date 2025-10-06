"use client";
import React from 'react'
import Link from 'next/link'
import Image from "next/image";
import ImageFrom from '../../../../public/images/image-from.png'
import Imagelince from '../../../../public/images/img-lince.png'


const Documents = () => {
  return (
    <div className='documents-list-sec'>
        <div className='row'>
            <div className='col-md-6 mb-24'>
                <div className='document-box box-card p-4 h-100'>
                    <div className='heading-head border-bottom d-flex justify-content-between gap-2 align-items-center pb-2 mb-3 h-20'>
                        <h6 className='m-0 p-0'>Contact Details</h6>
                    </div>
                    <ul className='p-0 m-0 mb-2 pb-2 border-bottom list-unstyled d-flex align-items-center gap-2 justify-content-between'>
                        <li>Robert Ale <span>(Father)</span></li>
                        <li>+234-802-555-64</li>
                    </ul>
                    <ul className='p-0 m-0 mb-2 pb-2 border-bottom list-unstyled d-flex align-items-center gap-2 justify-content-between'>
                        <li>Jane Alexander <span>(Mother)</span></li>
                        <li>+234-802-555-64</li>
                    </ul>
                </div>
            </div>
            <div className='col-md-6  mb-24'>
                <div className='document-box box-card p-4 h-100'>
                    <div className='heading-head border-bottom d-flex justify-content-between align-items-center gap-2 pb-2 mb-3'>
                        <h6 className='m-0 p-0'>Rent Agreement</h6>
                        <Link href="" className='btn btn-grey d-flex align-items-center w-auto gap-2 justify-content-center'>
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.959 6.43359C13.359 6.64026 14.339 7.87359 14.339 10.5736V10.6603C14.339 13.6403 13.1457 14.8336 10.1657 14.8336H5.82568C2.84568 14.8336 1.65234 13.6403 1.65234 10.6603V10.5736C1.65234 7.89359 2.61901 6.66026 4.97901 6.44026" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 1.83398V10.4207" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.2342 8.93359L8.00091 11.1669L5.76758 8.93359" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            <span>Download</span>
                        </Link>
                    </div>
                   <div className='img-uploaded-box'>
                        <Image src={ImageFrom} alt=''></Image>
                   </div>
                </div>
            </div>
            <div className='col-md-6  mb-24'>
                <div className='document-box box-card p-4 h-100'>
                    <div className='heading-head border-bottom d-flex justify-content-between align-items-center gap-2 pb-2 mb-3'>
                        <h6 className='m-0 p-0'>Squch Agreement</h6>
                        <Link href="" className='btn btn-grey d-flex align-items-center w-auto gap-2 justify-content-center'>
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.959 6.43359C13.359 6.64026 14.339 7.87359 14.339 10.5736V10.6603C14.339 13.6403 13.1457 14.8336 10.1657 14.8336H5.82568C2.84568 14.8336 1.65234 13.6403 1.65234 10.6603V10.5736C1.65234 7.89359 2.61901 6.66026 4.97901 6.44026" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/><path d="M8 1.83398V10.4207" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.2342 8.93359L8.00091 11.1669L5.76758 8.93359" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/></svg>
                            <span>Download</span>
                        </Link>
                    </div>
                   <div className='img-uploaded-box'>
                        <Image src={ImageFrom} alt=''></Image>
                   </div>
                </div>
            </div>
            <div className='col-md-6  mb-24'>
                <div className='document-box box-card p-4 h-100'>
                    <div className='heading-head border-bottom d-flex justify-content-between align-items-center gap-2 pb-2 mb-3'>
                        <h6 className='m-0 p-0'>Photo Id Proof</h6>
                    </div>
                   <div className='img-uploaded-box'>
                        <Image src={Imagelince} alt=''></Image>
                   </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default Documents