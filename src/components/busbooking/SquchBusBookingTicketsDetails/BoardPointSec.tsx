import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import BoardImg from "../../../../public/images/board-img.png";
import LocationIcon from "../../../../public/images/location-icon.svg";


const BoardPointSec = () => {
  return (
    <>
<div className="board-details-sec p-16 bg-white custom-radius mt-3">
        <div className="head-details">
<h6 className='head-h6'>Boarding Point Details</h6>
        </div>
        <div className="row mt-3">
            <div className="col-7">
                <span className='fw-bolder text-dark'>Metro Mass Transport Station</span>
                <p className='mb-0'>more information about the boarding point</p>
            </div>
            <div className="col-5 text-end">
                <Image src={BoardImg} alt="" className='board-img'/>
            </div>
        </div>
        <Link href="/" className='direction-btn mt-lg-4 mt-3'> 
        <Image src={LocationIcon} alt="icon-location" className='mx-2'></Image>
         Get Direction</Link>
        </div>
    </>
  )
}

export default BoardPointSec