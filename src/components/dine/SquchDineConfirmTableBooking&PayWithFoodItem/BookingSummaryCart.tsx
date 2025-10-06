"use client";
import Link from 'next/link'
import Image from "next/image";
import React, { useState } from 'react'
import Form from 'react-bootstrap/Form';
import Accordion from 'react-bootstrap/Accordion';
import Dropdown from 'react-bootstrap/Dropdown';
import SimpleBar from "simplebar-react";
import "simplebar-react/dist/simplebar.min.css"
import BillingSummery from './BillingSummery';
import SquchmartConfirmError from './SquchmartConfirmError';

import PaymentCard from './PaymentCard'
import DeliveryInstructions from './DeliveryInstructions';
import OrderMatter from './OrderMatter';
import ExpectedDelivery from './ExpectedDelivery';
import TableBookingDetails from './TableBookingDetails';
import ViewDetailedBill from './ViewDetailedBill';
import CouponsOffers from './CouponsOffers';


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
                            <b>₵210 saved!</b> on this booking!
                        </div>
                        <div className='biggie-mart-sec'>
                            <div className='top-biggie-mart p-0 d-flex align-items-center justify-content-between gap-2'>
                                <div className='left-biggie-mart'>
                                    <h2>Jamrock Restaurant</h2>
                                    <p>21 Dr Isert St, Accra, Ghana</p>
                                </div>
                                <div className='right-biggie-mart'>
                                    <ul className='d-flex flex-wrap align-items-center justify-content-center gap-2'>
                                        <li>
                                            <Link className='btn btn-light-grey d-flex align-items-center justify-content-center gap-1' href="">
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="20" height="20" rx="10" stroke="#F6F6F6" /><path d="M17.7612 14.9317C17.7612 15.2122 17.6989 15.5005 17.5664 15.7811C17.434 16.0616 17.2625 16.3265 17.0366 16.5759C16.6547 16.9966 16.234 17.3005 15.7586 17.4953C15.2911 17.6902 14.7846 17.7914 14.2392 17.7914C13.4444 17.7914 12.595 17.6044 11.6989 17.2226C10.8028 16.8408 9.90669 16.3265 9.01838 15.6798C8.12227 15.0252 7.27292 14.3005 6.46253 13.4979C5.65994 12.6876 4.93526 11.8382 4.28851 10.9499C3.64955 10.0616 3.13526 9.17327 2.76123 8.29275C2.38721 7.40443 2.2002 6.55508 2.2002 5.74469C2.2002 5.21482 2.2937 4.70833 2.48071 4.2408C2.66773 3.76547 2.96383 3.32911 3.37682 2.9395C3.87552 2.44859 4.42097 2.20703 4.9976 2.20703C5.21578 2.20703 5.43396 2.25378 5.62877 2.34729C5.83136 2.4408 6.01059 2.58106 6.15085 2.78365L7.95864 5.33171C8.0989 5.52651 8.2002 5.70573 8.27033 5.87716C8.34046 6.0408 8.37942 6.20443 8.37942 6.35249C8.37942 6.5395 8.32487 6.72651 8.21578 6.90573C8.11448 7.08495 7.96643 7.27197 7.77942 7.45898L7.18721 8.07456C7.10149 8.16028 7.06253 8.26158 7.06253 8.38625C7.06253 8.44859 7.07033 8.50314 7.08591 8.56547C7.10929 8.62781 7.13266 8.67456 7.14825 8.72132C7.28851 8.97846 7.53007 9.31353 7.87292 9.71872C8.22357 10.1239 8.5976 10.5369 9.00279 10.9499C9.42357 11.3629 9.82877 11.7447 10.2418 12.0953C10.6469 12.4382 10.982 12.672 11.2469 12.8122C11.2859 12.8278 11.3327 12.8512 11.3872 12.8746C11.4495 12.8979 11.5119 12.9057 11.582 12.9057C11.7145 12.9057 11.8158 12.859 11.9015 12.7733L12.4937 12.1889C12.6885 11.994 12.8755 11.846 13.0547 11.7525C13.234 11.6434 13.4132 11.5889 13.608 11.5889C13.756 11.5889 13.9119 11.62 14.0833 11.6901C14.2547 11.7603 14.434 11.8616 14.6288 11.994L17.208 13.8252C17.4106 13.9655 17.5508 14.1291 17.6366 14.3239C17.7145 14.5187 17.7612 14.7135 17.7612 14.9317Z" stroke="#262626" strokeWidth="1.4026" strokeMiterlimit="10" /></svg>
                                                Call Restaurant
                                            </Link>
                                        </li>
                                        <li>
                                            <Link className='btn btn-light-grey d-flex align-items-center justify-content-center gap-1' href="">
                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6.66699 18.5998C6.43366 18.5998 6.19198 18.5415 5.97531 18.4249C5.50031 18.1749 5.20866 17.6748 5.20866 17.1415V15.9582C2.69199 15.6999 1.04199 13.8498 1.04199 11.1998V6.19987C1.04199 3.3332 2.96699 1.4082 5.83366 1.4082H14.167C17.0337 1.4082 18.9587 3.3332 18.9587 6.19987V11.1998C18.9587 14.0665 17.0337 15.9915 14.167 15.9915H11.0253L7.4753 18.3582C7.23363 18.5166 6.95033 18.5998 6.66699 18.5998ZM5.83366 2.64986C3.68366 2.64986 2.29199 4.04153 2.29199 6.19153V11.1916C2.29199 13.3416 3.68366 14.7332 5.83366 14.7332C6.17533 14.7332 6.45866 15.0166 6.45866 15.3582V17.1332C6.45866 17.2416 6.52533 17.2916 6.567 17.3166C6.60866 17.3416 6.692 17.3666 6.78367 17.3082L10.492 14.8416C10.592 14.7749 10.717 14.7332 10.842 14.7332H14.1753C16.3253 14.7332 17.717 13.3416 17.717 11.1916V6.19153C17.717 4.04153 16.3253 2.64986 14.1753 2.64986H5.83366Z" fill="#262626" /><path d="M9.99952 10.0918C9.65786 10.0918 9.37452 9.80846 9.37452 9.4668V9.29183C9.37452 8.32516 10.0828 7.85015 10.3495 7.66682C10.6578 7.45849 10.7578 7.31683 10.7578 7.10016C10.7578 6.68349 10.4162 6.3418 9.99952 6.3418C9.58286 6.3418 9.24121 6.68349 9.24121 7.10016C9.24121 7.44183 8.95788 7.72516 8.61621 7.72516C8.27454 7.72516 7.99121 7.44183 7.99121 7.10016C7.99121 5.99183 8.89119 5.0918 9.99952 5.0918C11.1079 5.0918 12.0078 5.99183 12.0078 7.10016C12.0078 8.05016 11.3079 8.52514 11.0495 8.70014C10.7245 8.91681 10.6245 9.0585 10.6245 9.29183V9.4668C10.6245 9.8168 10.3412 10.0918 9.99952 10.0918Z" fill="#262626" /><path d="M10 12.166C9.65 12.166 9.375 11.8827 9.375 11.541C9.375 11.1993 9.65833 10.916 10 10.916C10.3417 10.916 10.625 11.1993 10.625 11.541C10.625 11.8827 10.35 12.166 10 12.166Z" fill="#262626" /></svg>
                                                Need help
                                            </Link>
                                        </li>
                                    </ul>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='card white-card mb-24'>
                        <div className="card-single mb-24">
                            <div className="block-header mb-1">
                                <h5><strong>Number of Guest(s)</strong></h5>
                            </div>

                            <div className="guest-options">
                                <SimpleBar style={{ maxWidth: "100%", overflowX: "auto", overflowY: "hidden" }}>
                                <div className="d-flex align-items-center gap-12 py-3 p-2">
                                    <button className="guest">1</button>
                                    <button className="guest active">2</button>
                                    <button className="guest discount">3 <span className="wedge-box">15% OFF</span></button>
                                    <button className="guest">4</button>
                                    <button className="guest">5</button>
                                    <button className="guest">6</button>
                                    <button className="guest">7</button>
                                    <button className="guest">8</button>
                                    <button className="guest">9</button>
                                    <button className="guest">10</button>
                                    <button className="guest">11</button>
                                    <button className="guest">12</button>
                                </div>
                                </SimpleBar>
                            </div>
                        </div>

                        <div className="card-single mb-24">
                        <div className="block-header mb-1">
                            <h5><strong>When are you visiting?</strong></h5>
                        </div>
                        <div className="sec-dates">
                            <SimpleBar style={{ maxWidth: "100%", overflowX: "auto", overflowY: "hidden" }}>
                            <div className="d-flex align-items-center gap-12 py-3 p-2">
                                <button className="dates-item date active">
                                <span className="item-days d-block">Today</span>
                                <span className="item-dats-time d-block">07 Jan</span>
                                </button>
                                <button className="dates-item date">
                                <span className="item-days d-block">Wed</span>
                                <span className="item-dats-time d-block">08 Jan</span>
                                </button>
                                <button className="dates-item date">
                                <span className="item-days d-block">Thu</span>
                                <span className="item-dats-time d-block">09 Jan</span>
                                </button>
                                <button className="dates-item date">
                                <span className="item-days d-block">Fri</span>
                                <span className="item-dats-time d-block">10 Jan</span>
                                </button>
                                <button className="dates-item date">
                                <span className="item-days d-block">Sat</span>
                                <span className="item-dats-time d-block">11 Jan</span>
                                </button>
                                <button className="dates-item date">
                                <span className="item-days d-block">Sun</span>
                                <span className="item-dats-time d-block">12 Jan</span>
                                </button>
                                <button className="dates-item date">
                                <span className="item-days d-block">Mon</span>
                                <span className="item-dats-time d-block">13 Jan</span>
                                </button>
                                <button className="dates-item date">
                                <span className="item-days d-block">Thu</span>
                                <span className="item-dats-time d-block">14 Jan</span>
                                </button>
                                <button className="dates-item date">
                                <span className="item-days d-block">Wed</span>
                                <span className="item-dats-time d-block">15 Jan</span>
                                </button>
                            </div>
                            </SimpleBar>
                        </div>
                        </div>

                        <div className="card-single">
                        <div className="block-header">
                            <h5><strong>Select the time of day to see the offers</strong></h5>
                        </div>
                        <div className="row">
                            <div className="col-md-12 mb-24">
                            <div className="dropdown-card">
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
                                        <span className="d-block ttl-bottom">02:00 PM to 05:00 PM</span>
                                    </span>
                                    </span>
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                    <ul className="list-unstyled time-slot d-flex flex-wrap m-0">
                                    <li className="col-6">
                                        <Link href="">12:00 PM to 02:00 PM</Link>
                                    </li>
                                    <li className="col-6">
                                        <Link href="">12:30 PM to 02:30 PM</Link>
                                    </li>
                                    <li className="col-6">
                                        <Link href="">01:00 PM to 03:00 PM</Link>
                                    </li>
                                    <li className="col-6">
                                        <Link href="">01:30 PM to 03:30 PM</Link>
                                    </li>
                                    <li className="col-6">
                                        <Link href="">02:00 PM to 04:00 PM</Link>
                                    </li>
                                    </ul>
                                </Dropdown.Menu>
                                </Dropdown>
                            </div>
                            </div>
                            <div className="col-md-12 mb-24">
                            <div className="dropdown-card">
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
                                    <li className="col-6">
                                        <Link href="">12:00 PM to 02:00 PM</Link>
                                    </li>
                                    <li className="col-6">
                                        <Link href="">12:30 PM to 02:30 PM</Link>
                                    </li>
                                    <li className="col-6">
                                        <Link href="">01:00 PM to 03:00 PM</Link>
                                    </li>
                                    <li className="col-6">
                                        <Link href="">01:30 PM to 03:30 PM</Link>
                                    </li>
                                    <li className="col-6">
                                        <Link href="">02:00 PM to 04:00 PM</Link>
                                    </li>
                                    </ul>
                                </Dropdown.Menu>
                                </Dropdown>
                            </div>
                            </div>
                        </div>
                        </div>

                        <div className="card-single mb-24">
                        <div className="block-header">
                            <h5><strong>Select your table type</strong></h5>
                        </div>
                        <div className="row">
                            <div className="col-md-12">
                            <div className="dropdown-card">
                                <Dropdown align={'start'}>
                                <Dropdown.Toggle variant="light">
                                    <span className="d-flex align-items-center">
                                    <span className="icon">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M6 20L7.5 16.25C7.65 15.8667 7.89167 15.5623 8.225 15.337C8.55833 15.1117 8.93333 14.9993 9.35 15H11V10.975C8.45 10.8917 6.31233 10.5167 4.587 9.85C2.86167 9.18333 1.99933 8.4 2 7.5C2 6.53333 2.975 5.70833 4.925 5.025C6.875 4.34167 9.23333 4 12 4C14.7833 4 17.146 4.34167 19.088 5.025C21.03 5.70833 22.0007 6.53333 22 7.5C22 8.4 21.1373 9.18333 19.412 9.85C17.6867 10.5167 15.5493 10.8917 13 10.975V15H14.65C15.05 15 15.421 15.1127 15.763 15.338C16.105 15.5633 16.3507 15.8673 16.5 16.25L18 20H16L14.8 17H9.2L8 20H6ZM12 9C13.6167 9 15.1417 8.85833 16.575 8.575C18.0083 8.29167 19.0583 7.93333 19.725 7.5C19.0583 7.06667 18.0083 6.70833 16.575 6.425C15.1417 6.14167 13.6167 6 12 6C10.3833 6 8.85833 6.14167 7.425 6.425C5.99167 6.70833 4.94167 7.06667 4.275 7.5C4.94167 7.93333 5.99167 8.29167 7.425 8.575C8.85833 8.85833 10.3833 9 12 9Z" fill="#6D6D6D" />
                                        </svg>
                                    </span>
                                    <span className="flex-grow-1 text-left">
                                        <span className="d-block ttl-top m-0">lawn table</span>
                                    </span>
                                    </span>
                                </Dropdown.Toggle>
                                <Dropdown.Menu>
                                    <ul className="list-unstyled time-slot d-flex flex-wrap m-0">
                                    <li className="col-6">
                                        <Link href="">Lawn Table</Link>
                                    </li>
                                    <li className="col-6">
                                        <Link href="">Pool Slide Table</Link>
                                    </li>
                                    <li className="col-6">
                                        <Link href="">Rooftop Table</Link>
                                    </li>
                                    </ul>
                                </Dropdown.Menu>
                                </Dropdown>
                            </div>
                            </div>
                        </div>
                        </div>
                    </div>
                    <div className='booking-summary-box bg-white rounded-radius'>
                        <div className="cardwhite cardshadow mb-24 order-food-card border">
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
                        <div className='accordion-bigger-mart mt-0'>
                            <Accordion defaultActiveKey="0">
                                <Accordion.Item eventKey="0">
                                    <Accordion.Body className='p-0'>
                                        <div className='add-more-counter'>
                                             <div className='d-flex justify-content-between align-items-center mb-3'>
                                                <h5 className='mb-0'>Food Items (4)</h5>
                                                <button className='btn-border btn d-flex'><svg width="19" height="18" viewBox="0 0 19 18" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M13.9727 9.5625H4.97266C4.66516 9.5625 4.41016 9.3075 4.41016 9C4.41016 8.6925 4.66516 8.4375 4.97266 8.4375H13.9727C14.2802 8.4375 14.5352 8.6925 14.5352 9C14.5352 9.3075 14.2802 9.5625 13.9727 9.5625Z" fill="#652669"/>
