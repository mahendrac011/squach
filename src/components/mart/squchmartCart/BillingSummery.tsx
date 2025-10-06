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
        <div className='sec-billingbox'>
            <div className='cardwhite cardshadow'>
                <div className='card-billing'>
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
                                Total Paid
                            </div>
                            <div className='text-right fw-bold'>
                                ₵ 1750
                            </div>
                        </li>
                    </ul>

                    <button className='btn btn-view-bill' onClick={() => setShowBillSummeryModal(true)}>View Detailed Bill</button>

                </div>
                <div className='summary-container'>
                    <div className="summary-item">
                        <Link href="javascript:void(0)" onClick={() => setShowDeliveryTime(true)}>
                            <span className='d-flex align-items-center'>
                                <span className="summary-icon">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M10 6.66602V10.8327" stroke="#E8B6F1" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M9.99967 18.3333C5.97467 18.3333 2.70801 15.0667 2.70801 11.0417C2.70801 7.01667 5.97467 3.75 9.99967 3.75C14.0247 3.75 17.2913 7.01667 17.2913 11.0417" stroke="#454545" strokeWidth="1.25" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M7.5 1.66602H12.5" stroke="#E8B6F1" strokeWidth="1.25" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                        <path d="M12.417 15.4175V14.4508C12.417 13.2591 13.267 12.7675 14.3003 13.3675L15.1337 13.8508L15.967 14.3341C17.0003 14.9341 17.0003 15.9091 15.967 16.5091L15.1337 16.9925L14.3003 17.4758C13.267 18.0758 12.417 17.5841 12.417 16.3925V15.4175Z" stroke="#E8B6F1" strokeWidth="1.25" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                                    </svg>
                                </span>
                                <span className="text flex-grow-1">Delivery in 30 mins</span>
                                <span className="arrow ms-auto"><i className="bi bi-chevron-right"></i></span>
                            </span>
                        </Link>
                    </div>
                    <div className="summary-item">
                        <Link href="">
                            <span className='d-flex align-items-center'>
                                <span className="summary-icon">
                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M15.8807 16.7469C15.7806 16.8601 15.666 16.9077 15.525 16.9077C15.2581 16.9077 14.8283 16.7202 14.2799 16.132C13.4193 15.2084 12.0641 15.284 11.3087 16.2905C11.3086 16.2906 11.3084 16.2908 11.3083 16.291L10.4673 17.4069L10.4673 17.4069L10.4652 17.4097C10.1988 17.7693 9.87453 17.916 9.58333 17.916C9.29214 17.916 8.96789 17.7693 8.70146 17.4097L8.70148 17.4097L8.6991 17.4065L7.85044 16.2832C7.85021 16.2829 7.84999 16.2826 7.84977 16.2823C7.10306 15.2843 5.76064 15.2106 4.90131 16.1171L4.89717 16.1212L4.89206 16.1263L4.88713 16.1316C4.44261 16.6076 4.0683 16.8301 3.79757 16.8922C3.57745 16.9426 3.41841 16.8928 3.28506 16.7449C3.03233 16.1912 2.91667 15.3741 2.91667 14.1327V5.86602C2.91667 4.63565 3.03028 3.8221 3.27834 3.26861C3.41 3.1116 3.56959 3.0568 3.79572 3.10787C4.06702 3.16913 4.44302 3.39153 4.88713 3.86707L4.89206 3.87235L4.89717 3.87745L4.9013 3.88158C5.76063 4.78807 7.10305 4.71444 7.84977 3.71635C7.84999 3.71605 7.85021 3.71575 7.85044 3.71545L8.6991 2.59219L8.69911 2.5922L8.70146 2.58903C8.96789 2.22936 9.29214 2.08268 9.58333 2.08268C9.87452 2.08268 10.1988 2.22936 10.4652 2.58903L10.4652 2.58904L10.4673 2.5918L11.3083 3.70768C11.3084 3.70785 11.3086 3.70802 11.3087 3.70819C12.064 4.71471 13.4192 4.79029 14.2798 3.86684L15.8807 16.7469ZM15.8807 16.7469C16.1341 16.1931 16.25 15.3756 16.25 14.1327V5.86602C16.25 4.63598 16.1364 3.82254 15.8885 3.26906C15.7815 3.14259 15.6621 3.09102 15.525 3.09102C15.2581 3.09102 14.8283 3.27853 14.2799 3.86673L15.8807 16.7469ZM3.33333 3.05768C3.33333 3.05339 3.33388 3.05876 3.33333 3.07099V3.05768ZM15.8333 3.05768V3.07099C15.8328 3.05876 15.8333 3.05339 15.8333 3.05768Z" stroke="#454545" strokeWidth="0.833333" />
                                        <path d="M13.3337 9.16602H6.66699C6.32533 9.16602 6.04199 8.88268 6.04199 8.54102C6.04199 8.19935 6.32533 7.91602 6.66699 7.91602H13.3337C13.6753 7.91602 13.9587 8.19935 13.9587 8.54102C13.9587 8.88268 13.6753 9.16602 13.3337 9.16602Z" fill="#454545" />
                                        <path d="M11.667 12.084H6.66699C6.32533 12.084 6.04199 11.8007 6.04199 11.459C6.04199 11.1173 6.32533 10.834 6.66699 10.834H11.667C12.0087 10.834 12.292 11.1173 12.292 11.459C12.292 11.8007 12.0087 12.084 11.667 12.084Z" fill="#454545" />
                                    </svg>

                                </span>
                                <span className="text flex-grow-1">Total Bill
                                    <span className='price-original'> ₵2548 </span>
                                    ₵2530</span>
                                <span className="arrow ms-auto"><i className="bi bi-chevron-right"></i></span>
                            </span>
                            <div className='ps-box'>
                                <div className='saved-text'>
                                    you saved ₵18
                                </div>
                                <p className='m-0 incl-changes'>Incl. taxes and changes</p>
                            </div>
                        </Link>

                    </div>
                </div>
                <button className='btn btn-primary w-100 btn-cancel-booking' onClick={() => setShowCancelBooking(true)}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M21 11.6367C21.4688 11.957 21.8867 12.3203 22.2539 12.7266C22.6211 13.1328 22.9375 13.5781 23.2031 14.0625C23.4688 14.5469 23.6641 15.0586 23.7891 15.5977C23.9141 16.1367 23.9844 16.6875 24 17.25C24 18.1797 23.8242 19.0547 23.4727 19.875C23.1211 20.6953 22.6367 21.4102 22.0195 22.0195C21.4023 22.6289 20.6875 23.1094 19.875 23.4609C19.0625 23.8125 18.1875 23.9922 17.25 24C16.5391 24 15.8516 23.8945 15.1875 23.6836C14.5234 23.4727 13.9141 23.168 13.3594 22.7695C12.8047 22.3711 12.3125 21.8945 11.8828 21.3398C11.4531 20.7852 11.1211 20.1719 10.8867 19.5H1.5V1.5H4.5V0H6V1.5H16.5V0H18V1.5H21V11.6367ZM3 3V6H19.5V3H18V4.5H16.5V3H6V4.5H4.5V3H3ZM10.5352 18C10.5117 17.7578 10.5 17.5078 10.5 17.25C10.5 16.5781 10.5938 15.9258 10.7812 15.293C10.9688 14.6602 11.2539 14.0625 11.6367 13.5H10.5V12H12V13.0078C12.3203 12.6094 12.6758 12.2578 13.0664 11.9531C13.457 11.6484 13.8789 11.3867 14.332 11.168C14.7852 10.9492 15.2578 10.7852 15.75 10.6758C16.2422 10.5664 16.7422 10.5078 17.25 10.5C18.0312 10.5 18.7812 10.6289 19.5 10.8867V7.5H3V18H10.5352ZM17.25 22.5C17.9766 22.5 18.6562 22.3633 19.2891 22.0898C19.9219 21.8164 20.4766 21.4414 20.9531 20.9648C21.4297 20.4883 21.8047 19.9336 22.0781 19.3008C22.3516 18.668 22.4922 17.9844 22.5 17.25C22.5 16.5234 22.3633 15.8438 22.0898 15.2109C21.8164 14.5781 21.4414 14.0234 20.9648 13.5469C20.4883 13.0703 19.9336 12.6953 19.3008 12.4219C18.668 12.1484 17.9844 12.0078 17.25 12C16.5234 12 15.8438 12.1367 15.2109 12.4102C14.5781 12.6836 14.0234 13.0586 13.5469 13.5352C13.0703 14.0117 12.6953 14.5664 12.4219 15.1992C12.1484 15.832 12.0078 16.5156 12 17.25C12 17.9766 12.1367 18.6562 12.4102 19.2891C12.6836 19.9219 13.0586 20.4766 13.5352 20.9531C14.0117 21.4297 14.5664 21.8047 15.1992 22.0781C15.832 22.3516 16.5156 22.4922 17.25 22.5ZM4.5 12H6V13.5H4.5V12ZM7.5 12H9V13.5H7.5V12ZM7.5 9H9V10.5H7.5V9ZM7.5 15H9V16.5H7.5V15ZM12 10.5H10.5V9H12V10.5ZM15 10.5H13.5V9H15V10.5ZM4.5 9H6V10.5H4.5V9Z" fill="#F35940" />
                        <path d="M15.45 19.5L15 19.05L16.8 17.25L15 15.45L15.45 15L17.25 16.8L19.05 15L19.5 15.45L17.7 17.25L19.5 19.05L19.05 19.5L17.25 17.7L15.45 19.5Z" fill="#F35940" />
                    </svg>
                    Cancel Booking
                </button>
                <button className='btn btn-primary w-100' onClick={() => setShowPaymentDetails(true)}>
                    Proceed to Pay
                </button>
                <WhatsAppUpdates />

                <SquchmartConfirmDeliveryTime show={showDeliveryTime} handleClose={() => setShowDeliveryTime(false)} />

                 <SquchmartBillSummeryModal show={showBillSummeryModal} handleClose={() => setShowBillSummeryModal(false)} />   

                <ModalPaymentDetails show={showPaymentDetails} handleClose={() => setShowPaymentDetails(false)} />

                <CancelBookingModal show={showCancelBooking} handleClose={() => setShowCancelBooking(false)} />

            </div>
        </div>
    )
}

export default BillingSummery
