"use client";
import Link from 'next/link'
import Image from "next/image";
import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import Accordion from 'react-bootstrap/Accordion';

import DeliveryMart from '../../../../public/images/delivery-partner-mart.png'
import CouponsOffers from './CouponsOffers';
import BillingSummery from './BillingSummery';
import SquchmartConfirmError from './SquchmartConfirmError';

import ImageAddCircle from "../../../../public/images/icon-add-circle.svg";

const DeliveryPartner = () => {
  return (
    <div>
        <div className='booking-summary-box bg-white rounded-radius mb-3'>
             <div className='delivery-partner-mart d-flex align-items-center justify-content-between gap-3 mt-0 '>
                <div className='left-delivery-mart'>
                    <h5>Tip your delivery partner</h5>
                    <p>Day & night, our delivery partners bring your favorite meals. Thank them with a tip.</p>
                </div>
                <div className='right-delivery-mart'>
                    <Image src={DeliveryMart} alt="" ></Image>
                </div>
            </div>
             <div className='most-tipped-mart'>
                <ul className='d-flex align-items-center gap-2 flex-wrap'>
                    <li className='btn-tipped text-center'> ₵10 </li>
                    <li className='btn-tipped text-center position-relative most-topped'> ₵30 <span>Most Tipped</span></li>
                    <li className='btn-tipped text-center'> ₵50 </li>
                    <li className='btn-tipped text-center active-btn d-flex align-items-center justify-content-center gap-2'> Other <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.62467 1.33398C4.95134 1.33398 1.95801 4.32732 1.95801 8.00065C1.95801 11.674 4.95134 14.6673 8.62467 14.6673C12.298 14.6673 15.2913 11.674 15.2913 8.00065C15.2913 4.32732 12.298 1.33398 8.62467 1.33398ZM10.8647 9.53399C11.058 9.72732 11.058 10.0473 10.8647 10.2407C10.7647 10.3407 10.638 10.3873 10.5113 10.3873C10.3847 10.3873 10.258 10.3407 10.158 10.2407L8.62467 8.70732L7.09134 10.2407C6.99134 10.3407 6.86467 10.3873 6.73801 10.3873C6.61134 10.3873 6.48467 10.3407 6.38468 10.2407C6.19134 10.0473 6.19134 9.72732 6.38468 9.53399L7.91801 8.00065L6.38468 6.46732C6.19134 6.27398 6.19134 5.95398 6.38468 5.76065C6.57801 5.56732 6.89801 5.56732 7.09134 5.76065L8.62467 7.29398L10.158 5.76065C10.3513 5.56732 10.6713 5.56732 10.8647 5.76065C11.058 5.95398 11.058 6.27398 10.8647 6.46732L9.33134 8.00065L10.8647 9.53399Z" fill="#652669" /></svg> </li>
                </ul>
                <h4><span>₵</span> Enter Tip Amount</h4>
                <div className='checkbox-box d-flex align-items-center gap-2 pb-0'><Form.Check aria-label="option 1" /> Add this tip automatically to future orders.</div>
            </div>
        </div> 
    </div>
  )
}

export default DeliveryPartner