<path d="M9.47266 14.0625C9.16516 14.0625 8.91016 13.8075 8.91016 13.5V4.5C8.91016 4.1925 9.16516 3.9375 9.47266 3.9375C9.78016 3.9375 10.0352 4.1925 10.0352 4.5V13.5C10.0352 13.8075 9.78016 14.0625 9.47266 14.0625Z" fill="#652669"/>
</svg>
 Add Items</button>
                                             </div>
                                            <div className="bed-rooms d-flex justify-content-between align-items-center">
                                                <div className="head-text d-flex align-items-center gap-1">
                                                    <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.478947" y="0.978947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895" /><circle cx="7.00036" cy="7.49938" r="3.31579" fill="#20A66A" /></svg>
                                                    <h5>Green Peas (500 gms)</h5>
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
                                                    <h5>Hybrid tomato (1 kg)</h5>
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
                                                    <h5>Potato (500 gms)</h5>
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
                                            <div className="bed-rooms d-flex justify-content-between align-items-center">
                                                <div className="head-text d-flex align-items-center gap-1">
                                                    <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.478947" y="0.978947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895" /><circle cx="7.00036" cy="7.49938" r="3.31579" fill="#20A66A" /></svg>
                                                    <h5>Onion (500gms)</h5>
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
                    <TableBookingDetails />
                    <BillingSummery />
                    <OrderMatter/>
                    <ExpectedDelivery/>
                    <ViewDetailedBill   />
                </div>
            </div>
        </div>
    )
}

export default BookingSummaryCart