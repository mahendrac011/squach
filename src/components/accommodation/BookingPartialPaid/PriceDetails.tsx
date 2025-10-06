"use client";
import React, { use } from 'react';
import Image from 'next/image';
import HotelRoom1 from "../../../../public/images/hotel-room-img1.png";
import ReviewStar from "../../../../public/images/review-star.svg";
import Link from 'next/link';

const PriceDetails = () => {
  return (
   <div className="sec-pricedetails my-4">
    <div className="cardwhite cardshadow ">
<div className="d-flex align-items-center">
  <div className="hotel-left-img">
<Image src={HotelRoom1} alt='hotelroomimg'/>
  </div>
  <div className="hotel-info">
    <span>Room in home</span>
    <p>Riverside Heritage Bungalow, Kochi</p>
    <div className="hotel-review d-flex align-items-center">
      <Image src={ReviewStar} alt=''/>
      <span className='fw-bold text-dark px-1'>4.2</span> 
      <span >(24 reviews) </span>      
    </div>
  </div>  
</div>
<div className="divider my-3"></div>
<div className="price-bill">
  <h2 className="heading02 mb-2 ">Price Details</h2>
<div className="details-block mb-3">
  <span className='head-span'>Stays</span>
  <div className="divider my-1 mb-2"></div>
  <div className="d-flex align-items-center justify-content-between mb-2">
    <span>₵30 X 2 night</span>
    <span className='fw-bold'>₵60</span>
  </div>
  <div className="d-flex align-items-center justify-content-between">
    <span>Instant discount</span>
    <span className='fw-bold'>- ₵4</span>
  </div>
</div>
<div className="details-block mb-3">
  <span className='head-span'>Car Rental</span>
  <div className="divider my-1 mb-2"></div>
  <div className="d-flex align-items-center justify-content-between mb-2">
    <span>₵10 X 3 days  BMW car rental</span>
    <span className='fw-bold'>₵30</span>
  </div>  
</div>
<div className="details-block mb-3">
  <span className='head-span'>Cooking Experience</span>
  <div className="divider my-1 mb-2"></div>
  <div className="d-flex align-items-center justify-content-between mb-2">
    <span>₵3 X 2 days cooking lesson </span>
    <span className='fw-bold'>₵6</span>
  </div>  
</div>
<div className="details-block mb-3">
  <span className='head-span'>Tour Experience</span>
  <div className="divider my-1 mb-2"></div>
  <div className="d-flex align-items-center justify-content-between mb-2">
    <span>₵100 X 2 days city tour guide </span>
    <span className='fw-bold'>₵200</span>
  </div>  
</div>
<div className="details-block mb-0 mt-3">
  <div className="d-flex align-items-center justify-content-between mb-2">
    <span>Taxes </span>
    <span className='fw-bold'>₵10</span>
  </div> 
  <div className="divider my-0  "></div> 
  <div className="d-flex align-items-center justify-content-between mb-0">
    <span className='fw-bold'>Total Payable (CEDI) </span>
    <span className='fw-bold'>₵302</span>
  </div>  
  <div className="d-flex align-items-center justify-content-between  advance-paid-block">
    <span >Paid Advance </span>
    <span className='fw-bold'>₵100</span>
  </div>
  <Link href="" className='btn btn-primary w-100'>Settle Payment <span>(₵502)</span> </Link>  
</div>
</div>
    </div>
   </div>
  )
}

export default PriceDetails