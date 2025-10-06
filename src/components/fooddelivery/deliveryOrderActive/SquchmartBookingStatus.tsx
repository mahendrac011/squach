"use client";

import React, { useRef, useState } from 'react'
import Image from "next/image";

import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Dropdown from 'react-bootstrap/Dropdown';

import BlogHeading01 from '../../../../public/images/delivery-thumb-img1.png'
import reorder01 from '../../../../public/images/reorder-img.png'
import ImagesOffter1 from '../../../../public/images/delivery-favorite-img1.jpg'
import ImagesOffter2 from '../../../../public/images/delivery-favorite-img2.jpg'
import ImagesOffter3 from '../../../../public/images/delivery-favorite-img3.jpg'
import ImagesOffter4 from '../../../../public/images/delivery-favorite-img4.jpg'

import Link from 'next/link';
import { Button } from 'react-bootstrap';



const SquchmartBookingStatus = () => {
const [expanded1, setExpanded1] = useState(false);
const [expanded2, setExpanded2] = useState(false);

const contentRef1 = useRef<HTMLDivElement | null>(null);
const contentRef2 = useRef<HTMLDivElement | null>(null);

  
  const toggleExpand = (ref: React.RefObject<HTMLDivElement>, setExpanded: React.Dispatch<React.SetStateAction<boolean>>, expanded: boolean) => {
    if (ref.current) {
      ref.current.style.height = expanded ? "240px" : `${ref.current.scrollHeight}px`;
    }
    setExpanded(!expanded);
  };

  return (
    <div className='tabs-mart-sec tabs-mart-order-flow sec-gap delivery-order-tabs-active pt-0'>
        <div className='container'>
            <div className='gradient-1'>
                <div className='tabs-inner-booking position-relative'>
                    <Tabs defaultActiveKey="active-box" id="justify-tab-example" className="mb-4" justify>
                        <Tab eventKey="active-box" title="Active">
                            <div className='tabs-booking-inner px-40'>
                                
                                <div className='row'>
                                    <div className='col-lg-4 col-md-6 mb-3'>
                                        <div className='tabs-booking-box'>
                                            <div className='top-heading-tabs'>
                                                <div className='d-flex heading-dis align-items-center gap-2 w-100 position-relative top-fixed-box'>
                                                    <div className='img-box'>
                                                        <Image alt="" src={BlogHeading01} />
                                                    </div>
                                                    <div className='text-box'>
                                                        <div className='top-text d-flex align-items-center gap-2'>
                                                            <h6>Buka Restaurant</h6>
                                                            <span>40-45 mins</span>
                                                        </div>
                                                        <div className='icons-txet d-flex align-items-center gap-2'>
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.2201 10.1986L10.2001 13.2186C8.96005 14.4586 6.94672 14.4586 5.70005 13.2186L2.77338 10.2919C1.53338 9.0519 1.53338 7.03857 2.77338 5.7919L5.80005 2.77857C6.43338 2.14523 7.30672 1.80523 8.20005 1.8519L11.5334 2.0119C12.8667 2.0719 13.9267 3.1319 13.9934 4.45857L14.1534 7.7919C14.1934 8.6919 13.8534 9.56523 13.2201 10.1986Z" fill="#652669"/><path opacity="0.4" d="M9.66677 8.0013C8.74629 8.0013 8.0001 7.25511 8.0001 6.33464C8.0001 5.41416 8.74629 4.66797 9.66677 4.66797C10.5872 4.66797 11.3334 5.41416 11.3334 6.33464C11.3334 7.25511 10.5872 8.0013 9.66677 8.0013Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>Buy1 get 1 +
                                                        </div>
                                                    </div>
                                                    <div className='heart-img'>
                                                        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g filter="url(#filter0_b_4196_23821)"><rect x="0.333374" width="24" height="24" rx="12" fill="#F6F6F6" fill-opacity="0.6"/><path d="M12.7209 17.5062C12.5084 17.5812 12.1584 17.5812 11.9459 17.5062C10.1334 16.8875 6.08337 14.3062 6.08337 9.93125C6.08337 8 7.63962 6.4375 9.55837 6.4375C10.6959 6.4375 11.7021 6.9875 12.3334 7.8375C12.9646 6.9875 13.9771 6.4375 15.1084 6.4375C17.0271 6.4375 18.5834 8 18.5834 9.93125C18.5834 14.3062 14.5334 16.8875 12.7209 17.5062Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></g><defs><filter id="filter0_b_4196_23821" x="-32.6666" y="-33" width="90" height="90" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feGaussianBlur in="BackgroundImageFix" stdDeviation="16.5"/><feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_4196_23821"/><feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_4196_23821" result="shape"/></filter></defs></svg>
                                                    </div>
                                                    <div className='label label-dilivery label-Accepted'>Accepted</div>
                                                </div>
                                            </div>
                                            <div  ref={contentRef1}style={{height: "180px",overflow: "hidden",transition: "height 0.5s ease-in-out",}}>       
                                                <div className='disc-bottom-booking-tabs'>
                                                    <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                        <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                            <div className='list-visible'>
                                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                            </div>
                                                            <div className='text-box'>
                                                                <h6>Fried Wings -4 pcs</h6>
                                                                <span>₵7.00</span>
                                                            </div>
                                                        </div>
                                                        <div className='right-add-box'>
                                                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                        </div>
                                                    </div>
                                                    <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                        <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                            <div className='list-visible'>
                                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                            </div>
                                                            <div className='text-box'>
                                                                <h6>Peri Peri Strips</h6>
                                                                <span>₵24.00</span>
                                                            </div>
                                                        </div>
                                                        <div className='right-add-box'>
                                                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                        </div>
                                                    </div>
                                                    <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                        <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                            <div className='list-visible'>
                                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                            </div>
                                                            <div className='text-box'>
                                                                <h6>Fried Wings -4 pcs</h6>
                                                                <span>₵7.00</span>
                                                            </div>
                                                        </div>
                                                        <div className='right-add-box'>
                                                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <button onClick={() => toggleExpand(contentRef1, setExpanded1, expanded1)} className="btn btn-primary mt-2"> {expanded1 ? "Show Less" : "Show More"}</button>
                                            <div className='d-flex justify-content-between help-request-row'>
                                                <div className='need-help d-flex align-items-center gap-2'>
                                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M6.6665 18.5998C6.43317 18.5998 6.19149 18.5415 5.97482 18.4249C5.49982 18.1749 5.20817 17.6748 5.20817 17.1415V15.9582C2.6915 15.6999 1.0415 13.8498 1.0415 11.1998V6.19987C1.0415 3.3332 2.9665 1.4082 5.83317 1.4082H14.1665C17.0332 1.4082 18.9582 3.3332 18.9582 6.19987V11.1998C18.9582 14.0665 17.0332 15.9915 14.1665 15.9915H11.0248L7.47481 18.3582C7.23315 18.5166 6.94984 18.5998 6.6665 18.5998ZM5.83317 2.64986C3.68317 2.64986 2.2915 4.04153 2.2915 6.19153V11.1916C2.2915 13.3416 3.68317 14.7332 5.83317 14.7332C6.17484 14.7332 6.45817 15.0166 6.45817 15.3582V17.1332C6.45817 17.2416 6.52484 17.2916 6.56651 17.3166C6.60817 17.3416 6.69152 17.3666 6.78318 17.3082L10.4915 14.8416C10.5915 14.7749 10.7165 14.7332 10.8415 14.7332H14.1748C16.3248 14.7332 17.7165 13.3416 17.7165 11.1916V6.19153C17.7165 4.04153 16.3248 2.64986 14.1748 2.64986H5.83317Z" fill="#455584"/>
                                                    <path d="M10 10.0918C9.65834 10.0918 9.37501 9.80846 9.37501 9.4668V9.29183C9.37501 8.32516 10.0833 7.85015 10.35 7.66682C10.6583 7.45849 10.7583 7.31683 10.7583 7.10016C10.7583 6.68349 10.4167 6.3418 10 6.3418C9.58334 6.3418 9.2417 6.68349 9.2417 7.10016C9.2417 7.44183 8.95837 7.72516 8.6167 7.72516C8.27503 7.72516 7.9917 7.44183 7.9917 7.10016C7.9917 5.99183 8.89168 5.0918 10 5.0918C11.1083 5.0918 12.0083 5.99183 12.0083 7.10016C12.0083 8.05016 11.3084 8.52514 11.05 8.70014C10.725 8.91681 10.625 9.0585 10.625 9.29183V9.4668C10.625 9.8168 10.3417 10.0918 10 10.0918Z" fill="#455584"/>
                                                    <path d="M10 12.167C9.65 12.167 9.375 11.8837 9.375 11.542C9.375 11.2003 9.65833 10.917 10 10.917C10.3417 10.917 10.625 11.2003 10.625 11.542C10.625 11.8837 10.35 12.167 10 12.167Z" fill="#455584"/>
                                                    </svg>
                                                    Need help
                                                </div>
                                                <div className='request-cancellation'>
                                                    Request Cancellation
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className='col-lg-4 col-md-6 mb-3'>
                                        <div className='tabs-booking-box'>
                                            <div className='top-heading-tabs'>
                                                <div className='d-flex heading-dis align-items-center gap-2 w-100 position-relative top-fixed-box'>
                                                    <div className='img-box'>
                                                        <Image alt="" src={BlogHeading01} />
                                                    </div>
                                                    <div className='text-box'>
                                                        <div className='top-text d-flex align-items-center gap-2'>
                                                            <h6>Buka Restaurant</h6>
                                                            <span>40-45 mins</span>
                                                        </div>
                                                        <div className='icons-txet d-flex align-items-center gap-2'>
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.2201 10.1986L10.2001 13.2186C8.96005 14.4586 6.94672 14.4586 5.70005 13.2186L2.77338 10.2919C1.53338 9.0519 1.53338 7.03857 2.77338 5.7919L5.80005 2.77857C6.43338 2.14523 7.30672 1.80523 8.20005 1.8519L11.5334 2.0119C12.8667 2.0719 13.9267 3.1319 13.9934 4.45857L14.1534 7.7919C14.1934 8.6919 13.8534 9.56523 13.2201 10.1986Z" fill="#652669"/><path opacity="0.4" d="M9.66677 8.0013C8.74629 8.0013 8.0001 7.25511 8.0001 6.33464C8.0001 5.41416 8.74629 4.66797 9.66677 4.66797C10.5872 4.66797 11.3334 5.41416 11.3334 6.33464C11.3334 7.25511 10.5872 8.0013 9.66677 8.0013Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>Buy1 get 1 +
                                                        </div>
                                                    </div>
                                                    <div className='heart-img'>
                                                        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g filter="url(#filter0_b_4196_23821)"><rect x="0.333374" width="24" height="24" rx="12" fill="#F6F6F6" fill-opacity="0.6"/><path d="M12.7209 17.5062C12.5084 17.5812 12.1584 17.5812 11.9459 17.5062C10.1334 16.8875 6.08337 14.3062 6.08337 9.93125C6.08337 8 7.63962 6.4375 9.55837 6.4375C10.6959 6.4375 11.7021 6.9875 12.3334 7.8375C12.9646 6.9875 13.9771 6.4375 15.1084 6.4375C17.0271 6.4375 18.5834 8 18.5834 9.93125C18.5834 14.3062 14.5334 16.8875 12.7209 17.5062Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></g><defs><filter id="filter0_b_4196_23821" x="-32.6666" y="-33" width="90" height="90" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feGaussianBlur in="BackgroundImageFix" stdDeviation="16.5"/><feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_4196_23821"/><feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_4196_23821" result="shape"/></filter></defs></svg>
                                                    </div>
                                                    <div className='label label-dilivery label-Outfor-Delivery'>Out for Delivery</div>
                                                </div>
                                            </div>
                                            <div  ref={contentRef1}style={{height: "180px",overflow: "hidden",transition: "height 0.5s ease-in-out",}}> 
                                            <div className='disc-bottom-booking-tabs'>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Fried Wings -4 pcs</h6>
                                                            <span>₵7.00</span>
                                                        </div>
                                                    </div>
                                                    <div className='right-add-box'>
                                                        <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                    </div>
                                                </div>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Peri Peri Strips</h6>
                                                            <span>₵24.00</span>
                                                        </div>
                                                    </div>
                                                    <div className='right-add-box'>
                                                        <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                    </div>
                                                </div>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Peri Peri Strips</h6>
                                                            <span>₵24.00</span>
                                                        </div>
                                                    </div>
                                                    <div className='right-add-box'>
                                                        <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                    </div>
                                                </div>
                                            <div className='disc-bottom-booking-tabs'>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Fried Wings -4 pcs</h6>
                                                            <span>₵7.00</span>
                                                        </div>
                                                    </div>
                                                    <div className='right-add-box'>
                                                        <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                    </div>
                                                </div>
                                            </div>
                                            </div>
                                            </div>
                                            <button onClick={() => toggleExpand(contentRef1, setExpanded1, expanded1)} className="btn btn-primary mt-2"> {expanded1 ? "Show Less" : "Show More"}</button>   
                                            <div className='d-flex justify-content-between help-request-row'>
                                                <div className='need-help d-flex align-items-center gap-2'>
                                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M6.6665 18.5998C6.43317 18.5998 6.19149 18.5415 5.97482 18.4249C5.49982 18.1749 5.20817 17.6748 5.20817 17.1415V15.9582C2.6915 15.6999 1.0415 13.8498 1.0415 11.1998V6.19987C1.0415 3.3332 2.9665 1.4082 5.83317 1.4082H14.1665C17.0332 1.4082 18.9582 3.3332 18.9582 6.19987V11.1998C18.9582 14.0665 17.0332 15.9915 14.1665 15.9915H11.0248L7.47481 18.3582C7.23315 18.5166 6.94984 18.5998 6.6665 18.5998ZM5.83317 2.64986C3.68317 2.64986 2.2915 4.04153 2.2915 6.19153V11.1916C2.2915 13.3416 3.68317 14.7332 5.83317 14.7332C6.17484 14.7332 6.45817 15.0166 6.45817 15.3582V17.1332C6.45817 17.2416 6.52484 17.2916 6.56651 17.3166C6.60817 17.3416 6.69152 17.3666 6.78318 17.3082L10.4915 14.8416C10.5915 14.7749 10.7165 14.7332 10.8415 14.7332H14.1748C16.3248 14.7332 17.7165 13.3416 17.7165 11.1916V6.19153C17.7165 4.04153 16.3248 2.64986 14.1748 2.64986H5.83317Z" fill="#455584"/>
                                                    <path d="M10 10.0918C9.65834 10.0918 9.37501 9.80846 9.37501 9.4668V9.29183C9.37501 8.32516 10.0833 7.85015 10.35 7.66682C10.6583 7.45849 10.7583 7.31683 10.7583 7.10016C10.7583 6.68349 10.4167 6.3418 10 6.3418C9.58334 6.3418 9.2417 6.68349 9.2417 7.10016C9.2417 7.44183 8.95837 7.72516 8.6167 7.72516C8.27503 7.72516 7.9917 7.44183 7.9917 7.10016C7.9917 5.99183 8.89168 5.0918 10 5.0918C11.1083 5.0918 12.0083 5.99183 12.0083 7.10016C12.0083 8.05016 11.3084 8.52514 11.05 8.70014C10.725 8.91681 10.625 9.0585 10.625 9.29183V9.4668C10.625 9.8168 10.3417 10.0918 10 10.0918Z" fill="#455584"/>
                                                    <path d="M10 12.167C9.65 12.167 9.375 11.8837 9.375 11.542C9.375 11.2003 9.65833 10.917 10 10.917C10.3417 10.917 10.625 11.2003 10.625 11.542C10.625 11.8837 10.35 12.167 10 12.167Z" fill="#455584"/>
                                                    </svg>
                                                    Need help
                                                </div>
                                                <div className='request-cancellation'>
                                                    Request Cancellation
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className='col-lg-4 col-md-6 mb-3'>
                                        <div className='tabs-booking-box'>
                                            <div className='top-heading-tabs'>
                                                <div className='d-flex heading-dis align-items-center gap-2 w-100 position-relative top-fixed-box'>
                                                    <div className='img-box'>
                                                        <Image alt="" src={BlogHeading01} />
                                                    </div>
                                                    <div className='text-box'>
                                                        <div className='top-text d-flex align-items-center gap-2'>
                                                            <h6>Buka Restaurant</h6>
                                                            <span>40-45 mins</span>
                                                        </div>
                                                        <div className='icons-txet d-flex align-items-center gap-2'>
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.2201 10.1986L10.2001 13.2186C8.96005 14.4586 6.94672 14.4586 5.70005 13.2186L2.77338 10.2919C1.53338 9.0519 1.53338 7.03857 2.77338 5.7919L5.80005 2.77857C6.43338 2.14523 7.30672 1.80523 8.20005 1.8519L11.5334 2.0119C12.8667 2.0719 13.9267 3.1319 13.9934 4.45857L14.1534 7.7919C14.1934 8.6919 13.8534 9.56523 13.2201 10.1986Z" fill="#652669"/><path opacity="0.4" d="M9.66677 8.0013C8.74629 8.0013 8.0001 7.25511 8.0001 6.33464C8.0001 5.41416 8.74629 4.66797 9.66677 4.66797C10.5872 4.66797 11.3334 5.41416 11.3334 6.33464C11.3334 7.25511 10.5872 8.0013 9.66677 8.0013Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>Buy1 get 1 +
                                                        </div>
                                                    </div>
                                                    <div className='heart-img'>
                                                        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g filter="url(#filter0_b_4196_23821)"><rect x="0.333374" width="24" height="24" rx="12" fill="#F6F6F6" fill-opacity="0.6"/><path d="M12.7209 17.5062C12.5084 17.5812 12.1584 17.5812 11.9459 17.5062C10.1334 16.8875 6.08337 14.3062 6.08337 9.93125C6.08337 8 7.63962 6.4375 9.55837 6.4375C10.6959 6.4375 11.7021 6.9875 12.3334 7.8375C12.9646 6.9875 13.9771 6.4375 15.1084 6.4375C17.0271 6.4375 18.5834 8 18.5834 9.93125C18.5834 14.3062 14.5334 16.8875 12.7209 17.5062Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></g><defs><filter id="filter0_b_4196_23821" x="-32.6666" y="-33" width="90" height="90" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feGaussianBlur in="BackgroundImageFix" stdDeviation="16.5"/><feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_4196_23821"/><feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_4196_23821" result="shape"/></filter></defs></svg>
                                                    </div>
                                                    <div className='label label-dilivery label-preparing'>Preparing</div>
                                                </div>
                                            </div>
                                            <div  ref={contentRef1}style={{height: "180px",overflow: "hidden",transition: "height 0.5s ease-in-out",}}> 
                                            <div className='disc-bottom-booking-tabs'>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Fried Wings -4 pcs</h6>
                                                            <span>₵7.00</span>
                                                        </div>
                                                    </div>
                                                    <div className='right-add-box'>
                                                        <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                    </div>
                                                </div>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Fried Wings -4 pcs</h6>
                                                            <span>₵7.00</span>
                                                        </div>
                                                    </div>
                                                    <div className='right-add-box'>
                                                        <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                    </div>
                                                </div>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Fried Wings -4 pcs</h6>
                                                            <span>₵7.00</span>
                                                        </div>
                                                    </div>
                                                    <div className='right-add-box'>
                                                        <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                    </div>
                                                </div>
                                            </div>
                                            </div>
                                            <button onClick={() => toggleExpand(contentRef1, setExpanded1, expanded1)} className="btn btn-primary mt-2"> {expanded1 ? "Show Less" : "Show More"}</button>
                                            <div className='d-flex justify-content-between help-request-row'>
                                                <div className='need-help d-flex align-items-center gap-2'>
                                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M6.6665 18.5998C6.43317 18.5998 6.19149 18.5415 5.97482 18.4249C5.49982 18.1749 5.20817 17.6748 5.20817 17.1415V15.9582C2.6915 15.6999 1.0415 13.8498 1.0415 11.1998V6.19987C1.0415 3.3332 2.9665 1.4082 5.83317 1.4082H14.1665C17.0332 1.4082 18.9582 3.3332 18.9582 6.19987V11.1998C18.9582 14.0665 17.0332 15.9915 14.1665 15.9915H11.0248L7.47481 18.3582C7.23315 18.5166 6.94984 18.5998 6.6665 18.5998ZM5.83317 2.64986C3.68317 2.64986 2.2915 4.04153 2.2915 6.19153V11.1916C2.2915 13.3416 3.68317 14.7332 5.83317 14.7332C6.17484 14.7332 6.45817 15.0166 6.45817 15.3582V17.1332C6.45817 17.2416 6.52484 17.2916 6.56651 17.3166C6.60817 17.3416 6.69152 17.3666 6.78318 17.3082L10.4915 14.8416C10.5915 14.7749 10.7165 14.7332 10.8415 14.7332H14.1748C16.3248 14.7332 17.7165 13.3416 17.7165 11.1916V6.19153C17.7165 4.04153 16.3248 2.64986 14.1748 2.64986H5.83317Z" fill="#455584"/>
                                                    <path d="M10 10.0918C9.65834 10.0918 9.37501 9.80846 9.37501 9.4668V9.29183C9.37501 8.32516 10.0833 7.85015 10.35 7.66682C10.6583 7.45849 10.7583 7.31683 10.7583 7.10016C10.7583 6.68349 10.4167 6.3418 10 6.3418C9.58334 6.3418 9.2417 6.68349 9.2417 7.10016C9.2417 7.44183 8.95837 7.72516 8.6167 7.72516C8.27503 7.72516 7.9917 7.44183 7.9917 7.10016C7.9917 5.99183 8.89168 5.0918 10 5.0918C11.1083 5.0918 12.0083 5.99183 12.0083 7.10016C12.0083 8.05016 11.3084 8.52514 11.05 8.70014C10.725 8.91681 10.625 9.0585 10.625 9.29183V9.4668C10.625 9.8168 10.3417 10.0918 10 10.0918Z" fill="#455584"/>
                                                    <path d="M10 12.167C9.65 12.167 9.375 11.8837 9.375 11.542C9.375 11.2003 9.65833 10.917 10 10.917C10.3417 10.917 10.625 11.2003 10.625 11.542C10.625 11.8837 10.35 12.167 10 12.167Z" fill="#455584"/>
                                                    </svg>
                                                    Need help
                                                </div>
                                                <div className='request-cancellation'>
                                                    Request Cancellation
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                     <div className='col-lg-4 col-md-6 mb-3'>
                                        <div className='tabs-booking-box'>
                                            <div className='top-heading-tabs'>
                                                <div className='d-flex heading-dis align-items-center gap-2 w-100 position-relative top-fixed-box'>
                                                    <div className='img-box'>
                                                        <Image alt="" src={BlogHeading01} />
                                                    </div>
                                                    <div className='text-box'>
                                                        <div className='top-text d-flex align-items-center gap-2'>
                                                            <h6>Buka Restaurant</h6>
                                                            <span>40-45 mins</span>
                                                        </div>
                                                        <div className='icons-txet d-flex align-items-center gap-2'>
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.2201 10.1986L10.2001 13.2186C8.96005 14.4586 6.94672 14.4586 5.70005 13.2186L2.77338 10.2919C1.53338 9.0519 1.53338 7.03857 2.77338 5.7919L5.80005 2.77857C6.43338 2.14523 7.30672 1.80523 8.20005 1.8519L11.5334 2.0119C12.8667 2.0719 13.9267 3.1319 13.9934 4.45857L14.1534 7.7919C14.1934 8.6919 13.8534 9.56523 13.2201 10.1986Z" fill="#652669"/><path opacity="0.4" d="M9.66677 8.0013C8.74629 8.0013 8.0001 7.25511 8.0001 6.33464C8.0001 5.41416 8.74629 4.66797 9.66677 4.66797C10.5872 4.66797 11.3334 5.41416 11.3334 6.33464C11.3334 7.25511 10.5872 8.0013 9.66677 8.0013Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>Buy1 get 1 +
                                                        </div>
                                                    </div>
                                                    <div className='heart-img'>
                                                        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g filter="url(#filter0_b_4196_23821)"><rect x="0.333374" width="24" height="24" rx="12" fill="#F6F6F6" fill-opacity="0.6"/><path d="M12.7209 17.5062C12.5084 17.5812 12.1584 17.5812 11.9459 17.5062C10.1334 16.8875 6.08337 14.3062 6.08337 9.93125C6.08337 8 7.63962 6.4375 9.55837 6.4375C10.6959 6.4375 11.7021 6.9875 12.3334 7.8375C12.9646 6.9875 13.9771 6.4375 15.1084 6.4375C17.0271 6.4375 18.5834 8 18.5834 9.93125C18.5834 14.3062 14.5334 16.8875 12.7209 17.5062Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></g><defs><filter id="filter0_b_4196_23821" x="-32.6666" y="-33" width="90" height="90" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feGaussianBlur in="BackgroundImageFix" stdDeviation="16.5"/><feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_4196_23821"/><feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_4196_23821" result="shape"/></filter></defs></svg>
                                                    </div>
                                                    <div className='label label-dilivery label-in-waiting'>In Waiting</div>
                                                </div>
                                            </div>
                                            <div  ref={contentRef1}style={{height: "180px",overflow: "hidden",transition: "height 0.5s ease-in-out",}}>
                                            <div className='disc-bottom-booking-tabs'>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Fried Wings -4 pcs</h6>
                                                            <span>₵7.00</span>
                                                        </div>
                                                    </div>
                                                    <div className='right-add-box'>
                                                        <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                    </div>
                                                </div>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Fried Wings -4 pcs</h6>
                                                            <span>₵7.00</span>
                                                        </div>
                                                    </div>
                                                    <div className='right-add-box'>
                                                        <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                    </div>
                                                </div>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Fried Wings -4 pcs</h6>
                                                            <span>₵7.00</span>
                                                        </div>
                                                    </div>
                                                    <div className='right-add-box'>
                                                        <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                    </div>
                                                </div>
                                            </div>
                                            </div>
                                            <button onClick={() => toggleExpand(contentRef1, setExpanded1, expanded1)} className="btn btn-primary mt-2"> {expanded1 ? "Show Less" : "Show More"}</button>
                                            <div className='d-flex justify-content-between help-request-row'>
                                                <div className='need-help d-flex align-items-center gap-2'>
                                                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                    <path d="M6.6665 18.5998C6.43317 18.5998 6.19149 18.5415 5.97482 18.4249C5.49982 18.1749 5.20817 17.6748 5.20817 17.1415V15.9582C2.6915 15.6999 1.0415 13.8498 1.0415 11.1998V6.19987C1.0415 3.3332 2.9665 1.4082 5.83317 1.4082H14.1665C17.0332 1.4082 18.9582 3.3332 18.9582 6.19987V11.1998C18.9582 14.0665 17.0332 15.9915 14.1665 15.9915H11.0248L7.47481 18.3582C7.23315 18.5166 6.94984 18.5998 6.6665 18.5998ZM5.83317 2.64986C3.68317 2.64986 2.2915 4.04153 2.2915 6.19153V11.1916C2.2915 13.3416 3.68317 14.7332 5.83317 14.7332C6.17484 14.7332 6.45817 15.0166 6.45817 15.3582V17.1332C6.45817 17.2416 6.52484 17.2916 6.56651 17.3166C6.60817 17.3416 6.69152 17.3666 6.78318 17.3082L10.4915 14.8416C10.5915 14.7749 10.7165 14.7332 10.8415 14.7332H14.1748C16.3248 14.7332 17.7165 13.3416 17.7165 11.1916V6.19153C17.7165 4.04153 16.3248 2.64986 14.1748 2.64986H5.83317Z" fill="#455584"/>
                                                    <path d="M10 10.0918C9.65834 10.0918 9.37501 9.80846 9.37501 9.4668V9.29183C9.37501 8.32516 10.0833 7.85015 10.35 7.66682C10.6583 7.45849 10.7583 7.31683 10.7583 7.10016C10.7583 6.68349 10.4167 6.3418 10 6.3418C9.58334 6.3418 9.2417 6.68349 9.2417 7.10016C9.2417 7.44183 8.95837 7.72516 8.6167 7.72516C8.27503 7.72516 7.9917 7.44183 7.9917 7.10016C7.9917 5.99183 8.89168 5.0918 10 5.0918C11.1083 5.0918 12.0083 5.99183 12.0083 7.10016C12.0083 8.05016 11.3084 8.52514 11.05 8.70014C10.725 8.91681 10.625 9.0585 10.625 9.29183V9.4668C10.625 9.8168 10.3417 10.0918 10 10.0918Z" fill="#455584"/>
                                                    <path d="M10 12.167C9.65 12.167 9.375 11.8837 9.375 11.542C9.375 11.2003 9.65833 10.917 10 10.917C10.3417 10.917 10.625 11.2003 10.625 11.542C10.625 11.8837 10.35 12.167 10 12.167Z" fill="#455584"/>
                                                    </svg>
                                                    Need help
                                                </div>
                                                <div className='request-cancellation'>
                                                    Request Cancellation
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Tab>
                        <Tab eventKey="favorite" title="Favorite">
                            <div className="sec-offter-main sec-order-fav px-40">                                
                                    <div className="row">
                                        <div className="col-auto">
                                            <div className="card-box-offer">
                                                <div className="cardthumbimg">
                                                    <div className="position-relative">
                                                        <button className="favorite-button">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.3875 13.5062C8.175 13.5812 7.825 13.5812 7.6125 13.5062C5.8 12.8875 1.75 10.3062 1.75 5.93125C1.75 4 3.30625 2.4375 5.225 2.4375C6.3625 2.4375 7.36875 2.9875 8 3.8375C8.63125 2.9875 9.64375 2.4375 10.775 2.4375C12.6938 2.4375 14.25 4 14.25 5.93125C14.25 10.3062 10.2 12.8875 8.3875 13.5062Z" fill="#F73179" stroke="#F73179" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                                                        </button>
                                                        <Image src={ImagesOffter1} alt="" />
                                                        <div className="position-absolute">
                                                            <div className="deal-title mb-0">FLAT DEAL  50% OFF</div>
                                                            <div className="deal-description">above  ₵249 </div>
                                                        </div>
                                                    </div>
                    
                                                </div>
                                                <div className="cardlower-box">
                                                    <h6 className='green-color fs-12 d-flex gap-1 fw-bold'> <svg width="22" height="13" viewBox="0 0 22 13" fill="none" xmlns="http://www.w3.org/2000/svg">
<g clip-path="url(#clip0_763_64736)">
<path d="M21.0455 3.32638C15.4059 4.98335 13.1392 7.03623 14.1331 10.7481L14.1349 10.7496C14.3647 10.4517 14.598 10.1582 14.8362 9.86714C15.2312 9.38512 15.6383 8.9132 16.0601 8.45488C16.4826 7.99717 16.9198 7.55265 17.3822 7.13552C17.6129 6.92644 17.8523 6.72704 18.0992 6.53795C18.3465 6.34967 18.6028 6.17232 18.8737 6.02092C18.6118 6.18735 18.3674 6.37831 18.1325 6.57935C17.8982 6.78101 17.6723 6.99236 17.4555 7.21256C17.0208 7.65214 16.6128 8.11726 16.2203 8.59454C15.8284 9.07264 15.4522 9.5631 15.0884 10.0626C14.866 10.3685 14.6474 10.6785 14.434 10.9908C18.3409 11.8249 20.084 9.29613 21.0455 3.32617V3.32638Z" fill="#20A66A"/>
<path d="M0.472656 0.5C10.3019 2.4229 14.47 5.54899 13.3671 12.0032L13.3645 12.0059C12.9279 11.5367 12.4856 11.0755 12.0359 10.6192C11.29 9.86383 10.5251 9.12701 9.73758 8.41573C8.94884 7.70589 8.13727 7.02016 7.28701 6.38571C6.86281 6.06746 6.42524 5.76672 5.97656 5.48472C5.52726 5.20416 5.06459 4.94359 4.58114 4.72956C5.05163 4.97078 5.4964 5.25628 5.92636 5.56032C6.35571 5.8658 6.77209 6.18858 7.17469 6.52826C7.98133 7.20555 8.74641 7.93063 9.48742 8.67857C10.2272 9.42796 10.9429 10.2008 11.6387 10.991C12.0641 11.4749 12.484 11.9666 12.895 12.4628C6.39706 14.4934 3.04213 10.4775 0.472656 0.5Z" fill="#20A66A"/>
</g>
<defs>
<clipPath id="clip0_763_64736">
<rect width="20.5723" height="12.4747" fill="white" transform="translate(0.472656 0.5)"/>
</clipPath>
</defs>
</svg>
 Pure Veg</h6>
                                                    <div className="offer-name fs-16">Buka Restaurant</div>
                                                    <ul className="d-flex align-items-center list-unstyled m-0">
                                                        <li className='me-1'>
                                                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                        </li>
                                                        <li>4.2</li>
                                                        <li className="separator">•</li>
                                                        <li>25-30 mins</li>
                                                    </ul>
                                                    <p className="m-0">Mexican , Italian , African</p>
                                                    <Link href=""><p className="m-0">640 m drive to Accra Airport (ACC-Kotoka Intl.)</p></Link>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-auto">
                                            <div className="card-box-offer">
                                                <div className="cardthumbimg">
                                                    <div className="position-relative">
                                                        <button className="favorite-button">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.3875 13.5062C8.175 13.5812 7.825 13.5812 7.6125 13.5062C5.8 12.8875 1.75 10.3062 1.75 5.93125C1.75 4 3.30625 2.4375 5.225 2.4375C6.3625 2.4375 7.36875 2.9875 8 3.8375C8.63125 2.9875 9.64375 2.4375 10.775 2.4375C12.6938 2.4375 14.25 4 14.25 5.93125C14.25 10.3062 10.2 12.8875 8.3875 13.5062Z" fill="#F73179" stroke="#F73179" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                                                        </button>
                                                        <Image src={ImagesOffter2} alt="" />
                                                        <div className="position-absolute">
                                                            <div className="deal-title mb-0">FLAT DEAL  50% OFF</div>
                                                            <div className="deal-description">above  ₵249 </div>
                                                        </div>
                                                    </div>
                    
                                                </div>
                                                <div className="cardlower-box">
                                                    <div className="offer-name">La Chaumiere</div>
                                                    <ul className="d-flex align-items-center list-unstyled m-0">
                                                        <li className='me-1'>
                                                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                        </li>
                                                        <li>4.2</li>
                                                        <li className="separator">•</li>
                                                        <li>25-30 mins</li>
                                                    </ul>
                                                    <p className="m-0">Mexican , Italian , African</p>
                                                    <Link href=""><p className="m-0">640 m drive to Accra Airport (ACC-Kotoka Intl.)</p></Link>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-auto">
                                            <div className="card-box-offer">
                                                <div className="cardthumbimg">
                                                    <div className="position-relative">
                                                        <button className="favorite-button">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.3875 13.5062C8.175 13.5812 7.825 13.5812 7.6125 13.5062C5.8 12.8875 1.75 10.3062 1.75 5.93125C1.75 4 3.30625 2.4375 5.225 2.4375C6.3625 2.4375 7.36875 2.9875 8 3.8375C8.63125 2.9875 9.64375 2.4375 10.775 2.4375C12.6938 2.4375 14.25 4 14.25 5.93125C14.25 10.3062 10.2 12.8875 8.3875 13.5062Z" fill="#F73179" stroke="#F73179" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                                                        </button>
                                                        <Image src={ImagesOffter3} alt="" />
                                                        <div className="position-absolute">
                                                            <div className="deal-title mb-0">FLAT DEAL  50% OFF</div>
                                                            <div className="deal-description">above  ₵249 </div>
                                                        </div>
                                                    </div>
                    
                                                </div>
                                                <div className="cardlower-box">
                                                    <div className="offer-name">The Chop Bar</div>
                                                    <ul className="d-flex align-items-center list-unstyled m-0">
                                                        <li className='me-1'>
                                                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                        </li>
                                                        <li>4.2</li>
                                                        <li className="separator">•</li>
                                                        <li>25-30 mins</li>
                                                    </ul>
                                                     <p className="m-0">Mexican , Italian , African</p>
                                                    <Link href=""><p className="m-0">640 m drive to Accra Airport (ACC-Kotoka Intl.)</p></Link>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-auto">
                                            <div className="card-box-offer">
                                                <div className="cardthumbimg">
                                                    <div className="position-relative">
                                                        <button className="favorite-button">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.3875 13.5062C8.175 13.5812 7.825 13.5812 7.6125 13.5062C5.8 12.8875 1.75 10.3062 1.75 5.93125C1.75 4 3.30625 2.4375 5.225 2.4375C6.3625 2.4375 7.36875 2.9875 8 3.8375C8.63125 2.9875 9.64375 2.4375 10.775 2.4375C12.6938 2.4375 14.25 4 14.25 5.93125C14.25 10.3062 10.2 12.8875 8.3875 13.5062Z" fill="#F73179" stroke="#F73179" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                                                        </button>
                                                        <Image src={ImagesOffter4} alt="" />
                                                        <div className="position-absolute">
                                                            <div className="deal-title mb-0">FLAT DEAL  50% OFF</div>
                                                            <div className="deal-description">above  ₵249 </div>
                                                        </div>
                                                    </div>
                    
                                                </div>
                                                <div className="cardlower-box">
                                                    <div className="offer-name">Santoku</div>
                                                    <ul className="d-flex align-items-center list-unstyled m-0">
                                                        <li className='me-1'>
                                                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                        </li>
                                                        <li>4.2</li>
                                                        <li className="separator">•</li>
                                                        <li>25-30 mins</li>
                                                    </ul>
                                                    <p className="m-0">Mexican , Italian , African</p>
                                                    <Link href=""><p className="m-0">640 m drive to Accra Airport (ACC-Kotoka Intl.)</p></Link>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-auto">
                                            <div className="card-box-offer">
                                                <div className="cardthumbimg">
                                                    <div className="position-relative">
                                                        <button className="favorite-button">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.3875 13.5062C8.175 13.5812 7.825 13.5812 7.6125 13.5062C5.8 12.8875 1.75 10.3062 1.75 5.93125C1.75 4 3.30625 2.4375 5.225 2.4375C6.3625 2.4375 7.36875 2.9875 8 3.8375C8.63125 2.9875 9.64375 2.4375 10.775 2.4375C12.6938 2.4375 14.25 4 14.25 5.93125C14.25 10.3062 10.2 12.8875 8.3875 13.5062Z" fill="#F73179" stroke="#F73179" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                                                        </button>
                                                        <Image src={ImagesOffter1} alt="" />
                                                        <div className="position-absolute">
                                                            <div className="deal-title mb-0">FLAT DEAL  50% OFF</div>
                                                            <div className="deal-description">above  ₵249 </div>
                                                        </div>
                                                    </div>
                    
                                                </div>
                                                <div className="cardlower-box">
                                                    <div className="offer-name">Buka Restaurant</div>
                                                    <ul className="d-flex align-items-center list-unstyled m-0">
                                                        <li className='me-1'>
                                                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                        </li>
                                                        <li>4.2</li>
                                                        <li className="separator">•</li>
                                                        <li>25-30 mins</li>
                                                    </ul>
                                                    <p className="m-0">Mexican , Italian , African</p>
                                                    <Link href=""><p className="m-0">640 m drive to Accra Airport (ACC-Kotoka Intl.)</p></Link>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-auto">
                                            <div className="card-box-offer">
                                                <div className="cardthumbimg">
                                                    <div className="position-relative">
                                                        <button className="favorite-button">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.3875 13.5062C8.175 13.5812 7.825 13.5812 7.6125 13.5062C5.8 12.8875 1.75 10.3062 1.75 5.93125C1.75 4 3.30625 2.4375 5.225 2.4375C6.3625 2.4375 7.36875 2.9875 8 3.8375C8.63125 2.9875 9.64375 2.4375 10.775 2.4375C12.6938 2.4375 14.25 4 14.25 5.93125C14.25 10.3062 10.2 12.8875 8.3875 13.5062Z" fill="#F73179" stroke="#F73179" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                                                        </button>
                                                        <Image src={ImagesOffter1} alt="" />
                                                        <div className="position-absolute">
                                                            <div className="deal-title mb-0">FLAT DEAL  50% OFF</div>
                                                            <div className="deal-description">above  ₵249 </div>
                                                        </div>
                                                    </div>
                    
                                                </div>
                                                <div className="cardlower-box">
                                                    <div className="offer-name">Buka Restaurant</div>
                                                    <ul className="d-flex align-items-center list-unstyled m-0">
                                                        <li className='me-1'>
                                                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                        </li>
                                                        <li>4.2</li>
                                                        <li className="separator">•</li>
                                                        <li>25-30 mins</li>
                                                    </ul>
                                                    <p className="m-0">Mexican , Italian , African</p>
                                                    <Link href=""><p className="m-0">640 m drive to Accra Airport (ACC-Kotoka Intl.)</p></Link>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-auto">
                                            <div className="card-box-offer">
                                                <div className="cardthumbimg">
                                                    <div className="position-relative">
                                                        <button className="favorite-button">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.3875 13.5062C8.175 13.5812 7.825 13.5812 7.6125 13.5062C5.8 12.8875 1.75 10.3062 1.75 5.93125C1.75 4 3.30625 2.4375 5.225 2.4375C6.3625 2.4375 7.36875 2.9875 8 3.8375C8.63125 2.9875 9.64375 2.4375 10.775 2.4375C12.6938 2.4375 14.25 4 14.25 5.93125C14.25 10.3062 10.2 12.8875 8.3875 13.5062Z" fill="#F73179" stroke="#F73179" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                                                        </button>
                                                        <Image src={ImagesOffter1} alt="" />
                                                        <div className="position-absolute">
                                                            <div className="deal-title mb-0">FLAT DEAL  50% OFF</div>
                                                            <div className="deal-description">above  ₵249 </div>
                                                        </div>
                                                    </div>
                    
                                                </div>
                                                <div className="cardlower-box">
                                                    <div className="offer-name">Buka Restaurant</div>
                                                    <ul className="d-flex align-items-center list-unstyled m-0">
                                                        <li className='me-1'>
                                                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                        </li>
                                                        <li>4.2</li>
                                                        <li className="separator">•</li>
                                                        <li>25-30 mins</li>
                                                    </ul>
                                                    <p className="m-0">Mexican , Italian , African</p>
                                                    <Link href=""><p className="m-0">640 m drive to Accra Airport (ACC-Kotoka Intl.)</p></Link>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                            </div>
                        </Tab>
                        <Tab eventKey="completed" title="Completed">
                            <div className='tabs-booking-inner px-40'>
                                
                                <div className='row'>
                                    <div className='col-lg-4 col-md-6 mb-3'>
                                        <div className='tabs-booking-box'>
                                            <div className='top-heading-tabs'>
                                                <div className='d-flex heading-dis align-items-center gap-2 w-100 position-relative top-fixed-box'>
                                                    <div className='img-box'>
                                                        <Image alt="" src={BlogHeading01} />
                                                    </div>
                                                    <div className='text-box'>
                                                        <div className='top-text d-flex align-items-center gap-2'>
                                                            <h6>Buka Restaurant</h6>
                                                            <span>40-45 mins</span>
                                                        </div>
                                                        <div className='icons-txet d-flex align-items-center gap-2'>
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.2201 10.1986L10.2001 13.2186C8.96005 14.4586 6.94672 14.4586 5.70005 13.2186L2.77338 10.2919C1.53338 9.0519 1.53338 7.03857 2.77338 5.7919L5.80005 2.77857C6.43338 2.14523 7.30672 1.80523 8.20005 1.8519L11.5334 2.0119C12.8667 2.0719 13.9267 3.1319 13.9934 4.45857L14.1534 7.7919C14.1934 8.6919 13.8534 9.56523 13.2201 10.1986Z" fill="#652669"/><path opacity="0.4" d="M9.66677 8.0013C8.74629 8.0013 8.0001 7.25511 8.0001 6.33464C8.0001 5.41416 8.74629 4.66797 9.66677 4.66797C10.5872 4.66797 11.3334 5.41416 11.3334 6.33464C11.3334 7.25511 10.5872 8.0013 9.66677 8.0013Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>Buy1 get 1 +
                                                        </div>
                                                    </div>
                                                    <div className='heart-img'>
                                                        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g filter="url(#filter0_b_4196_23821)"><rect x="0.333374" width="24" height="24" rx="12" fill="#F6F6F6" fill-opacity="0.6"/><path d="M12.7209 17.5062C12.5084 17.5812 12.1584 17.5812 11.9459 17.5062C10.1334 16.8875 6.08337 14.3062 6.08337 9.93125C6.08337 8 7.63962 6.4375 9.55837 6.4375C10.6959 6.4375 11.7021 6.9875 12.3334 7.8375C12.9646 6.9875 13.9771 6.4375 15.1084 6.4375C17.0271 6.4375 18.5834 8 18.5834 9.93125C18.5834 14.3062 14.5334 16.8875 12.7209 17.5062Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></g><defs><filter id="filter0_b_4196_23821" x="-32.6666" y="-33" width="90" height="90" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feGaussianBlur in="BackgroundImageFix" stdDeviation="16.5"/><feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_4196_23821"/><feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_4196_23821" result="shape"/></filter></defs></svg>
                                                    </div>
                                                </div>
                                            </div>
                                            <div  ref={contentRef1}style={{height: "180px",overflow: "hidden",transition: "height 0.5s ease-in-out",}}>       
                                                <div className='disc-bottom-booking-tabs'>
                                                    <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                        <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                            <div className='list-visible'>
                                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                            </div>
                                                            <div className='text-box'>
                                                                <h6>Fried Wings -4 pcs</h6>
                                                                <span>₵7.00</span>
                                                            </div>
                                                        </div>
                                                        <div className='right-add-box'>
                                                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                        </div>
                                                    </div>
                                                    <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                        <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                            <div className='list-visible'>
                                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                            </div>
                                                            <div className='text-box'>
                                                                <h6>Peri Peri Strips</h6>
                                                                <span>₵24.00</span>
                                                            </div>
                                                        </div>
                                                        <div className='right-add-box'>
                                                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                        </div>
                                                    </div>
                                                    <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                        <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                            <div className='list-visible'>
                                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                            </div>
                                                            <div className='text-box'>
                                                                <h6>Black Grapes (Sharad)</h6>
                                                                <span>₵7.00</span>
                                                            </div>
                                                        </div>
                                                        <div className='right-add-box'>
                                                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                        </div>
                                                    </div>
                                                    <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                        <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                            <div className='list-visible'>
                                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                            </div>
                                                            <div className='text-box'>
                                                                <h6>Semi-ripe Papaya (Papita)</h6>
                                                                <span>₵7.00</span>
                                                            </div>
                                                        </div>
                                                        <div className='right-add-box'>
                                                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                        </div>
                                                    </div>
                                                    <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                        <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                            <div className='list-visible'>
                                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                            </div>
                                                            <div className='text-box'>
                                                                <h6>Black Grapes (Sharad)</h6>
                                                                <span>₵7.00</span>
                                                            </div>
                                                        </div>
                                                        <div className='right-add-box'>
                                                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                        </div>
                                                    </div>
                                                    <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                        <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                            <div className='list-visible'>
                                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                            </div>
                                                            <div className='text-box'>
                                                                <h6>Semi-ripe Papaya (Papita)</h6>
                                                                <span>₵7.00</span>
                                                            </div>
                                                        </div>
                                                        <div className='right-add-box'>
                                                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                        </div>
                                                    </div>
                                                    <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                        <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                            <div className='list-visible'>
                                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                            </div>
                                                            <div className='text-box'>
                                                                <h6>Black Grapes (Sharad)</h6>
                                                                <span>₵7.00</span>
                                                            </div>
                                                        </div>
                                                        <div className='right-add-box'>
                                                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                        </div>
                                                    </div>
                                                    <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                        <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                            <div className='list-visible'>
                                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                            </div>
                                                            <div className='text-box'>
                                                                <h6>Semi-ripe Papaya (Papita)</h6>
                                                                <span>₵7.00</span>
                                                            </div>
                                                        </div>
                                                        <div className='right-add-box'>
                                                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            <button onClick={() => toggleExpand(contentRef1, setExpanded1, expanded1)} className="btn btn-primary mt-2"> {expanded1 ? "Show Less" : "Show More"}</button>
                                            <div className='recoder-row'>
                                                <Link href="">
                                                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1.83325 1.33301H2.99326C3.71326 1.33301 4.27992 1.95301 4.21992 2.66634L3.66659 9.30634C3.57325 10.393 4.43325 11.3263 5.52658 11.3263H12.6266C13.5866 11.3263 14.4266 10.5397 14.4999 9.58634L14.8599 4.58634C14.9399 3.47968 14.0999 2.57967 12.9866 2.57967H4.37992" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                        <path d="M11.3333 14.6667C11.7936 14.6667 12.1667 14.2936 12.1667 13.8333C12.1667 13.3731 11.7936 13 11.3333 13C10.8731 13 10.5 13.3731 10.5 13.8333C10.5 14.2936 10.8731 14.6667 11.3333 14.6667Z" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                        <path d="M6.00008 14.6667C6.46032 14.6667 6.83341 14.2936 6.83341 13.8333C6.83341 13.3731 6.46032 13 6.00008 13C5.53984 13 5.16675 13.3731 5.16675 13.8333C5.16675 14.2936 5.53984 14.6667 6.00008 14.6667Z" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                        <path d="M6.5 5.33301H14.5" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                    </svg>
                                                    Reorder
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className='col-lg-4 col-md-6 mb-3'>
                                        <div className='tabs-booking-box'>
                                            <div className='top-heading-tabs'>
                                                <div className='d-flex heading-dis align-items-center gap-2 w-100 position-relative top-fixed-box'>
                                                    <div className='img-box'>
                                                        <Image alt="" src={BlogHeading01} />
                                                    </div>
                                                    <div className='text-box'>
                                                        <div className='top-text d-flex align-items-center gap-2'>
                                                            <h6>KFC</h6>
                                                            <span>20-30 mins</span>
                                                        </div>
                                                        <div className='icons-txet d-flex align-items-center gap-2'>
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.2201 10.1986L10.2001 13.2186C8.96005 14.4586 6.94672 14.4586 5.70005 13.2186L2.77338 10.2919C1.53338 9.0519 1.53338 7.03857 2.77338 5.7919L5.80005 2.77857C6.43338 2.14523 7.30672 1.80523 8.20005 1.8519L11.5334 2.0119C12.8667 2.0719 13.9267 3.1319 13.9934 4.45857L14.1534 7.7919C14.1934 8.6919 13.8534 9.56523 13.2201 10.1986Z" fill="#652669"/><path opacity="0.4" d="M9.66677 8.0013C8.74629 8.0013 8.0001 7.25511 8.0001 6.33464C8.0001 5.41416 8.74629 4.66797 9.66677 4.66797C10.5872 4.66797 11.3334 5.41416 11.3334 6.33464C11.3334 7.25511 10.5872 8.0013 9.66677 8.0013Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>Buy1 get 1 +
                                                        </div>
                                                    </div>
                                                    <div className='heart-img'>
                                                        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g filter="url(#filter0_b_4196_23821)"><rect x="0.333374" width="24" height="24" rx="12" fill="#F6F6F6" fill-opacity="0.6"/><path d="M12.7209 17.5062C12.5084 17.5812 12.1584 17.5812 11.9459 17.5062C10.1334 16.8875 6.08337 14.3062 6.08337 9.93125C6.08337 8 7.63962 6.4375 9.55837 6.4375C10.6959 6.4375 11.7021 6.9875 12.3334 7.8375C12.9646 6.9875 13.9771 6.4375 15.1084 6.4375C17.0271 6.4375 18.5834 8 18.5834 9.93125C18.5834 14.3062 14.5334 16.8875 12.7209 17.5062Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></g><defs><filter id="filter0_b_4196_23821" x="-32.6666" y="-33" width="90" height="90" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feGaussianBlur in="BackgroundImageFix" stdDeviation="16.5"/><feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_4196_23821"/><feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_4196_23821" result="shape"/></filter></defs></svg>
                                                    </div>
                                                </div>
                                            </div>
                                            <div  ref={contentRef1}style={{height: "180px",overflow: "hidden",transition: "height 0.5s ease-in-out",}}>
                                            <div className='disc-bottom-booking-tabs'>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" stroke-width="1.09474"/>
<circle cx="8.00004" cy="8.50041" r="3.78947" fill="#20A66A"/>
</svg>


                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Ultimate Saving Chicken Bucket</h6>
                                                            <span>₵728.57</span>
                                                        </div>
                                                    </div>
                                                    <div className='right-add-box'>
                                                        <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                    </div>
                                                </div>
                                               
                                                <div className='disc-bottom-booking-tabs'>
                                                    <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                        <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                            <div className='list-visible'>
                                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" stroke-width="1.09474"/>
    <circle cx="8.00004" cy="8.50041" r="3.78947" fill="#20A66A"/>
    </svg>


                                                            </div>
                                                            <div className='text-box'>
                                                                <h6>Hot Chicken Wings-4pc</h6>
                                                                <span>₵288.05</span>
                                                            </div>
                                                        </div>
                                                        <div className='right-add-box'>
                                                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                        </div>
                                                    </div>
                                                </div>
                                                 <div className='disc-bottom-booking-tabs'>
                                                    <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                        <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                            <div className='list-visible'>
                                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
    <rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" stroke-width="1.09474"/>
    <circle cx="8.00004" cy="8.50041" r="3.78947" fill="#20A66A"/>
    </svg>


                                                            </div>
                                                            <div className='text-box'>
                                                                <h6>Hot Chicken Wings-4pc</h6>
                                                                <span>₵288.05</span>
                                                            </div>
                                                        </div>
                                                        <div className='right-add-box'>
                                                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                        </div>
                                                    </div>
                                                </div>
                                               
                                            </div>
                                            </div>
                                            <button onClick={() => toggleExpand(contentRef1, setExpanded1, expanded1)} className="btn btn-primary mt-2"> {expanded1 ? "Show Less" : "Show More"}</button>
                                            <div className='recoder-row'>
                                                <Link href="">
                                                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1.83325 1.33301H2.99326C3.71326 1.33301 4.27992 1.95301 4.21992 2.66634L3.66659 9.30634C3.57325 10.393 4.43325 11.3263 5.52658 11.3263H12.6266C13.5866 11.3263 14.4266 10.5397 14.4999 9.58634L14.8599 4.58634C14.9399 3.47968 14.0999 2.57967 12.9866 2.57967H4.37992" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                        <path d="M11.3333 14.6667C11.7936 14.6667 12.1667 14.2936 12.1667 13.8333C12.1667 13.3731 11.7936 13 11.3333 13C10.8731 13 10.5 13.3731 10.5 13.8333C10.5 14.2936 10.8731 14.6667 11.3333 14.6667Z" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                        <path d="M6.00008 14.6667C6.46032 14.6667 6.83341 14.2936 6.83341 13.8333C6.83341 13.3731 6.46032 13 6.00008 13C5.53984 13 5.16675 13.3731 5.16675 13.8333C5.16675 14.2936 5.53984 14.6667 6.00008 14.6667Z" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                        <path d="M6.5 5.33301H14.5" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                    </svg>
                                                    Reorder
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className='col-lg-4 col-md-6 mb-3'>
                                        <div className='tabs-booking-box'>
                                            <div className='top-heading-tabs'>
                                                <div className='d-flex heading-dis align-items-center gap-2 w-100 position-relative top-fixed-box'>
                                                    <div className='img-box'>
                                                        <Image alt="" src={BlogHeading01} />
                                                    </div>
                                                    <div className='text-box'>
                                                        <div className='top-text d-flex align-items-center gap-2'>
                                                            <h6>Buka Restaurant</h6>
                                                            <span>40-45 mins</span>
                                                        </div>
                                                        <div className='icons-txet d-flex align-items-center gap-2'>
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.2201 10.1986L10.2001 13.2186C8.96005 14.4586 6.94672 14.4586 5.70005 13.2186L2.77338 10.2919C1.53338 9.0519 1.53338 7.03857 2.77338 5.7919L5.80005 2.77857C6.43338 2.14523 7.30672 1.80523 8.20005 1.8519L11.5334 2.0119C12.8667 2.0719 13.9267 3.1319 13.9934 4.45857L14.1534 7.7919C14.1934 8.6919 13.8534 9.56523 13.2201 10.1986Z" fill="#652669"/><path opacity="0.4" d="M9.66677 8.0013C8.74629 8.0013 8.0001 7.25511 8.0001 6.33464C8.0001 5.41416 8.74629 4.66797 9.66677 4.66797C10.5872 4.66797 11.3334 5.41416 11.3334 6.33464C11.3334 7.25511 10.5872 8.0013 9.66677 8.0013Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>Buy1 get 1 +
                                                        </div>
                                                    </div>
                                                    <div className='heart-img'>
                                                        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g filter="url(#filter0_b_4196_23821)"><rect x="0.333374" width="24" height="24" rx="12" fill="#F6F6F6" fill-opacity="0.6"/><path d="M12.7209 17.5062C12.5084 17.5812 12.1584 17.5812 11.9459 17.5062C10.1334 16.8875 6.08337 14.3062 6.08337 9.93125C6.08337 8 7.63962 6.4375 9.55837 6.4375C10.6959 6.4375 11.7021 6.9875 12.3334 7.8375C12.9646 6.9875 13.9771 6.4375 15.1084 6.4375C17.0271 6.4375 18.5834 8 18.5834 9.93125C18.5834 14.3062 14.5334 16.8875 12.7209 17.5062Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></g><defs><filter id="filter0_b_4196_23821" x="-32.6666" y="-33" width="90" height="90" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feGaussianBlur in="BackgroundImageFix" stdDeviation="16.5"/><feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_4196_23821"/><feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_4196_23821" result="shape"/></filter></defs></svg>
                                                    </div>
                                                </div>
                                            </div>
                                            <div  ref={contentRef1}style={{height: "180px",overflow: "hidden",transition: "height 0.5s ease-in-out",}}>
                                            <div className='disc-bottom-booking-tabs'>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Fried Wings -4 pcs</h6>
                                                            <span>₵7.00</span>
                                                        </div>
                                                    </div>
                                                    <div className='right-add-box'>
                                                        <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                    </div>
                                                </div>
                                            </div>
                                            </div>
                                            <button onClick={() => toggleExpand(contentRef1, setExpanded1, expanded1)} className="btn btn-primary mt-2"> {expanded1 ? "Show Less" : "Show More"}</button>
                                            <div className='recoder-row'>
                                                <Link href="">
                                                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1.83325 1.33301H2.99326C3.71326 1.33301 4.27992 1.95301 4.21992 2.66634L3.66659 9.30634C3.57325 10.393 4.43325 11.3263 5.52658 11.3263H12.6266C13.5866 11.3263 14.4266 10.5397 14.4999 9.58634L14.8599 4.58634C14.9399 3.47968 14.0999 2.57967 12.9866 2.57967H4.37992" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                        <path d="M11.3333 14.6667C11.7936 14.6667 12.1667 14.2936 12.1667 13.8333C12.1667 13.3731 11.7936 13 11.3333 13C10.8731 13 10.5 13.3731 10.5 13.8333C10.5 14.2936 10.8731 14.6667 11.3333 14.6667Z" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                        <path d="M6.00008 14.6667C6.46032 14.6667 6.83341 14.2936 6.83341 13.8333C6.83341 13.3731 6.46032 13 6.00008 13C5.53984 13 5.16675 13.3731 5.16675 13.8333C5.16675 14.2936 5.53984 14.6667 6.00008 14.6667Z" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                        <path d="M6.5 5.33301H14.5" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                    </svg>
                                                    Reorder
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Tab>
                        <Tab eventKey="cancelled" title="Cancelled">
                            <div className='tabs-booking-inner px-40'>
                                
                                <div className='row'>
                                    <div className='col-lg-4 col-md-6 mb-3'>
                                        <div className='tabs-booking-box'>
                                            <div className='top-heading-tabs'>
                                                <div className='d-flex heading-dis align-items-center gap-2 w-100 position-relative top-fixed-box'>
                                                    <div className='img-box'>
                                                        <Image alt="" src={BlogHeading01} />
                                                    </div>
                                                    <div className='text-box'>
                                                        <div className='top-text d-flex align-items-center gap-2'>
                                                            <h6>Buka Restaurant</h6>
                                                            <span>40-45 mins</span>
                                                        </div>
                                                        <div className='icons-txet d-flex align-items-center gap-2'>
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.2201 10.1986L10.2001 13.2186C8.96005 14.4586 6.94672 14.4586 5.70005 13.2186L2.77338 10.2919C1.53338 9.0519 1.53338 7.03857 2.77338 5.7919L5.80005 2.77857C6.43338 2.14523 7.30672 1.80523 8.20005 1.8519L11.5334 2.0119C12.8667 2.0719 13.9267 3.1319 13.9934 4.45857L14.1534 7.7919C14.1934 8.6919 13.8534 9.56523 13.2201 10.1986Z" fill="#652669"/><path opacity="0.4" d="M9.66677 8.0013C8.74629 8.0013 8.0001 7.25511 8.0001 6.33464C8.0001 5.41416 8.74629 4.66797 9.66677 4.66797C10.5872 4.66797 11.3334 5.41416 11.3334 6.33464C11.3334 7.25511 10.5872 8.0013 9.66677 8.0013Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>Buy1 get 1 +
                                                        </div>
                                                    </div>
                                                    <div className='heart-img'>
                                                        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g filter="url(#filter0_b_4196_23821)"><rect x="0.333374" width="24" height="24" rx="12" fill="#F6F6F6" fill-opacity="0.6"/><path d="M12.7209 17.5062C12.5084 17.5812 12.1584 17.5812 11.9459 17.5062C10.1334 16.8875 6.08337 14.3062 6.08337 9.93125C6.08337 8 7.63962 6.4375 9.55837 6.4375C10.6959 6.4375 11.7021 6.9875 12.3334 7.8375C12.9646 6.9875 13.9771 6.4375 15.1084 6.4375C17.0271 6.4375 18.5834 8 18.5834 9.93125C18.5834 14.3062 14.5334 16.8875 12.7209 17.5062Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></g><defs><filter id="filter0_b_4196_23821" x="-32.6666" y="-33" width="90" height="90" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feGaussianBlur in="BackgroundImageFix" stdDeviation="16.5"/><feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_4196_23821"/><feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_4196_23821" result="shape"/></filter></defs></svg>
                                                    </div>
                                                </div>
                                            </div>
                                            <div  ref={contentRef1}style={{height: "auto",overflow: "hidden",transition: "height 0.5s ease-in-out",}}>       
                                                <div className='disc-bottom-booking-tabs'>
                                                    <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                        <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                            <div className='list-visible'>
                                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                            </div>
                                                            <div className='text-box'>
                                                                <h6>Fried Wings -4 pcs</h6>
                                                                <span>₵7.00</span>
                                                            </div>
                                                        </div>
                                                        <div className='right-add-box'>
                                                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                        </div>
                                                    </div>
                                                    <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                        <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                            <div className='list-visible'>
                                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                            </div>
                                                            <div className='text-box'>
                                                                <h6>Peri Peri Strips</h6>
                                                                <span>₵24.00</span>
                                                            </div>
                                                        </div>
                                                        <div className='right-add-box'>
                                                            <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                        </div>
                                                    </div>
                                                    
                                                </div>
                                            </div>
                                            
                                            
                                            <div className='tabs-cancelled-inner'>
                                                    <div className='cancelled-box'>
                                                    
                                                    <div className='right-box-cancelled '>
                                                        <div className='mid-box w-100 mb-4'>
                                                            <div className='red-alert-box d-flex align-items-center gap-2'>
                                                                <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.3332 7.5013C11.3332 7.72232 11.2454 7.93428 11.0891 8.09056C10.9328 8.24684 10.7209 8.33464 10.4998 8.33464C10.2788 8.33464 10.0669 8.24684 9.91058 8.09056C9.7543 7.93428 9.6665 7.72232 9.6665 7.5013C9.6665 7.28029 9.7543 7.06833 9.91058 6.91205C10.0669 6.75577 10.2788 6.66797 10.4998 6.66797C10.7209 6.66797 10.9328 6.75577 11.0891 6.91205C11.2454 7.06833 11.3332 7.28029 11.3332 7.5013ZM10.4998 9.79297C10.6656 9.79297 10.8246 9.85882 10.9418 9.97603C11.059 10.0932 11.1248 10.2522 11.1248 10.418V14.5846C11.1248 14.7504 11.059 14.9094 10.9418 15.0266C10.8246 15.1438 10.6656 15.2096 10.4998 15.2096C10.3341 15.2096 10.1751 15.1438 10.0579 15.0266C9.94069 14.9094 9.87484 14.7504 9.87484 14.5846V10.418C9.87484 10.2522 9.94069 10.0932 10.0579 9.97603C10.1751 9.85882 10.3341 9.79297 10.4998 9.79297Z" fill="#E03C22"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12.3914 3.32622C12.181 3.01857 11.8988 2.76687 11.5692 2.59295C11.2395 2.41903 10.8725 2.32812 10.4998 2.32813C10.1271 2.32812 9.75998 2.41903 9.43034 2.59295C9.10071 2.76687 8.81847 3.01857 8.60809 3.32622L8.24809 3.85288C5.99323 7.15223 4.0557 10.6576 2.46143 14.3221L2.38643 14.4954C2.2556 14.7957 2.19715 15.1226 2.21579 15.4497C2.23443 15.7768 2.32965 16.0949 2.49376 16.3785C2.65787 16.662 2.88628 16.903 3.16061 17.0821C3.43493 17.2612 3.74749 17.3734 4.07309 17.4096C8.34423 17.8871 12.6553 17.8871 16.9264 17.4096C17.252 17.3734 17.5646 17.2612 17.8389 17.0821C18.1132 16.903 18.3417 16.662 18.5058 16.3785C18.6699 16.0949 18.7651 15.7768 18.7837 15.4497C18.8024 15.1226 18.7439 14.7957 18.6131 14.4954L18.5381 14.3221C16.9438 10.6576 15.0063 7.15223 12.7514 3.85288L12.3914 3.32622ZM9.63976 4.03122C9.73538 3.89132 9.86368 3.77685 10.0135 3.69776C10.1634 3.61866 10.3303 3.57732 10.4998 3.57732C10.6692 3.57732 10.8361 3.61866 10.986 3.69776C11.1358 3.77685 11.2641 3.89132 11.3598 4.03122L11.7198 4.55788C13.9303 7.79186 15.8293 11.2281 17.3914 14.8204L17.4664 14.9937C17.5192 15.1146 17.5428 15.2462 17.5354 15.3778C17.528 15.5095 17.4898 15.6376 17.4238 15.7518C17.3577 15.866 17.2658 15.963 17.1554 16.0352C17.045 16.1073 16.9192 16.1525 16.7881 16.1671C12.6089 16.6337 8.39059 16.6337 4.21143 16.1671C4.08027 16.1526 3.95436 16.1075 3.84384 16.0354C3.73332 15.9633 3.6413 15.8663 3.57519 15.7521C3.50909 15.6379 3.47077 15.5098 3.46331 15.378C3.45585 15.2463 3.47947 15.1146 3.53226 14.9937L3.60726 14.8204C5.17008 11.2282 7.06939 7.79209 9.27976 4.55788L9.63976 4.03122Z" fill="#E03C22"/></svg>
                                                                <p className='m-0'>Service Partner rejected your booking</p>
                                                            </div>
                                                        </div>
                                                        <div className='right-box'>
                                                            <div className='grey-box d-flex flex-wrap align-items-center justify-content-center'>
                                                                <div className='heading-top-box w-100'>
                                                                    <p>Service Partner Remarks</p>
                                                                </div>
                                                                <div className='text-box w-100'>
                                                                    <p>this cuisine is not available at the moment</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                        </div>
                                    </div>
                                    
                                    <div className='col-lg-4 col-md-6 mb-3'>
                                        <div className='tabs-booking-box'>
                                            <div className='top-heading-tabs'>
                                                <div className='d-flex heading-dis align-items-center gap-2 w-100 position-relative top-fixed-box'>
                                                    <div className='img-box'>
                                                        <Image alt="" src={BlogHeading01} />
                                                    </div>
                                                    <div className='text-box'>
                                                        <div className='top-text d-flex align-items-center gap-2'>
                                                            <h6>Buka Restaurant</h6>
                                                            <span>40-45 mins</span>
                                                        </div>
                                                        <div className='icons-txet d-flex align-items-center gap-2'>
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.2201 10.1986L10.2001 13.2186C8.96005 14.4586 6.94672 14.4586 5.70005 13.2186L2.77338 10.2919C1.53338 9.0519 1.53338 7.03857 2.77338 5.7919L5.80005 2.77857C6.43338 2.14523 7.30672 1.80523 8.20005 1.8519L11.5334 2.0119C12.8667 2.0719 13.9267 3.1319 13.9934 4.45857L14.1534 7.7919C14.1934 8.6919 13.8534 9.56523 13.2201 10.1986Z" fill="#652669"/><path opacity="0.4" d="M9.66677 8.0013C8.74629 8.0013 8.0001 7.25511 8.0001 6.33464C8.0001 5.41416 8.74629 4.66797 9.66677 4.66797C10.5872 4.66797 11.3334 5.41416 11.3334 6.33464C11.3334 7.25511 10.5872 8.0013 9.66677 8.0013Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>Buy1 get 1 +
                                                        </div>
                                                    </div>
                                                    <div className='heart-img'>
                                                        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g filter="url(#filter0_b_4196_23821)"><rect x="0.333374" width="24" height="24" rx="12" fill="#F6F6F6" fill-opacity="0.6"/><path d="M12.7209 17.5062C12.5084 17.5812 12.1584 17.5812 11.9459 17.5062C10.1334 16.8875 6.08337 14.3062 6.08337 9.93125C6.08337 8 7.63962 6.4375 9.55837 6.4375C10.6959 6.4375 11.7021 6.9875 12.3334 7.8375C12.9646 6.9875 13.9771 6.4375 15.1084 6.4375C17.0271 6.4375 18.5834 8 18.5834 9.93125C18.5834 14.3062 14.5334 16.8875 12.7209 17.5062Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></g><defs><filter id="filter0_b_4196_23821" x="-32.6666" y="-33" width="90" height="90" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feGaussianBlur in="BackgroundImageFix" stdDeviation="16.5"/><feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_4196_23821"/><feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_4196_23821" result="shape"/></filter></defs></svg>
                                                    </div>
                                                </div>
                                            </div>
                                            <div  ref={contentRef1}style={{height: "180px",overflow: "hidden",transition: "height 0.5s ease-in-out",}}>
                                            <div className='disc-bottom-booking-tabs'>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Fried Wings -4 pcs</h6>
                                                            <span>₵7.00</span>
                                                        </div>
                                                    </div>
                                                    <div className='right-add-box'>
                                                        <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                    </div>
                                                </div>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Peri Peri Strips</h6>
                                                            <span>₵24.00</span>
                                                        </div>
                                                    </div>
                                                    <div className='right-add-box'>
                                                        <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                    </div>
                                                </div>
                                            <div className='disc-bottom-booking-tabs'>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Fried Wings -4 pcs</h6>
                                                            <span>₵7.00</span>
                                                        </div>
                                                    </div>
                                                    <div className='right-add-box'>
                                                        <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                    </div>
                                                </div>
                                            </div>
                                            </div>
                                            </div>
                                            <button onClick={() => toggleExpand(contentRef1, setExpanded1, expanded1)} className="btn btn-primary mt-2"> {expanded1 ? "Show Less" : "Show More"}</button>
                                            <div className='recoder-row'>
                                                <Link href="">
                                                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1.83325 1.33301H2.99326C3.71326 1.33301 4.27992 1.95301 4.21992 2.66634L3.66659 9.30634C3.57325 10.393 4.43325 11.3263 5.52658 11.3263H12.6266C13.5866 11.3263 14.4266 10.5397 14.4999 9.58634L14.8599 4.58634C14.9399 3.47968 14.0999 2.57967 12.9866 2.57967H4.37992" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                        <path d="M11.3333 14.6667C11.7936 14.6667 12.1667 14.2936 12.1667 13.8333C12.1667 13.3731 11.7936 13 11.3333 13C10.8731 13 10.5 13.3731 10.5 13.8333C10.5 14.2936 10.8731 14.6667 11.3333 14.6667Z" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                        <path d="M6.00008 14.6667C6.46032 14.6667 6.83341 14.2936 6.83341 13.8333C6.83341 13.3731 6.46032 13 6.00008 13C5.53984 13 5.16675 13.3731 5.16675 13.8333C5.16675 14.2936 5.53984 14.6667 6.00008 14.6667Z" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                        <path d="M6.5 5.33301H14.5" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                    </svg>
                                                    Reorder
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    <div className='col-lg-4 col-md-6 mb-3'>
                                        <div className='tabs-booking-box'>
                                            <div className='top-heading-tabs'>
                                                <div className='d-flex heading-dis align-items-center gap-2 w-100 position-relative top-fixed-box'>
                                                    <div className='img-box'>
                                                        <Image alt="" src={BlogHeading01} />
                                                    </div>
                                                    <div className='text-box'>
                                                        <div className='top-text d-flex align-items-center gap-2'>
                                                            <h6>Buka Restaurant</h6>
                                                            <span>40-45 mins</span>
                                                        </div>
                                                        <div className='icons-txet d-flex align-items-center gap-2'>
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.2201 10.1986L10.2001 13.2186C8.96005 14.4586 6.94672 14.4586 5.70005 13.2186L2.77338 10.2919C1.53338 9.0519 1.53338 7.03857 2.77338 5.7919L5.80005 2.77857C6.43338 2.14523 7.30672 1.80523 8.20005 1.8519L11.5334 2.0119C12.8667 2.0719 13.9267 3.1319 13.9934 4.45857L14.1534 7.7919C14.1934 8.6919 13.8534 9.56523 13.2201 10.1986Z" fill="#652669"/><path opacity="0.4" d="M9.66677 8.0013C8.74629 8.0013 8.0001 7.25511 8.0001 6.33464C8.0001 5.41416 8.74629 4.66797 9.66677 4.66797C10.5872 4.66797 11.3334 5.41416 11.3334 6.33464C11.3334 7.25511 10.5872 8.0013 9.66677 8.0013Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>Buy1 get 1 +
                                                        </div>
                                                    </div>
                                                    <div className='heart-img'>
                                                        <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g filter="url(#filter0_b_4196_23821)"><rect x="0.333374" width="24" height="24" rx="12" fill="#F6F6F6" fill-opacity="0.6"/><path d="M12.7209 17.5062C12.5084 17.5812 12.1584 17.5812 11.9459 17.5062C10.1334 16.8875 6.08337 14.3062 6.08337 9.93125C6.08337 8 7.63962 6.4375 9.55837 6.4375C10.6959 6.4375 11.7021 6.9875 12.3334 7.8375C12.9646 6.9875 13.9771 6.4375 15.1084 6.4375C17.0271 6.4375 18.5834 8 18.5834 9.93125C18.5834 14.3062 14.5334 16.8875 12.7209 17.5062Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></g><defs><filter id="filter0_b_4196_23821" x="-32.6666" y="-33" width="90" height="90" filterUnits="userSpaceOnUse" color-interpolation-filters="sRGB"><feFlood flood-opacity="0" result="BackgroundImageFix"/><feGaussianBlur in="BackgroundImageFix" stdDeviation="16.5"/><feComposite in2="SourceAlpha" operator="in" result="effect1_backgroundBlur_4196_23821"/><feBlend mode="normal" in="SourceGraphic" in2="effect1_backgroundBlur_4196_23821" result="shape"/></filter></defs></svg>
                                                    </div>
                                                </div>
                                            </div>
                                            <div  ref={contentRef1}style={{height: "180px",overflow: "hidden",transition: "height 0.5s ease-in-out",}}>
                                            <div className='disc-bottom-booking-tabs'>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#BD2F18" stroke-width="1.09474"/>
<path d="M11.9924 10.605H4.84985L8.42017 5.44971L11.9924 10.605Z" fill="#BD2F18" stroke="#BD2F18" stroke-width="0.842105"/>
</svg>

                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Fried Wings -4 pcs</h6>
                                                            <span>₵7.00</span>
                                                        </div>
                                                    </div>
                                                    <div className='right-add-box'>
                                                        <svg width="29" height="29" viewBox="0 0 29 29" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.66669 14.5H19" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M14.3334 19.1654V9.83203" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.8334 26.1654H17.8334C23.6667 26.1654 26 23.832 26 17.9987V10.9987C26 5.16536 23.6667 2.83203 17.8334 2.83203H10.8334C5.00002 2.83203 2.66669 5.16536 2.66669 10.9987V17.9987C2.66669 23.832 5.00002 26.1654 10.8334 26.1654Z" stroke="#D1D1D1" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                    </div>
                                                </div>
                                            </div>
                                            </div>
                                            <button onClick={() => toggleExpand(contentRef1, setExpanded1, expanded1)} className="btn btn-primary mt-2"> {expanded1 ? "Show Less" : "Show More"}</button>
                                            <div className='recoder-row'>
                                                <Link href="">
                                                    <svg width="17" height="16" viewBox="0 0 17 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1.83325 1.33301H2.99326C3.71326 1.33301 4.27992 1.95301 4.21992 2.66634L3.66659 9.30634C3.57325 10.393 4.43325 11.3263 5.52658 11.3263H12.6266C13.5866 11.3263 14.4266 10.5397 14.4999 9.58634L14.8599 4.58634C14.9399 3.47968 14.0999 2.57967 12.9866 2.57967H4.37992" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                        <path d="M11.3333 14.6667C11.7936 14.6667 12.1667 14.2936 12.1667 13.8333C12.1667 13.3731 11.7936 13 11.3333 13C10.8731 13 10.5 13.3731 10.5 13.8333C10.5 14.2936 10.8731 14.6667 11.3333 14.6667Z" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                        <path d="M6.00008 14.6667C6.46032 14.6667 6.83341 14.2936 6.83341 13.8333C6.83341 13.3731 6.46032 13 6.00008 13C5.53984 13 5.16675 13.3731 5.16675 13.8333C5.16675 14.2936 5.53984 14.6667 6.00008 14.6667Z" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                        <path d="M6.5 5.33301H14.5" stroke="#410E44" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                    </svg>
                                                    Reorder
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Tab>
                    </Tabs>
                </div>
            </div>
        </div>
    </div>
  )
}

export default SquchmartBookingStatus