"use client";
import Image from "next/image";
import Link from 'next/link';
import React from 'react'
import SimpleBar from "simplebar-react";
import "simplebar-react/dist/simplebar.min.css"
import Accordion from 'react-bootstrap/Accordion';
import Dropdown from 'react-bootstrap/Dropdown';
import HostImg from '../../../../public/images/host-author-img.png'
import ExpectedDelivery from "./ExpectedDelivery";

const RightBookingDetails = () => {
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

            <div className="cardwhite cardshadow mb-24">

            
            <div className='booking-summary-box bg-transparent rounded-radius'>
                        
                        <div className='accordion-bigger-mart mt-0'>
                            <Accordion defaultActiveKey="0">
                                <Accordion.Item eventKey="0">
                                    <Accordion.Body className='p-0'>
                                        <div className='add-more-counter'>
                                             <div className='d-flex justify-content-between align-items-center mb-3'>
                                                <h5 className='mb-0'>Food Items (4)</h5>
                                                <button className='btn-border btn d-flex'><svg width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.9727 9.5625H4.97266C4.66516 9.5625 4.41016 9.3075 4.41016 9C4.41016 8.6925 4.66516 8.4375 4.97266 8.4375H13.9727C14.2802 8.4375 14.5352 8.6925 14.5352 9C14.5352 9.3075 14.2802 9.5625 13.9727 9.5625Z" fill="#652669"/><path d="M9.47266 14.0625C9.16516 14.0625 8.91016 13.8075 8.91016 13.5V4.5C8.91016 4.1925 9.16516 3.9375 9.47266 3.9375C9.78016 3.9375 10.0352 4.1925 10.0352 4.5V13.5C10.0352 13.8075 9.78016 14.0625 9.47266 14.0625Z" fill="#652669"/></svg> Add Items</button>
                                             </div>
                                            <div className="bed-rooms d-flex justify-content-between align-items-center">
                                                <div className="head-text d-flex align-items-center gap-1">
                                                    <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.478947" y="0.978947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895" /><circle cx="7.00036" cy="7.49938" r="3.31579" fill="#20A66A" /></svg>
                                                    <h5>Green Peas (500 gms)</h5>
                                                </div>
                                                <form className="d-flex align-items-center gap-3">
                                                    <div className="add-remove-btn-box add-remove-btn-box-small position-relative d-flex align-items-center">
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
                                                    <h5>Hybrid tomato (1 kg)</h5>
                                                </div>
                                                <form className="d-flex align-items-center gap-3">
                                                    <div className="add-remove-btn-box add-remove-btn-box-small position-relative d-flex align-items-center">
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
                                                    <h5>Potato (500 gms)</h5>
                                                </div>
                                                <form className="d-flex align-items-center gap-3">
                                                    <div className="add-remove-btn-box add-remove-btn-box-small position-relative d-flex align-items-center">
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
                                            <div className="bed-rooms d-flex justify-content-between align-items-center">
                                                <div className="head-text d-flex align-items-center gap-1">
                                                    <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.478947" y="0.978947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895" /><circle cx="7.00036" cy="7.49938" r="3.31579" fill="#20A66A" /></svg>
                                                    <h5>Onion (500gms)</h5>
                                                </div>
                                                <form className="d-flex align-items-center gap-3">
                                                    <div className="add-remove-btn-box add-remove-btn-box-small position-relative d-flex align-items-center">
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

            </div>        

            <ExpectedDelivery />

            <div className="cardwhite cardshadow mb-24">
                <h6 className="d-flex justify-content-between mb-3">Booking Charges <strong>00.00</strong></h6>
                <button className="btn btn-primary w-100">
                    Book a Table
                </button>
            </div>
            
            
        </>
    )
}

export default RightBookingDetails