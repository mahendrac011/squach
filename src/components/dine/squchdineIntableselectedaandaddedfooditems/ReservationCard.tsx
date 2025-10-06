"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useState } from 'react'

import SimpleBar from "simplebar-react";
import "simplebar-react/dist/simplebar.min.css"

import Dropdown from 'react-bootstrap/Dropdown';
import SelectOfferToProceed from "./SelectOfferToProceed";
import WhatsAppUpdates from "./WhatsAppUpdates";
import Bookingpopup from "./Bookingpopup";

import Accordion from 'react-bootstrap/Accordion';
import CouponsOffers from "./CouponsOffers";


const ReservationCard = () => {
  const [showBookingpopup, setBookingpopup] = useState(false);
  return (
    <div className='sec-reservation-card'>
      <div className="row">
        <div className="col-md-8">
          <div className="cardwhite cardshadow mb-32">
            <div className="d-md-flex align-items-center head mb-24">
              <div className="top-title">
                <h2 className="top-head-ttl">Jamrock Restaurant</h2>
                <p className="m-0">21 Dr Isert St, Accra, Ghana</p>
              </div>
              <div className="ms-auto">
                <div className="card-call-section card-call-active-details mb-md-0">
                  <ul className="d-flex m-0 justify-content-between list-unstyled">
                    <li>
                      <Link href="" className="btn">
                        <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.1128 17.0565L11.1129 17.057C11.1852 17.2741 11.2593 17.4133 11.3173 17.496C11.3845 17.4206 11.474 17.2911 11.5707 17.0842C11.5707 17.0841 11.5707 17.0841 11.5708 17.084L18.2289 2.81838L11.1128 17.0565ZM11.1128 17.0565L9.39707 11.9119L9.27803 11.555L8.92107 11.436L3.77574 9.72177C3.55812 9.64909 3.41878 9.57461 3.33617 9.51634C3.41152 9.44913 3.5413 9.3594 3.74891 9.26254L3.74895 9.26252M11.1128 17.0565L3.74895 9.26252M3.74895 9.26252L18.0163 2.60542C18.0163 2.60542 18.0163 2.60541 18.0163 2.60541M3.74895 9.26252L18.0163 2.60541M18.0163 2.60541C18.1564 2.54007 18.2706 2.499 18.3602 2.47412M18.0163 2.60541L18.3602 2.47412M18.3602 2.47412C18.3353 2.56371 18.2943 2.67791 18.2291 2.81801L18.3602 2.47412ZM11.2326 17.5728C11.2326 17.5727 11.2331 17.5725 11.234 17.572L11.2326 17.5728ZM11.3912 17.5811C11.3921 17.5817 11.3926 17.582 11.3926 17.582L11.3912 17.5811ZM3.25071 9.44126C3.25073 9.44126 3.25106 9.4417 3.25162 9.44258L3.25071 9.44126ZM3.26052 9.59929C3.26009 9.60018 3.25983 9.60064 3.25981 9.60064L3.26052 9.59929ZM18.5796 2.44074C18.5796 2.44075 18.5792 2.4407 18.5783 2.44057L18.5796 2.44074ZM18.3935 2.2547C18.3935 2.25469 18.3936 2.25508 18.3937 2.25592L18.3935 2.2547Z" stroke="#262626" strokeWidth="1.505" /></svg>
                        Direction</Link>
                    </li>
                    <li>
                      <Link href="" className="btn">
                        <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <rect x="0.5" width="20" height="20" rx="10" stroke="#F6F6F6" />
                          <path d="M18.2612 14.9327C18.2612 15.2132 18.1989 15.5015 18.0664 15.782C17.934 16.0626 17.7625 16.3275 17.5366 16.5768C17.1547 16.9976 16.734 17.3015 16.2586 17.4963C15.7911 17.6911 15.2846 17.7924 14.7392 17.7924C13.9444 17.7924 13.095 17.6054 12.1989 17.2236C11.3028 16.8418 10.4067 16.3275 9.51838 15.6807C8.62227 15.0262 7.77292 14.3015 6.96253 13.4989C6.15994 12.6885 5.43526 11.8392 4.78851 10.9509C4.14955 10.0626 3.63526 9.17424 3.26123 8.29372C2.88721 7.40541 2.7002 6.55606 2.7002 5.74567C2.7002 5.2158 2.7937 4.70931 2.98071 4.24177C3.16773 3.76645 3.46383 3.33009 3.87682 2.94048C4.37552 2.44957 4.92097 2.20801 5.4976 2.20801C5.71578 2.20801 5.93396 2.25476 6.12877 2.34827C6.33136 2.44177 6.51059 2.58203 6.65085 2.78463L8.45864 5.33268C8.5989 5.52749 8.7002 5.70671 8.77033 5.87814C8.84046 6.04177 8.87942 6.20541 8.87942 6.35346C8.87942 6.54048 8.82487 6.72749 8.71578 6.90671C8.61448 7.08593 8.46643 7.27294 8.27942 7.45996L7.68721 8.07554C7.60149 8.16126 7.56253 8.26255 7.56253 8.38723C7.56253 8.44957 7.57033 8.50411 7.58591 8.56645C7.60929 8.62879 7.63266 8.67554 7.64825 8.72229C7.78851 8.97944 8.03007 9.3145 8.37292 9.7197C8.72357 10.1249 9.0976 10.5379 9.50279 10.9509C9.92357 11.3639 10.3288 11.7457 10.7418 12.0963C11.1469 12.4392 11.482 12.6729 11.7469 12.8132C11.7859 12.8288 11.8327 12.8522 11.8872 12.8755C11.9495 12.8989 12.0119 12.9067 12.082 12.9067C12.2145 12.9067 12.3158 12.86 12.4015 12.7742L12.9937 12.1898C13.1885 11.995 13.3755 11.847 13.5547 11.7535C13.734 11.6444 13.9132 11.5898 14.108 11.5898C14.256 11.5898 14.4119 11.621 14.5833 11.6911C14.7547 11.7613 14.934 11.8626 15.1288 11.995L17.708 13.8262C17.9106 13.9665 18.0508 14.1301 18.1366 14.3249C18.2145 14.5197 18.2612 14.7145 18.2612 14.9327Z" stroke="#262626" strokeWidth="1.4026" strokeMiterlimit="10" />
                        </svg>
                        Call hotel</Link>
                    </li>
                    <li>
                      <Link href="" className="btn">
                        <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M7.16699 18.5998C6.93366 18.5998 6.69198 18.5415 6.47531 18.4249C6.00031 18.1749 5.70866 17.6748 5.70866 17.1415V15.9582C3.19199 15.6999 1.54199 13.8498 1.54199 11.1998V6.19987C1.54199 3.3332 3.46699 1.4082 6.33366 1.4082H14.667C17.5337 1.4082 19.4587 3.3332 19.4587 6.19987V11.1998C19.4587 14.0665 17.5337 15.9915 14.667 15.9915H11.5253L7.9753 18.3582C7.73363 18.5166 7.45033 18.5998 7.16699 18.5998ZM6.33366 2.64986C4.18366 2.64986 2.79199 4.04153 2.79199 6.19153V11.1916C2.79199 13.3416 4.18366 14.7332 6.33366 14.7332C6.67533 14.7332 6.95866 15.0166 6.95866 15.3582V17.1332C6.95866 17.2416 7.02533 17.2916 7.067 17.3166C7.10866 17.3416 7.192 17.3666 7.28367 17.3082L10.992 14.8416C11.092 14.7749 11.217 14.7332 11.342 14.7332H14.6753C16.8253 14.7332 18.217 13.3416 18.217 11.1916V6.19153C18.217 4.04153 16.8253 2.64986 14.6753 2.64986H6.33366Z" fill="#262626" />
                          <path d="M10.4995 10.0918C10.1579 10.0918 9.87452 9.80846 9.87452 9.4668V9.29183C9.87452 8.32516 10.5828 7.85015 10.8495 7.66682C11.1578 7.45849 11.2578 7.31683 11.2578 7.10016C11.2578 6.68349 10.9162 6.3418 10.4995 6.3418C10.0829 6.3418 9.74121 6.68349 9.74121 7.10016C9.74121 7.44183 9.45788 7.72516 9.11621 7.72516C8.77454 7.72516 8.49121 7.44183 8.49121 7.10016C8.49121 5.99183 9.39119 5.0918 10.4995 5.0918C11.6079 5.0918 12.5078 5.99183 12.5078 7.10016C12.5078 8.05016 11.8079 8.52514 11.5495 8.70014C11.2245 8.91681 11.1245 9.0585 11.1245 9.29183V9.4668C11.1245 9.8168 10.8412 10.0918 10.4995 10.0918Z" fill="#262626" />
                          <path d="M10.5 12.167C10.15 12.167 9.875 11.8837 9.875 11.542C9.875 11.2003 10.1583 10.917 10.5 10.917C10.8417 10.917 11.125 11.2003 11.125 11.542C11.125 11.8837 10.85 12.167 10.5 12.167Z" fill="#262626" />
                        </svg>

                        Call hotel</Link>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="card-single mb-24">
              <div className="block-header mb-1">
                <h3 className="heading02 font-14 m-0">Number of Guest(s)</h3>
              </div>

              <div className="guest-options mb-24">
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
                <h3 className="heading02 font-14 m-0">When are you visiting?</h3>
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
                <h3 className="heading02 font-14 m-0">Select the time of day to see the offers</h3>
              </div>
              <div className="row">
                <div className="col-md-6 mb-24">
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
                <div className="col-md-6 mb-24">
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
                <h3 className="heading02 font-14 m-0">Select your table type</h3>
              </div>
              <div className="row">
                <div className="col-md-6">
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

            <div className='accordion-bigger-mart dine-card-accordion'>
              <Accordion defaultActiveKey="0">
                <Accordion.Item eventKey="0">
                  <Accordion.Header>Ordered Food</Accordion.Header>
                  <Accordion.Body>
                    <div className='add-more-counter'>
                      <div className="bed-rooms d-flex justify-content-between align-items-center">
                        <div className="head-text d-flex align-items-center gap-1">
                          <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.478947" y="0.978947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895" /><circle cx="7.00036" cy="7.49938" r="3.31579" fill="#20A66A" /></svg>
                          <h5>Lemon water</h5>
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
                          <h5>Lemon Ice Tea</h5>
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
                          <h5>Butter Paneer (250 gms)</h5>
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
                          <h5>Mix Fruit Juice</h5>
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
                            <span className='old-price'>₵6</span>
                            <span className='new-price'>₵40</span>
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
                            <span className='old-price'>₵7</span>
                            <span className='new-price'>₵33</span>
                          </div>
                        </form>
                      </div>
                      <div className="bed-rooms d-flex justify-content-between align-items-center">
                        <div className="head-text">
                          <div className=' d-flex align-items-center gap-1'>
                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.478947" y="0.978947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895" /><circle cx="7.00036" cy="7.49938" r="3.31579" fill="#20A66A" /></svg>
                            <h5>Curd Rice</h5>
                          </div>
                          <div className='d-flex align-items-center gap-2'>
                            <p className='mb-0'>Customize </p>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.3337 6.66667L8.00033 10L4.66699 6.66667" stroke="#838383" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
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
                            <span className='old-price'>₵8</span>
                            <span className='new-price'>₵20</span>
                          </div>
                        </form>
                      </div>
                      <div className='add-more-button-box text-center mt-4'>
                        <div className="d-flex gap-12 align-items-center">
                          <Link className='btn-border flex-grow-1 btn d-flex align-items-center gap-2 justify-content-center' href="">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M9.94355 2.70041L3.78605 9.21791C3.55355 9.46541 3.32855 9.95291 3.28355 10.2904L3.00605 12.7204C2.90855 13.5979 3.53855 14.1979 4.40855 14.0479L6.82355 13.6354C7.16105 13.5754 7.63355 13.3279 7.86605 13.0729L14.0235 6.55541C15.0885 5.43041 15.5685 4.14791 13.911 2.58041C12.261 1.02791 11.0085 1.57541 9.94355 2.70041Z" stroke="#652669" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M8.91797 3.78711C9.24047 5.85711 10.9205 7.43961 13.0055 7.64961" stroke="#652669" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M2.25 16.5H15.75" stroke="#652669" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>

                            Cooking requests
                          </Link>
                          <Link className='btn-border flex-grow-1 btn d-flex align-items-center gap-2 justify-content-center' href="">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 9.5625H4.5C4.1925 9.5625 3.9375 9.3075 3.9375 9C3.9375 8.6925 4.1925 8.4375 4.5 8.4375H13.5C13.8075 8.4375 14.0625 8.6925 14.0625 9C14.0625 9.3075 13.8075 9.5625 13.5 9.5625Z" fill="#652669" /><path d="M9 14.0625C8.6925 14.0625 8.4375 13.8075 8.4375 13.5V4.5C8.4375 4.1925 8.6925 3.9375 9 3.9375C9.3075 3.9375 9.5625 4.1925 9.5625 4.5V13.5C9.5625 13.8075 9.3075 14.0625 9 14.0625Z" fill="#652669" /></svg>
                            Add more items
                          </Link>
                        </div>
                      </div>
                    </div>
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </div>

          </div>
        </div>
        <div className="col-md-4">
          <CouponsOffers />
          <SelectOfferToProceed />

          <div className="cardwhite cardshadow mb-24">
            <div className="block-header">
              <h3 className="heading02 font-14 m-0">Your booking details</h3>
            </div>

            <div className="card-booking-details-box mb-16">
              <ul className="list-unstyled m-0">
                <li>
                  <div className="d-flex align-items-center">
                    <div className="icn">
                      <svg width="16" height="17" viewBox="0 0 16 17" fill="none">
                        <path d="M1.33398 8.49935C1.33398 5.98535 1.33398 4.72802 2.11532 3.94735C2.89665 3.16668 4.15332 3.16602 6.66732 3.16602H9.33398C11.848 3.16602 13.1053 3.16602 13.886 3.94735C14.6666 4.72868 14.6673 5.98535 14.6673 8.49935V9.83268C14.6673 12.3467 14.6673 13.604 13.886 14.3847C13.1046 15.1653 11.848 15.166 9.33398 15.166H6.66732C4.15332 15.166 2.89598 15.166 2.11532 14.3847C1.33465 13.6033 1.33398 12.3467 1.33398 9.83268V8.49935Z" stroke="#5D5D5D" />
                        <path d="M4.66797 3.16602V2.16602M11.3346 3.16602V2.16602M1.66797 6.49935H14.3346" stroke="#5D5D5D" strokeLinecap="round" />
                        <path d="M12 11.8333C12 12.0101 11.9298 12.1797 11.8047 12.3047C11.6797 12.4298 11.5101 12.5 11.3333 12.5C11.1565 12.5 10.987 12.4298 10.8619 12.3047C10.7369 12.1797 10.6667 12.0101 10.6667 11.8333C10.6667 11.6565 10.7369 11.487 10.8619 11.3619C10.987 11.2369 11.1565 11.1667 11.3333 11.1667C11.5101 11.1667 11.6797 11.2369 11.8047 11.3619C11.9298 11.487 12 11.6565 12 11.8333ZM12 9.16667C12 9.34348 11.9298 9.51305 11.8047 9.63807C11.6797 9.7631 11.5101 9.83333 11.3333 9.83333C11.1565 9.83333 10.987 9.7631 10.8619 9.63807C10.7369 9.51305 10.6667 9.34348 10.6667 9.16667C10.6667 8.98986 10.7369 8.82029 10.8619 8.69526C10.987 8.57024 11.1565 8.5 11.3333 8.5C11.5101 8.5 11.6797 8.57024 11.8047 8.69526C11.9298 8.82029 12 8.98986 12 9.16667ZM8.66667 11.8333C8.66667 12.0101 8.59643 12.1797 8.4714 12.3047C8.34638 12.4298 8.17681 12.5 8 12.5C7.82319 12.5 7.65362 12.4298 7.5286 12.3047C7.40357 12.1797 7.33333 12.0101 7.33333 11.8333C7.33333 11.6565 7.40357 11.487 7.5286 11.3619C7.65362 11.2369 7.82319 11.1667 8 11.1667C8.17681 11.1667 8.34638 11.2369 8.4714 11.3619C8.59643 11.487 8.66667 11.6565 8.66667 11.8333ZM8.66667 9.16667C8.66667 9.34348 8.59643 9.51305 8.4714 9.63807C8.34638 9.7631 8.17681 9.83333 8 9.83333C7.82319 9.83333 7.65362 9.7631 7.5286 9.63807C7.40357 9.51305 7.33333 9.34348 7.33333 9.16667C7.33333 8.98986 7.40357 8.82029 7.5286 8.69526C7.65362 8.57024 7.82319 8.5 8 8.5C8.17681 8.5 8.34638 8.57024 8.4714 8.69526C8.59643 8.82029 8.66667 8.98986 8.66667 9.16667ZM5.33333 11.8333C5.33333 12.0101 5.2631 12.1797 5.13807 12.3047C5.01305 12.4298 4.84348 12.5 4.66667 12.5C4.48986 12.5 4.32029 12.4298 4.19526 12.3047C4.07024 12.1797 4 12.0101 4 11.8333C4 11.6565 4.07024 11.487 4.19526 11.3619C4.32029 11.2369 4.48986 11.1667 4.66667 11.1667C4.84348 11.1667 5.01305 11.2369 5.13807 11.3619C5.2631 11.487 5.33333 11.6565 5.33333 11.8333ZM5.33333 9.16667C5.33333 9.34348 5.2631 9.51305 5.13807 9.63807C5.01305 9.7631 4.84348 9.83333 4.66667 9.83333C4.48986 9.83333 4.32029 9.7631 4.19526 9.63807C4.07024 9.51305 4 9.34348 4 9.16667C4 8.98986 4.07024 8.82029 4.19526 8.69526C4.32029 8.57024 4.48986 8.5 4.66667 8.5C4.84348 8.5 5.01305 8.57024 5.13807 8.69526C5.2631 8.82029 5.33333 8.98986 5.33333 9.16667Z" fill="#5D5D5D" />
                      </svg>
                    </div>
                    <div className="icn-text">Dates</div>
                    <div className="ms-auto">
                      Tue,7 Jan
                    </div>
                  </div>
                </li>
                <li>
                  <div className="d-flex align-items-center">
                    <div className="icn">
                      <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M12.0007 14.4993C12.0007 13.0849 11.4387 11.7283 10.4386 10.7281C9.43836 9.72792 8.08181 9.16602 6.66732 9.16602C5.25283 9.16602 3.89628 9.72792 2.89608 10.7281C1.89589 11.7283 1.33398 13.0849 1.33398 14.4993" stroke="#5D5D5D" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M6.66732 9.16667C8.50827 9.16667 10.0007 7.67428 10.0007 5.83333C10.0007 3.99238 8.50827 2.5 6.66732 2.5C4.82637 2.5 3.33398 3.99238 3.33398 5.83333C3.33398 7.67428 4.82637 9.16667 6.66732 9.16667Z" stroke="#5D5D5D" strokeLinecap="round" strokeLinejoin="round" />
                        <path d="M14.6678 13.8335C14.6678 11.5868 13.3345 9.50013 12.0012 8.50013C12.4395 8.17131 12.7899 7.73952 13.0216 7.24298C13.2532 6.74643 13.3588 6.20044 13.3292 5.65333C13.2995 5.10622 13.1355 4.57485 12.8515 4.10626C12.5675 3.63767 12.1724 3.2463 11.7012 2.9668" stroke="#5D5D5D" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>

                    </div>
                    <div className="icn-text">Details</div>
                    <div className="ms-auto">
                      2 Guests
                    </div>
                  </div>
                </li>
                <li>
                  <div className="d-flex align-items-center">
                    <div className="icn">
                      <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M1.35209 8.78095C1.59209 12.2143 4.50542 15.0076 7.99209 15.161C10.4521 15.2676 12.6521 14.1209 13.9721 12.3143C14.5188 11.5743 14.2254 11.081 13.3121 11.2476C12.8654 11.3276 12.4054 11.361 11.9254 11.341C8.66542 11.2076 5.99876 8.48095 5.98542 5.26095C5.97876 4.39428 6.15876 3.57428 6.48542 2.82762C6.84542 2.00095 6.41209 1.60762 5.57876 1.96095C2.93876 3.07428 1.13209 5.73428 1.35209 8.78095Z" stroke="#6D6D6D" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>


                    </div>
                    <div className="icn-text">Time</div>
                    <div className="ms-auto">
                      Dinner
                      <p className="m-0">07:00 PM to 09:00 PM</p>
                    </div>
                  </div>
                </li>
              </ul>
            </div>

            <div className="cardwhite card-payment-bg cardshadow mb-24">
              <div className="block-header">
                <h3 className="heading02 font-14 m-0">Select your table type</h3>
              </div>
              <div className="card-payment-details-box">
              <ul className='list-unstyled m-0'>
                <li>
                  <div className="d-flex align-items-center">
                    <div className="icn">
                      <svg width="16" height="17" viewBox="0 0 16 17" fill="none">
                        <path d="M4.00065 13.8337L5.00065 11.3337C5.10065 11.0781 5.26176 10.8752 5.48398 10.725C5.70621 10.5748 5.95621 10.4999 6.23398 10.5003H7.33398V7.81699C5.63398 7.76144 4.20887 7.51144 3.05865 7.06699C1.90843 6.62255 1.33354 6.10033 1.33398 5.50033C1.33398 4.85588 1.98398 4.30588 3.28398 3.85033C4.58398 3.39477 6.15621 3.16699 8.00065 3.16699C9.85621 3.16699 11.4313 3.39477 12.726 3.85033C14.0206 4.30588 14.6678 4.85588 14.6673 5.50033C14.6673 6.10033 14.0922 6.62255 12.942 7.06699C11.7918 7.51144 10.3669 7.76144 8.66732 7.81699V10.5003H9.76732C10.034 10.5003 10.2813 10.5754 10.5093 10.7257C10.7373 10.8759 10.9011 11.0785 11.0007 11.3337L12.0007 13.8337H10.6673L9.86732 11.8337H6.13398L5.33398 13.8337H4.00065ZM8.00065 6.50033C9.07843 6.50033 10.0951 6.40588 11.0507 6.21699C12.0062 6.0281 12.7062 5.78921 13.1507 5.50033C12.7062 5.21144 12.0062 4.97255 11.0507 4.78366C10.0951 4.59477 9.07843 4.50033 8.00065 4.50033C6.92287 4.50033 5.90621 4.59477 4.95065 4.78366C3.9951 4.97255 3.2951 5.21144 2.85065 5.50033C3.2951 5.78921 3.9951 6.0281 4.95065 6.21699C5.90621 6.40588 6.92287 6.50033 8.00065 6.50033Z" fill="#6D6D6D" />
                      </svg>

                    </div>
                    <div className="icn-text">Dates</div>
                    <div className="ms-auto text-purple">
                      Tue,7 Jan
                    </div>
                  </div>
                </li>
                <li>
                  <div className="d-flex align-items-center">
                    <div className="icn-text purple-text">Booking Charges</div>
                    <div className="ms-auto text-black fw-bold">
                      ₵ 25.00
                    </div>
                  </div>
                </li>
                <li>
                  <div className="d-flex align-items-center border-top">
                    <div className='me-auto'>
                      <div className="icn-text text-black">Total Amount</div>
                      <Link href="" className="icn-text purple-text d-block">View Detailed Bill</Link>
                    </div>
                    <div className="ms-auto text-black fw-bold">
                      ₵ 2530.00
                    </div>
                  </div>
                </li>
              </ul>

                <Link href="" onClick={() => setBookingpopup(true)} className="btn btn-primary w-100">Proceed to Pay</Link>
            </div>

           

            </div>

            <button className='btn btn-primary w-100 btn-cancel-booking'>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M21 11.6367C21.4688 11.957 21.8867 12.3203 22.2539 12.7266C22.6211 13.1328 22.9375 13.5781 23.2031 14.0625C23.4688 14.5469 23.6641 15.0586 23.7891 15.5977C23.9141 16.1367 23.9844 16.6875 24 17.25C24 18.1797 23.8242 19.0547 23.4727 19.875C23.1211 20.6953 22.6367 21.4102 22.0195 22.0195C21.4023 22.6289 20.6875 23.1094 19.875 23.4609C19.0625 23.8125 18.1875 23.9922 17.25 24C16.5391 24 15.8516 23.8945 15.1875 23.6836C14.5234 23.4727 13.9141 23.168 13.3594 22.7695C12.8047 22.3711 12.3125 21.8945 11.8828 21.3398C11.4531 20.7852 11.1211 20.1719 10.8867 19.5H1.5V1.5H4.5V0H6V1.5H16.5V0H18V1.5H21V11.6367ZM3 3V6H19.5V3H18V4.5H16.5V3H6V4.5H4.5V3H3ZM10.5352 18C10.5117 17.7578 10.5 17.5078 10.5 17.25C10.5 16.5781 10.5938 15.9258 10.7812 15.293C10.9688 14.6602 11.2539 14.0625 11.6367 13.5H10.5V12H12V13.0078C12.3203 12.6094 12.6758 12.2578 13.0664 11.9531C13.457 11.6484 13.8789 11.3867 14.332 11.168C14.7852 10.9492 15.2578 10.7852 15.75 10.6758C16.2422 10.5664 16.7422 10.5078 17.25 10.5C18.0312 10.5 18.7812 10.6289 19.5 10.8867V7.5H3V18H10.5352ZM17.25 22.5C17.9766 22.5 18.6562 22.3633 19.2891 22.0898C19.9219 21.8164 20.4766 21.4414 20.9531 20.9648C21.4297 20.4883 21.8047 19.9336 22.0781 19.3008C22.3516 18.668 22.4922 17.9844 22.5 17.25C22.5 16.5234 22.3633 15.8438 22.0898 15.2109C21.8164 14.5781 21.4414 14.0234 20.9648 13.5469C20.4883 13.0703 19.9336 12.6953 19.3008 12.4219C18.668 12.1484 17.9844 12.0078 17.25 12C16.5234 12 15.8438 12.1367 15.2109 12.4102C14.5781 12.6836 14.0234 13.0586 13.5469 13.5352C13.0703 14.0117 12.6953 14.5664 12.4219 15.1992C12.1484 15.832 12.0078 16.5156 12 17.25C12 17.9766 12.1367 18.6562 12.4102 19.2891C12.6836 19.9219 13.0586 20.4766 13.5352 20.9531C14.0117 21.4297 14.5664 21.8047 15.1992 22.0781C15.832 22.3516 16.5156 22.4922 17.25 22.5ZM4.5 12H6V13.5H4.5V12ZM7.5 12H9V13.5H7.5V12ZM7.5 9H9V10.5H7.5V9ZM7.5 15H9V16.5H7.5V15ZM12 10.5H10.5V9H12V10.5ZM15 10.5H13.5V9H15V10.5ZM4.5 9H6V10.5H4.5V9Z" fill="#F35940" />
                        <path d="M15.45 19.5L15 19.05L16.8 17.25L15 15.45L15.45 15L17.25 16.8L19.05 15L19.5 15.45L17.7 17.25L19.5 19.05L19.05 19.5L17.25 17.7L15.45 19.5Z" fill="#F35940" />
                    </svg>
                    Cancel Booking
                </button>
           


            <WhatsAppUpdates />

          </div>

        </div>
      </div>
      <Bookingpopup show={showBookingpopup} handleClose={() => setBookingpopup(false)} />
    </div>
  )
}

export default ReservationCard
