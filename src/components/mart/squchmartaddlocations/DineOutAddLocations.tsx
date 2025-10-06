"use client";
import Link from 'next/link'
import React, { useState } from 'react'
import Image from "next/image";

import ImagePlane from "../../../../public/images/icon-plane.svg";
import ImageAddCircle from "../../../../public/images/icon-add-circle.svg";
import SelectDiliveryAddress from './SelectDiliveryAddress';


const DineOutAddLocations = () => {
  const [showDateChange, setShowDateChange] = useState(false);
  return (
    <div className='location-main'>
      <div className='location-option'>
          <Link href="" className='d-flex align-items-center'>
            <div className='icon-box'>
            <Image src={ImagePlane} alt="" />
            </div>
            <div className='text-lead'>User my current location</div>
            <div className='arrow-icon ms-auto'>
               <i className="bi bi-chevron-right"></i>
            </div>
          </Link>
      </div>
      <div className='location-option'>
          <Link href="" className='d-flex align-items-center' >
            <div className='icon-box'>
            <Image src={ImageAddCircle} alt="" />
            </div>
            <div className='text-lead' onClick={() => setShowDateChange(true)}>Add new address</div>
          </Link>
      </div>
      <SelectDiliveryAddress show={showDateChange} handleClose={() => setShowDateChange(false)}/>
    </div>   
    
  )
}

export default DineOutAddLocations
