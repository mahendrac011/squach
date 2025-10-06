"use client";
import React from 'react'
import Image from "next/image";
import WhatsAppUpdates from './WhatsAppUpdates'
import Link from 'next/link'
import { useState } from 'react';
const TableBookingDetails = () => {


    return (
        <div className='sec-billingbox dine-table-booking-details mb-3'>
            <div className='cardwhite cardshadow'>
                <div className='card-billing p-0'>
                    <h3 className='card-billing-title'>Table booking details</h3>
                       <div className='review-card-addess'>
                            <div className='row'>
                                <div className='col-4 mt-0'>
                                    <div className='filed-wedge-box'>
                                        <h3 className='ttl-wedge'>Today</h3>
                                        <p>07 Jan 2025</p>
                                    </div>
                                </div>
                                <div className='col-4 mt-0'>
                                    <div className='filed-wedge-box'>
                                        <h3 className='ttl-wedge'>Dinner</h3>
                                        <p>09:00 PM</p>
                                    </div>
                                </div>
                                <div className='col-4 mt-0'>
                                    <div className='filed-wedge-box'>
                                        <h3 className='ttl-wedge'>For 2</h3>
                                        <p>Guests</p>
                                    </div>
                                </div>
                                <div className='col-6 col-md-6'>
                                    <div className='filed-wedge-box'>
                                        <h3 className='ttl-wedge'>Jamrock Restaurant</h3>
                                        <p>Accra, Ghana</p>
                                    </div>
                                </div>
                                <div className='col-6 col-md-6'>
                                    <div className='filed-wedge-box'>
                                        <h3 className='ttl-wedge'>Table Preference</h3>
                                        <p>Lawn Side Table</p>
                                    </div>
                                </div>                                
                            </div>
                        </div>
                </div>
               

            </div>
        </div>
    )
}

export default TableBookingDetails
