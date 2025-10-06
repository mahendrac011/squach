"use client";
import React from 'react'
import Image from "next/image";
import Link from 'next/link'

import { useState } from 'react';


const BillingSummery = () => {


    return (
        <div className='sec-billingbox mb-3'>
            <div className='cardwhite cardshadow'>
                <div className='card-billing p-0'>
                    <h3 className='card-billing-title'>Billing Summery</h3>
                    <ul className='d-flex flex-column list-unstyled list-billing m-0'>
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
                                Item Total
                            </div>
                            <div className='text-right'>
                                ₵ 2050
                            </div>
                        </li>
                        <li className='d-flex align-items-center justify-content-between'>
                            <div className='text-left'>
                                instant discount
                            </div>
                            <div className='text-right'>
                                -₵ 150
                            </div>
                        </li>
                        <li className='d-flex align-items-center justify-content-between'>
                            <div className='text-left'>
                                Coupon Discount
                            </div>
                            <div className='text-right'>
                                -₵ 100
                            </div>
                        </li>
                        <li className='d-flex align-items-center justify-content-between'>
                            <div className='text-left'>
                                Squch Donation
                            </div>
                            <div className='text-right'>
                                + ₵ 1
                            </div>
                        </li>
                        <li className='d-flex align-items-center justify-content-between'>
                            <div className='text-left'>
                                Tip
                            </div>
                            <div className='text-right'>
                                + ₵ 10
                            </div>
                        </li>
                        <li className='d-flex align-items-center justify-content-between border-top border-bottom py-3'>
                            <div className='text-left fw-bold'>
                                Total Amount
                            </div>
                            <div className='text-right fw-bold'>
                                ₵ 1740
                            </div>
                        </li>
                    </ul>
                </div>
              

            </div>
        </div>
    )
}

export default BillingSummery
