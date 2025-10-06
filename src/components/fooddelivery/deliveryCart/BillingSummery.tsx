"use client";
import React from 'react'
import Image from "next/image";
import WhatsAppUpdates from './WhatsAppUpdates'
import Link from 'next/link'
import ModalPaymentDetails from './ModalPaymentDetails'
import { useState } from 'react';
import CancelBookingModal from './CancelBookingModal';
import SquchmartConfirmDeliveryTime from './SquchmartConfirmDeliveryTime';
import SquchmartBillSummeryModal from './SquchmartBillSummeryModal';

const BillingSummery = () => {

    const [show, setShow] = useState(false);
    const [showPaymentDetails, setShowPaymentDetails] = useState(false);
    const [showCancelBooking, setShowCancelBooking] = useState(false);
    const [showDeliveryTime, setShowDeliveryTime] = useState(false);

    const [showBillSummeryModal, setShowBillSummeryModal] = useState(false);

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
                                table booking * 2 Guest
                            </div>
                            <div className='text-right'>
                                -₵ 2050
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
                            <div className='text-left text-decoration-line-through'>
                                Delivery Fee
                            </div>
                            <div className='text-right text-decoration-line-through'>
                                + ₵ 1
                            </div>
                        </li>
                        <li className='d-flex align-items-center justify-content-between'>
                            <div className='text-left text-decoration-line-through'>
                                Tip
                            </div>
                            <div className='text-right text-decoration-line-through'>
                                + ₵ 10
                            </div>
                        </li>
                        <li className='d-flex align-items-center justify-content-between border-top border-bottom py-3'>
                            <div className='text-left fw-bold'>
                                Total Paid
                            </div>
                            <div className='text-right fw-bold'>
                                ₵ 1750
                            </div>
                        </li>
                    </ul>
                </div>
              
        
            

                <SquchmartConfirmDeliveryTime show={showDeliveryTime} handleClose={() => setShowDeliveryTime(false)} />

                 <SquchmartBillSummeryModal show={showBillSummeryModal} handleClose={() => setShowBillSummeryModal(false)} />   

                <ModalPaymentDetails show={showPaymentDetails} handleClose={() => setShowPaymentDetails(false)} />

                <CancelBookingModal show={showCancelBooking} handleClose={() => setShowCancelBooking(false)} />

            </div>
        </div>
    )
}

export default BillingSummery
