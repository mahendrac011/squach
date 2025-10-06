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
import SquchmartBookingStatus from './SquchmartBookingStatus';
import PaymentCard from './PaymentCard'
import DeliveryInstructions from './DeliveryInstructions';
import OrderMatter from './OrderMatter';
import ExpectedDelivery from './ExpectedDelivery';


const BookingSummaryCart = () => {
    const [checkOutDate, setCheckOutDate] = useState(null);
    const [showConfirmError, setShowConfirmError] = useState(false);
    const [text, setText] = useState("");

    const handleChange = (e) => {
        if (e.target.value.length <= 200) {
            setText(e.target.value);
        }
    };
    return (
        <div className='booking-summary-cart-sec delivery-cart-sec'>
            <div className='row'>
                <div className='col-lg-8'>
                    <div className='booking-summary-box bg-white rounded-radius mb-3'>
                        <div className='top-active-box d-flex align-items-center gap-2'>
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.5262 3.26068L11.4795 5.78735C11.4729 6.13401 11.6929 6.59401 11.9729 6.80068L13.6262 8.05401C14.6862 8.85401 14.5129 9.83401 13.2462 10.234L11.0929 10.9073C10.7329 11.0207 10.3529 11.414 10.2595 11.7807L9.7462 13.7407C9.33953 15.2873 8.3262 15.4407 7.4862 14.0807L6.31286 12.1807C6.09953 11.834 5.59286 11.574 5.19286 11.594L2.9662 11.7073C1.37286 11.7873 0.919529 10.8673 1.95953 9.65401L3.27953 8.12068C3.5262 7.83401 3.63953 7.30068 3.5262 6.94068L2.8462 4.78068C2.45286 3.51401 3.15953 2.81401 4.41953 3.22735L6.3862 3.87401C6.71953 3.98068 7.21953 3.90735 7.49953 3.70068L9.55286 2.22068C10.6662 1.42735 11.5529 1.89401 11.5262 3.26068Z" fill="#20A66A" /><path d="M14.2935 14.1474L12.2735 12.1274C12.0802 11.9341 11.7602 11.9341 11.5669 12.1274C11.3735 12.3208 11.3735 12.6408 11.5669 12.8341L13.5869 14.8541C13.6869 14.9541 13.8135 15.0008 13.9402 15.0008C14.0669 15.0008 14.1935 14.9541 14.2935 14.8541C14.4869 14.6608 14.4869 14.3408 14.2935 14.1474Z" fill="#20A66A" /></svg>
                            <b> ₵100 saved!</b> on this order!
                        </div>
                        <div className='biggie-mart-sec'>
                            <div className='top-biggie-mart p-0 d-flex align-items-center justify-content-between gap-2'>
                                <div className='left-biggie-mart'>
                                    <h2>Ubuntu Emporium</h2>
                                    <p>21 Dr Isert St, Accra, Ghana</p>
                                </div>
                            </div>
                        </div>
                    </div>
             
                    <SquchmartBookingStatus/>
                   
                    <div className='booking-summary-box bg-white rounded-radius'>
                        <div className='accordion-bigger-mart mt-0'>
                            <Accordion defaultActiveKey="0">
                                <Accordion.Item eventKey="0">
                                    <Accordion.Body className='p-0'>
                                        <div className='add-more-counter'>
                                             <div className='d-flex justify-content-between align-items-center mb-3'>
                                                <h5 className='mb-0'>Your Selections</h5>
                                                <button className='btn-border btn d-flex'><svg width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.9727 9.5625H4.97266C4.66516 9.5625 4.41016 9.3075 4.41016 9C4.41016 8.6925 4.66516 8.4375 4.97266 8.4375H13.9727C14.2802 8.4375 14.5352 8.6925 14.5352 9C14.5352 9.3075 14.2802 9.5625 13.9727 9.5625Z" fill="#652669"/>
<path d="M9.47266 14.0625C9.16516 14.0625 8.91016 13.8075 8.91016 13.5V4.5C8.91016 4.1925 9.16516 3.9375 9.47266 3.9375C9.78016 3.9375 10.0352 4.1925 10.0352 4.5V13.5C10.0352 13.8075 9.78016 14.0625 9.47266 14.0625Z" fill="#652669"/>
</svg>
 Add Items</button>
                                             </div>
                                            <div className="bed-rooms d-flex justify-content-between align-items-center">
                                                <div className="head-text d-flex align-items-center gap-1">
                                                    <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.478947" y="0.978947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895" /><circle cx="7.00036" cy="7.49938" r="3.31579" fill="#20A66A" /></svg>
                                                    <h5>Fried Wings -4 pcs</h5>
                                                </div>
                                                <form className="d-flex align-items-center gap-3">
                                                    <div className="add-remove-btn-box position-relative d-flex align-items-center">
                                                        <button type="button" className="remove-btn-box" >
                                                            <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.9134 18.3337C15.4967 18.3337 19.2467 14.5837 19.2467 10.0003C19.2467 5.41699 15.4967 1.66699 10.9134 1.66699C6.33008 1.66699 2.58008 5.41699 2.58008 10.0003C2.58008 14.5837 6.33008 18.3337 10.9134 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.58008 10H14.2467" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                                        </button>
                                                        <p className='m-0'>1</p>
                                                        <button type="button" className="add-btn-box" >
                                                            <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.3939 18.3337C14.9772 18.3337 18.7272 14.5837 18.7272 10.0003C18.7272 5.41699 14.9772 1.66699 10.3939 1.66699C5.81055 1.66699 2.06055 5.41699 2.06055 10.0003C2.06055 14.5837 5.81055 18.3337 10.3939 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.06055 10H13.7272" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M10.3945 13.3337V6.66699" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                                        </button>
                                                    </div>
                                                    <div className='price-box'>
                                                        <span className='old-price'>₵1</span>
                                                        <span className='new-price'>₵60</span>
                                                    </div>
                                                </form>
                                            </div>
                                            <div className="bed-rooms d-flex justify-content-between align-items-center">
                                                <div className="head-text d-flex align-items-center gap-1">
                                                    <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.478947" y="0.978947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895" /><circle cx="7.00036" cy="7.49938" r="3.31579" fill="#20A66A" /></svg>
                                                    <h5>Lemon Water</h5>
                                                </div>
                                                <form className="d-flex align-items-center gap-3">
                                                    <div className="add-remove-btn-box position-relative d-flex align-items-center">
                                                        <button type="button" className="remove-btn-box" >
                                                            <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.9134 18.3337C15.4967 18.3337 19.2467 14.5837 19.2467 10.0003C19.2467 5.41699 15.4967 1.66699 10.9134 1.66699C6.33008 1.66699 2.58008 5.41699 2.58008 10.0003C2.58008 14.5837 6.33008 18.3337 10.9134 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.58008 10H14.2467" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                                        </button>
                                                        <p className='m-0'>1</p>
                                                        <button type="button" className="add-btn-box" >
                                                            <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.3939 18.3337C14.9772 18.3337 18.7272 14.5837 18.7272 10.0003C18.7272 5.41699 14.9772 1.66699 10.3939 1.66699C5.81055 1.66699 2.06055 5.41699 2.06055 10.0003C2.06055 14.5837 5.81055 18.3337 10.3939 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.06055 10H13.7272" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M10.3945 13.3337V6.66699" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                                        </button>
                                                    </div>
                                                    <div className='price-box'>
                                                        <span className='old-price'>₵2</span>
                                                        <span className='new-price'>₵10</span>
                                                    </div>
                                                </form>
                                            </div>
                                            <div className="bed-rooms d-flex justify-content-between align-items-center">
                                                <div className="head-text d-flex align-items-center gap-1">
                                                    <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.478947" y="0.978947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895" /><circle cx="7.00036" cy="7.49938" r="3.31579" fill="#20A66A" /></svg>
                                                    <h5>Chicken Masala (full)</h5>
                                                </div>
                                                <form className="d-flex align-items-center gap-3">
                                                    <div className="add-remove-btn-box position-relative d-flex align-items-center">
                                                        <button type="button" className="remove-btn-box" >
                                                            <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.9134 18.3337C15.4967 18.3337 19.2467 14.5837 19.2467 10.0003C19.2467 5.41699 15.4967 1.66699 10.9134 1.66699C6.33008 1.66699 2.58008 5.41699 2.58008 10.0003C2.58008 14.5837 6.33008 18.3337 10.9134 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.58008 10H14.2467" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                                        </button>
                                                        <p className='m-0'>1</p>
                                                        <button type="button" className="add-btn-box" >
                                                            <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.3939 18.3337C14.9772 18.3337 18.7272 14.5837 18.7272 10.0003C18.7272 5.41699 14.9772 1.66699 10.3939 1.66699C5.81055 1.66699 2.06055 5.41699 2.06055 10.0003C2.06055 14.5837 5.81055 18.3337 10.3939 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.06055 10H13.7272" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M10.3945 13.3337V6.66699" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                                                        </button>
                                                    </div>
                                                    <div className='price-box'>
                                                        <span className='old-price'>₵4</span>
                                                        <span className='new-price'>₵20</span>
                                                    </div>
                                                </form>
                                            </div>
                                            <div className="bed-rooms  justify-content-between align-items-center mb-0">
                                                <div className="delivery-instructions"><form className="">
                                                    <div className="mb-0">
                                                        <label className="form-label">Cooking Request</label>
                                                        <textarea  placeholder="Add your cooking instructions if any"  id="exampleForm.ControlTextarea1" className="form-control"></textarea>
                                                        <span className="total-text">0/200</span></div></form></div>
                                            </div>
                                          
                                        </div>
                                    </Accordion.Body>
                                </Accordion.Item>
                            </Accordion>
                        </div>
                    </div>
                    <CouponsOffers />
                    <PaymentCard/>
                    <DeliveryInstructions/>
                </div>
                <div className='col-lg-4'>
                    <BillingSummery />
                     <OrderMatter/>
                     <ExpectedDelivery/>
                </div>
            </div>
        </div>
    )
}

export default BookingSummaryCart