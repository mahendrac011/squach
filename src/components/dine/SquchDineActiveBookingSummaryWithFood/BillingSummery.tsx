"use client";
import React from 'react'
import Image from "next/image";
import Link from 'next/link'

import { useState } from 'react';


const BillingSummery = () => {


    return (
        <div className='sec-billingbox mb-3'>
            <div className='cardwhite cardshadow'>
                <div className='card-billing p-0 dine-bill-summary-card'>
                    <h3 className='card-billing-title'>Billing Summery</h3>
                    <ul className='d-flex flex-column list-unstyled list-billing m-0 '>
                        <li className='d-flex align-items-center justify-content-between'>
                            <div className='text-left'>
                                Payment Mode
                            </div>
                            <div className='text-right'>
                                Card
                            </div>
                        </li>
                        <li className='d-flex align-items-center justify-content-between'>
                            <div className='text-left'>
                                Food Item Total
                            </div>
                            <div className='text-right'>
                               ₵760.00
                            </div>
                        </li>
                        <li className='d-flex align-items-center justify-content-between'>
                            <div className='text-left'>
                                Table Booking * 2 Guest
                            </div>
                            <div className='text-right'>
                               ₵00.00
                            </div>
                        </li>
                         <li className='d-flex align-items-center justify-content-between'>
                            <div className='text-left'>
                                Instant Discount
                            </div>
                            <div className='text-right'>
                               ₵10.00
                            </div>
                        </li>
                        <li className='d-flex align-items-center justify-content-between'>
                            <div className='text-left'>
                                Coupon Discount
                            </div>
                            <div className='text-right'>
                               ₵60.00
                            </div>
                        </li>
                        
                        <li className='d-flex align-items-center justify-content-between border-top border-bottom py-3'>
                            <div className='text-left fw-bold'>
                                Total Paid Amount
                            </div>
                            <div className='text-right fw-bold'>
                                ₵60.00
                            </div>
                        </li>
                        
                    </ul>
                    <div className='booking-details-green mb-16 justify-content-center'>
                        
                    🥳  You saved ₵210 on this booking
                    </div>
                </div>
              

            </div>
        </div>
    )
}

export default BillingSummery
