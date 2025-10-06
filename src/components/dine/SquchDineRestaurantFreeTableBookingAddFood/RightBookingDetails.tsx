"use client";
import Image from "next/image";
import Link from 'next/link';
import React, { useState } from 'react'
import SimpleBar from "simplebar-react";
import "simplebar-react/dist/simplebar.min.css"

import Dropdown from 'react-bootstrap/Dropdown';
import HostImg from '../../../../public/images/host-author-img.png'
import ExpectedDelivery from "./ExpectedDelivery";
import SquchDineFoodItemSelectionPopup from "./SquchDineFoodItemSelectionPopup";

const RightBookingDetails = () => {
    
 const [showFoodItem, setShowFoodItem] = useState(false);

    return (
        <>
            <div className="cardwhite cardshadow mb-24">
                <div className="block-header mb-16">
                    <h3 className="heading02 m-0">Your booking details</h3>
                </div>

                <div className="card-single card-guest-restaurantdetail mb-24">
                    <div className="block-header mb-0">
                        <h3 className="heading02 font-14 m-0">Number of Guest(s)</h3>
                    </div>
                    <div className="guest-options">
                        <SimpleBar style={{ maxWidth: "100%", overflowX: "auto", overflowY: "hidden" }}>
                            <div className="d-flex align-items-center justify-content-between gap-12 py-3 pb-2 p-2">
                                <button className="guest">1</button>
                                <button className="guest active">2</button>
                                <button className="guest">3</button>
                                <button className="guest">4</button>
                                <button className="guest">5</button>
                            </div>
                        </SimpleBar>
                    </div>
                </div>

                <div className="card-single card-visiting-restaurantdetail mb-16">
                    <div className="block-header mb-1">
                        <h3 className="heading02 font-14 m-0">When are you visiting?</h3>
                    </div>
                    <div className="sec-dates">
                        <SimpleBar style={{ maxWidth: "100%", overflowX: "auto", overflowY: "hidden" }}>
                            <div className="d-flex align-items-center justify-content-between gap-12 py-3 p-2">
                                <button className="dates-item date active">
                                    <span className="item-days d-block">Today</span>
                                    <span className="item-dats-time d-block">07 Jan</span>
                                </button>
                                <button className="dates-item date">
                                    <span className="item-days d-block">Wed</span>
                                    <span className="item-dats-time d-block">08 Jan</span>
                                    <span className="wedge-box">15% OFF</span>
                                </button>
                                <button className="dates-item date">
                                    <span className="item-days d-block">Thu</span>
                                    <span className="item-dats-time d-block">09 Jan</span>
                                </button>
                                <button className="dates-item date">
                                    <span className="item-days d-block">Fri</span>
                                    <span className="item-dats-time d-block">10 Jan</span>
                                </button>

                            </div>
                        </SimpleBar>
                    </div>
                </div>

                <div className="card-single">
                    <div className="block-header">
                        <h3 className="heading02 font-14 m-0">Select Time to View Offers</h3>
                    </div>
                    <div className="row">
                        <div className="col-md-12 mb-16">
                            <div className="dropdown-card dine-dropdown-lunch-dinner">
                                <Dropdown align={'start'}>
                                    <Dropdown.Toggle variant="light">
                                        <span className="d-flex">
                                            <span className="icon">
                                                <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M13.209 18C16.7988 18 19.709 15.0899 19.709 11.5C19.709 7.91015 16.7988 5 13.209 5C9.61913 5 6.70898 7.91015 6.70898 11.5C6.70898 15.0899 9.61913 18 13.209 18Z" stroke="#6D6D6D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                    <path opacity="0.4" d="M19.849 19.14L19.719 19.01M19.719 4.99L19.849 4.86L19.719 4.99ZM5.56898 19.14L5.69898 19.01L5.56898 19.14ZM12.709 2.08V2V2.08ZM12.709 22V21.92V22ZM2.78898 12H2.70898H2.78898ZM22.709 12H22.629H22.709ZM5.69898 4.99L5.56898 4.86L5.69898 4.99Z" stroke="#292D32" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>
                                            </span>
                                            <span className="flex-grow-1 text-left">
                                                <span className="d-block ttl-top">Lunch</span>
                                                <span className="d-block ttl-bottom">12:00 PM to 04:00 PM</span>
                                            </span>
                                        </span>
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <ul className="list-unstyled time-slot d-flex flex-wrap m-0">
                                            <li className="col-4">
                                                <Link href="">12:00 PM</Link>
                                            </li>
                                            <li className="col-4">
                                                <Link href="">12:30 PM</Link>
                                            </li>
                                            <li className="col-4">
                                                <Link href="">01:00 PM</Link>
                                            </li>
                                            <li className="col-4">
                                                <Link href="">01:30 PM </Link>
                                            </li>
                                            <li className="col-4">
                                                <Link href="">02:00 PM </Link>
                                            </li>
                                        </ul>
                                    </Dropdown.Menu>
                                </Dropdown>
                            </div>
                        </div>
                        <div className="col-md-12 mb-16">
                            <div className="dropdown-card  dine-dropdown-lunch-dinner">
                                <Dropdown align={'start'}>
                                    <Dropdown.Toggle variant="light">
                                        <span className="d-flex">
                                            <span className="icon">
                                                <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M2.7381 12.4209C3.0981 17.5709 7.4681 21.7609 12.6981 21.9909C16.3881 22.1509 19.6881 20.4309 21.6681 17.7209C22.4881 16.6109 22.0481 15.8709 20.6781 16.1209C20.0081 16.2409 19.3181 16.2909 18.5981 16.2609C13.7081 16.0609 9.7081 11.9709 9.6881 7.14094C9.6781 5.84094 9.9481 4.61094 10.4381 3.49094C10.9781 2.25094 10.3281 1.66094 9.0781 2.19094C5.1181 3.86094 2.4081 7.85094 2.7381 12.4209Z" stroke="#6D6D6D" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                                                </svg>

                                            </span>
                                            <span className="flex-grow-1 text-left">
                                                <span className="d-block ttl-top">Dinner</span>
                                                <span className="d-block ttl-bottom">02:00 PM to 05:00 PM</span>
                                            </span>
                                        </span>
                                    </Dropdown.Toggle>
                                    <Dropdown.Menu>
                                        <ul className="list-unstyled time-slot d-flex flex-wrap m-0">
                                            <li className="col-4">
                                                <Link href="">06:00 PM </Link>
                                            </li>
                                            <li className="col-4">
                                                <Link href="">06:30 PM </Link>
                                            </li>
                                            <li className="col-4">
                                                <Link href="">07:00 PM </Link>
                                            </li>
                                            <li className="col-4">
                                                <Link href="">07:30 PM </Link>
                                            </li>
                                            <li className="col-4">
                                                <Link href="">08:00 PM </Link>
                                            </li>
                                        </ul>
                                    </Dropdown.Menu>
                                </Dropdown>
                            </div>
                        </div>
                    </div>
                </div>
              <div className="coupons-text">
                  <p className="m-0">*Discount and coupons can be applied in the next step</p>
              </div>

            </div>
            <div className="cardwhite cardshadow mb-24 order-food-card">
                <div className="d-flex align-items-center">
                    <div className='flex-grow-1'>
                        <h3 className="heading02 m-0">Order Food</h3>
                    </div>                    
                    <div className='swithc-toggle ms-auto'>
                        <div className="form-check form-switch">
                            <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" checked />
                        </div>
                    </div>
                </div>
            </div>

            <div className="cardwhite cardshadow mb-24 p-2">
                <button className="btn btn-primary w-100 btn-dashed-border border-0 d-flex align-items-center justify-content-center"  onClick={() => setShowFoodItem(true)}>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M18 12.75H6C5.59 12.75 5.25 12.41 5.25 12C5.25 11.59 5.59 11.25 6 11.25H18C18.41 11.25 18.75 11.59 18.75 12C18.75 12.41 18.41 12.75 18 12.75Z" fill="#652669"/>
                    <path d="M12 18.75C11.59 18.75 11.25 18.41 11.25 18V6C11.25 5.59 11.59 5.25 12 5.25C12.41 5.25 12.75 5.59 12.75 6V18C12.75 18.41 12.41 18.75 12 18.75Z" fill="#652669"/>
                    </svg>
                    <span className="d-block textup ms-2">Add Items</span>
                </button>
            </div>

            <ExpectedDelivery />

            <div className="cardwhite cardshadow mb-24">
                <h6 className="d-flex justify-content-between mb-3">Booking Charges <strong>₵00.00</strong></h6>
                <button className="btn btn-primary w-100">
                    Book a Table
                </button>
            </div>
            
            <SquchDineFoodItemSelectionPopup show={showFoodItem} handleClose={() => setShowFoodItem(false)} />
        </>
    )
}

export default RightBookingDetails