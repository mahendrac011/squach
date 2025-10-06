"use client";

import React, { useRef, useState } from 'react'
import Image from "next/image";

import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Dropdown from 'react-bootstrap/Dropdown';

import BlogHeading01 from '../../../../public/images/booking-tabs-heading-01.png'
import reorder01 from '../../../../public/images/reorder-img.png'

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
    <div className='tabs-mart-sec sec-gap pt-0'>
        <div className='container'>
            <div className='tabs-inner-booking'>
                <Tabs defaultActiveKey="active-box" id="justify-tab-example" className="mb-3" justify>
                    <Tab eventKey="active-box" title="Active">
                        <div className='tabs-booking-inner px-40'>
                            <div className='row'>
                                <div className='col-md-12'>
                                    <div className='list-buttton-top-box'>
                                        <ul className='d-flex flex-wrap align-items-center gap-2'>
                                            <li>
                                                <Link href="" className='btn btn-primary'>Favorites</Link>
                                            </li>
                                            <li>
                                                <Dropdown>
                                                    <Dropdown.Toggle variant="success" id="dropdown-basic">
                                                    Price 149-300
                                                    </Dropdown.Toggle>

                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#/action-1">Price 149-300</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-2">Price 149-300 action</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-3">Price 149-300 else</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </li>
                                            <li>
                                                <Link href="" className='btn btn-primary'>Price&#62;300</Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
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
                                                        <h6>Ubuntu Emporium</h6>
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
                                        <div  ref={contentRef1}style={{height: "240px",overflow: "hidden",transition: "height 0.5s ease-in-out",}}>       
                                            <div className='disc-bottom-booking-tabs'>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Premium Kinnow Orange</h6>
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
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Strawberry</h6>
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
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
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
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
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
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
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
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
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
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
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
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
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
                                                        <h6>Ubuntu Emporium</h6>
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
                                        <div className='disc-bottom-booking-tabs'>
                                            <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                    <div className='list-visible'>
                                                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
                                                    </div>
                                                    <div className='text-box'>
                                                        <h6>Premium Kinnow Orange</h6>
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
                                                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
                                                    </div>
                                                    <div className='text-box'>
                                                        <h6>Strawberry</h6>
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
                                                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
                                                    </div>
                                                    <div className='text-box'>
                                                        <h6>Premium Kinnow Orange</h6>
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
                                                        <h6>Ubuntu Emporium</h6>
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
                                        <div className='disc-bottom-booking-tabs'>
                                            <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                    <div className='list-visible'>
                                                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
                                                    </div>
                                                    <div className='text-box'>
                                                        <h6>Premium Kinnow Orange</h6>
                                                        <span>₵7.00</span>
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
                                                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
                                                    </div>
                                                    <div className='text-box'>
                                                        <h6>Premium Kinnow Orange</h6>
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
                            </div>
                        </div>
                    </Tab>
                    <Tab eventKey="favorite" title="Favorite">
                        <div className='tabs-booking-inner px-40'>
                            <div className='row'>
                                <div className='col-md-12'>
                                    <div className='list-buttton-top-box'>
                                        <ul className='d-flex flex-wrap align-items-center gap-2'>
                                            <li>
                                                <Link href="" className='btn btn-primary'>Favorites</Link>
                                            </li>
                                            <li>
                                                <Dropdown>
                                                    <Dropdown.Toggle variant="success" id="dropdown-basic">
                                                    Price 149-300
                                                    </Dropdown.Toggle>

                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#/action-1">Price 149-300</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-2">Price 149-300 action</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-3">Price 149-300 else</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                            </li>
                                            <li>
                                                <Link href="" className='btn btn-primary'>Price&#62;300</Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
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
                                                        <h6>Ubuntu Emporium</h6>
                                                        <span>40-45 mins</span>
                                                    </div>
                                                    <div className='icons-txet d-flex align-items-center gap-2'>
                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.2201 10.1986L10.2001 13.2186C8.96005 14.4586 6.94672 14.4586 5.70005 13.2186L2.77338 10.2919C1.53338 9.0519 1.53338 7.03857 2.77338 5.7919L5.80005 2.77857C6.43338 2.14523 7.30672 1.80523 8.20005 1.8519L11.5334 2.0119C12.8667 2.0719 13.9267 3.1319 13.9934 4.45857L14.1534 7.7919C14.1934 8.6919 13.8534 9.56523 13.2201 10.1986Z" fill="#652669"/><path opacity="0.4" d="M9.66677 8.0013C8.74629 8.0013 8.0001 7.25511 8.0001 6.33464C8.0001 5.41416 8.74629 4.66797 9.66677 4.66797C10.5872 4.66797 11.3334 5.41416 11.3334 6.33464C11.3334 7.25511 10.5872 8.0013 9.66677 8.0013Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>Buy1 get 1 +
                                                    </div>
                                                </div>
                                                <div className='heart-img'>
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.72075 13.5062C8.50825 13.5812 8.15825 13.5812 7.94575 13.5062C6.13325 12.8875 2.08325 10.3062 2.08325 5.93125C2.08325 4 3.6395 2.4375 5.55825 2.4375C6.69575 2.4375 7.702 2.9875 8.33325 3.8375C8.9645 2.9875 9.977 2.4375 11.1083 2.4375C13.027 2.4375 14.5833 4 14.5833 5.93125C14.5833 10.3062 10.5333 12.8875 8.72075 13.5062Z" fill="#F73179" stroke="#F73179" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                </div>
                                            </div>
                                        </div>
                                        <div ref={contentRef2}style={{height: "240px",overflow: "hidden",transition: "height 0.5s ease-in-out",}}>
                                            <div className='disc-bottom-booking-tabs'>
                                                <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                    <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                        <div className='list-visible'>
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Premium Kinnow Orange</h6>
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
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
                                                        </div>
                                                        <div className='text-box'>
                                                            <h6>Strawberry</h6>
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
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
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
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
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
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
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
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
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
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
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
                                                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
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
                                        <button onClick={() => toggleExpand(contentRef2, setExpanded2, expanded2)} className="btn btn-primary mt-2"> {expanded2 ? "Show Less" : "Show More"}</button>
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
                                                        <h6>Ubuntu Emporium</h6>
                                                        <span>40-45 mins</span>
                                                    </div>
                                                    <div className='icons-txet d-flex align-items-center gap-2'>
                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.2201 10.1986L10.2001 13.2186C8.96005 14.4586 6.94672 14.4586 5.70005 13.2186L2.77338 10.2919C1.53338 9.0519 1.53338 7.03857 2.77338 5.7919L5.80005 2.77857C6.43338 2.14523 7.30672 1.80523 8.20005 1.8519L11.5334 2.0119C12.8667 2.0719 13.9267 3.1319 13.9934 4.45857L14.1534 7.7919C14.1934 8.6919 13.8534 9.56523 13.2201 10.1986Z" fill="#652669"/><path opacity="0.4" d="M9.66677 8.0013C8.74629 8.0013 8.0001 7.25511 8.0001 6.33464C8.0001 5.41416 8.74629 4.66797 9.66677 4.66797C10.5872 4.66797 11.3334 5.41416 11.3334 6.33464C11.3334 7.25511 10.5872 8.0013 9.66677 8.0013Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>Buy1 get 1 +
                                                    </div>
                                                </div>
                                                <div className='heart-img'>
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.72075 13.5062C8.50825 13.5812 8.15825 13.5812 7.94575 13.5062C6.13325 12.8875 2.08325 10.3062 2.08325 5.93125C2.08325 4 3.6395 2.4375 5.55825 2.4375C6.69575 2.4375 7.702 2.9875 8.33325 3.8375C8.9645 2.9875 9.977 2.4375 11.1083 2.4375C13.027 2.4375 14.5833 4 14.5833 5.93125C14.5833 10.3062 10.5333 12.8875 8.72075 13.5062Z" fill="#F73179" stroke="#F73179" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='disc-bottom-booking-tabs'>
                                            <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                    <div className='list-visible'>
                                                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
                                                    </div>
                                                    <div className='text-box'>
                                                        <h6>Premium Kinnow Orange</h6>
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
                                                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
                                                    </div>
                                                    <div className='text-box'>
                                                        <h6>Strawberry</h6>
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
                                                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
                                                    </div>
                                                    <div className='text-box'>
                                                        <h6>Premium Kinnow Orange</h6>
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
                                                        <h6>Ubuntu Emporium</h6>
                                                        <span>40-45 mins</span>
                                                    </div>
                                                    <div className='icons-txet d-flex align-items-center gap-2'>
                                                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.2201 10.1986L10.2001 13.2186C8.96005 14.4586 6.94672 14.4586 5.70005 13.2186L2.77338 10.2919C1.53338 9.0519 1.53338 7.03857 2.77338 5.7919L5.80005 2.77857C6.43338 2.14523 7.30672 1.80523 8.20005 1.8519L11.5334 2.0119C12.8667 2.0719 13.9267 3.1319 13.9934 4.45857L14.1534 7.7919C14.1934 8.6919 13.8534 9.56523 13.2201 10.1986Z" fill="#652669"/><path opacity="0.4" d="M9.66677 8.0013C8.74629 8.0013 8.0001 7.25511 8.0001 6.33464C8.0001 5.41416 8.74629 4.66797 9.66677 4.66797C10.5872 4.66797 11.3334 5.41416 11.3334 6.33464C11.3334 7.25511 10.5872 8.0013 9.66677 8.0013Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>Buy1 get 1 +
                                                    </div>
                                                </div>
                                                <div className='heart-img'>
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.72075 13.5062C8.50825 13.5812 8.15825 13.5812 7.94575 13.5062C6.13325 12.8875 2.08325 10.3062 2.08325 5.93125C2.08325 4 3.6395 2.4375 5.55825 2.4375C6.69575 2.4375 7.702 2.9875 8.33325 3.8375C8.9645 2.9875 9.977 2.4375 11.1083 2.4375C13.027 2.4375 14.5833 4 14.5833 5.93125C14.5833 10.3062 10.5333 12.8875 8.72075 13.5062Z" fill="#F73179" stroke="#F73179" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='disc-bottom-booking-tabs'>
                                            <div className='bootom-list-booking d-flex align-items-center gap-2 justify-content-between mb-2'>
                                                <div className='left-texticons-box d-flex align-items-center gap-2'>
                                                    <div className='list-visible'>
                                                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
                                                    </div>
                                                    <div className='text-box'>
                                                        <h6>Premium Kinnow Orange</h6>
                                                        <span>₵7.00</span>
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
                                                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.547368" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="7.99998" cy="8.50041" r="3.78947" fill="#20A66A"/></svg>
                                                    </div>
                                                    <div className='text-box'>
                                                        <h6>Premium Kinnow Orange</h6>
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
                            </div>
                        </div>
                    </Tab>
                    <Tab eventKey="cancelled" title="Cancelled">
                        <div className='tabs-cancelled-inner px-40'>
                            <div className='row'>
                                <div className='col-md-12'>
                                    <div className='cancelled-box d-flex flex-wrap align-items-center justify-content-between gap-3 mb-2'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <Image src={reorder01} alt='' />
                                            </div>
                                            <div className='text-box'>
                                                <div className='top-text d-flex align-items-center gap-2'>
                                                    <h6>Fried Wings -4 pcs</h6>
                                                    <span>40-45 mins</span>
                                                </div>
                                                <div className='icons-txet d-flex align-items-center gap-2'>
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.2201 10.1986L10.2001 13.2186C8.96005 14.4586 6.94672 14.4586 5.70005 13.2186L2.77338 10.2919C1.53338 9.0519 1.53338 7.03857 2.77338 5.7919L5.80005 2.77857C6.43338 2.14523 7.30672 1.80523 8.20005 1.8519L11.5334 2.0119C12.8667 2.0719 13.9267 3.1319 13.9934 4.45857L14.1534 7.7919C14.1934 8.6919 13.8534 9.56523 13.2201 10.1986Z" fill="#652669"/><path opacity="0.4" d="M9.66677 8.0013C8.74629 8.0013 8.0001 7.25511 8.0001 6.33464C8.0001 5.41416 8.74629 4.66797 9.66677 4.66797C10.5872 4.66797 11.3334 5.41416 11.3334 6.33464C11.3334 7.25511 10.5872 8.0013 9.66677 8.0013Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>Buy1 get 1 +
                                                </div>
                                            </div>
                                        </div>
                                        <div className='right-box-cancelled  d-flex align-items-center gap-2 flex-wrap'>
                                            <div className='mid-box'>
                                                <div className='red-alert-box'>
                                                    <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.3332 7.5013C11.3332 7.72232 11.2454 7.93428 11.0891 8.09056C10.9328 8.24684 10.7209 8.33464 10.4998 8.33464C10.2788 8.33464 10.0669 8.24684 9.91058 8.09056C9.7543 7.93428 9.6665 7.72232 9.6665 7.5013C9.6665 7.28029 9.7543 7.06833 9.91058 6.91205C10.0669 6.75577 10.2788 6.66797 10.4998 6.66797C10.7209 6.66797 10.9328 6.75577 11.0891 6.91205C11.2454 7.06833 11.3332 7.28029 11.3332 7.5013ZM10.4998 9.79297C10.6656 9.79297 10.8246 9.85882 10.9418 9.97603C11.059 10.0932 11.1248 10.2522 11.1248 10.418V14.5846C11.1248 14.7504 11.059 14.9094 10.9418 15.0266C10.8246 15.1438 10.6656 15.2096 10.4998 15.2096C10.3341 15.2096 10.1751 15.1438 10.0579 15.0266C9.94069 14.9094 9.87484 14.7504 9.87484 14.5846V10.418C9.87484 10.2522 9.94069 10.0932 10.0579 9.97603C10.1751 9.85882 10.3341 9.79297 10.4998 9.79297Z" fill="#E03C22"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12.3914 3.32622C12.181 3.01857 11.8988 2.76687 11.5692 2.59295C11.2395 2.41903 10.8725 2.32812 10.4998 2.32813C10.1271 2.32812 9.75998 2.41903 9.43034 2.59295C9.10071 2.76687 8.81847 3.01857 8.60809 3.32622L8.24809 3.85288C5.99323 7.15223 4.0557 10.6576 2.46143 14.3221L2.38643 14.4954C2.2556 14.7957 2.19715 15.1226 2.21579 15.4497C2.23443 15.7768 2.32965 16.0949 2.49376 16.3785C2.65787 16.662 2.88628 16.903 3.16061 17.0821C3.43493 17.2612 3.74749 17.3734 4.07309 17.4096C8.34423 17.8871 12.6553 17.8871 16.9264 17.4096C17.252 17.3734 17.5646 17.2612 17.8389 17.0821C18.1132 16.903 18.3417 16.662 18.5058 16.3785C18.6699 16.0949 18.7651 15.7768 18.7837 15.4497C18.8024 15.1226 18.7439 14.7957 18.6131 14.4954L18.5381 14.3221C16.9438 10.6576 15.0063 7.15223 12.7514 3.85288L12.3914 3.32622ZM9.63976 4.03122C9.73538 3.89132 9.86368 3.77685 10.0135 3.69776C10.1634 3.61866 10.3303 3.57732 10.4998 3.57732C10.6692 3.57732 10.8361 3.61866 10.986 3.69776C11.1358 3.77685 11.2641 3.89132 11.3598 4.03122L11.7198 4.55788C13.9303 7.79186 15.8293 11.2281 17.3914 14.8204L17.4664 14.9937C17.5192 15.1146 17.5428 15.2462 17.5354 15.3778C17.528 15.5095 17.4898 15.6376 17.4238 15.7518C17.3577 15.866 17.2658 15.963 17.1554 16.0352C17.045 16.1073 16.9192 16.1525 16.7881 16.1671C12.6089 16.6337 8.39059 16.6337 4.21143 16.1671C4.08027 16.1526 3.95436 16.1075 3.84384 16.0354C3.73332 15.9633 3.6413 15.8663 3.57519 15.7521C3.50909 15.6379 3.47077 15.5098 3.46331 15.378C3.45585 15.2463 3.47947 15.1146 3.53226 14.9937L3.60726 14.8204C5.17008 11.2282 7.06939 7.79209 9.27976 4.55788L9.63976 4.03122Z" fill="#E03C22"/></svg>
                                                    <p>Service Partner rejected your booking</p>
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
                                    <div className='cancelled-box d-flex flex-wrap align-items-center justify-content-between gap-3 mb-2'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <Image src={reorder01} alt='' />
                                            </div>
                                            <div className='text-box'>
                                                <div className='top-text d-flex align-items-center gap-2'>
                                                    <h6>Fried Wings -4 pcs</h6>
                                                    <span>40-45 mins</span>
                                                </div>
                                                <div className='icons-txet d-flex align-items-center gap-2'>
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.2201 10.1986L10.2001 13.2186C8.96005 14.4586 6.94672 14.4586 5.70005 13.2186L2.77338 10.2919C1.53338 9.0519 1.53338 7.03857 2.77338 5.7919L5.80005 2.77857C6.43338 2.14523 7.30672 1.80523 8.20005 1.8519L11.5334 2.0119C12.8667 2.0719 13.9267 3.1319 13.9934 4.45857L14.1534 7.7919C14.1934 8.6919 13.8534 9.56523 13.2201 10.1986Z" fill="#652669"/><path opacity="0.4" d="M9.66677 8.0013C8.74629 8.0013 8.0001 7.25511 8.0001 6.33464C8.0001 5.41416 8.74629 4.66797 9.66677 4.66797C10.5872 4.66797 11.3334 5.41416 11.3334 6.33464C11.3334 7.25511 10.5872 8.0013 9.66677 8.0013Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>Buy1 get 1 +
                                                </div>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <div className='btn-top-border-box'>
                                                <Link href="" className='btn btn-box d-flex align-items-center gap-2'>
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.3335 8.0013C1.3335 5.4873 1.3335 4.22997 2.11483 3.4493C2.89616 2.66864 4.15283 2.66797 6.66683 2.66797H9.3335C11.8475 2.66797 13.1048 2.66797 13.8855 3.4493C14.6662 4.23064 14.6668 5.4873 14.6668 8.0013V9.33464C14.6668 11.8486 14.6668 13.106 13.8855 13.8866C13.1042 14.6673 11.8475 14.668 9.3335 14.668H6.66683C4.15283 14.668 2.8955 14.668 2.11483 13.8866C1.33416 13.1053 1.3335 11.8486 1.3335 9.33464V8.0013Z" stroke="#652669"/><path d="M4.66699 2.66797V1.66797M11.3337 2.66797V1.66797M1.66699 6.0013H14.3337" stroke="#652669" strokeLinecap="round"/><path d="M12 11.3333C12 11.5101 11.9298 11.6797 11.8047 11.8047C11.6797 11.9298 11.5101 12 11.3333 12C11.1565 12 10.987 11.9298 10.8619 11.8047C10.7369 11.6797 10.6667 11.5101 10.6667 11.3333C10.6667 11.1565 10.7369 10.987 10.8619 10.8619C10.987 10.7369 11.1565 10.6667 11.3333 10.6667C11.5101 10.6667 11.6797 10.7369 11.8047 10.8619C11.9298 10.987 12 11.1565 12 11.3333ZM12 8.66667C12 8.84348 11.9298 9.01305 11.8047 9.13807C11.6797 9.2631 11.5101 9.33333 11.3333 9.33333C11.1565 9.33333 10.987 9.2631 10.8619 9.13807C10.7369 9.01305 10.6667 8.84348 10.6667 8.66667C10.6667 8.48986 10.7369 8.32029 10.8619 8.19526C10.987 8.07024 11.1565 8 11.3333 8C11.5101 8 11.6797 8.07024 11.8047 8.19526C11.9298 8.32029 12 8.48986 12 8.66667ZM8.66667 11.3333C8.66667 11.5101 8.59643 11.6797 8.4714 11.8047C8.34638 11.9298 8.17681 12 8 12C7.82319 12 7.65362 11.9298 7.5286 11.8047C7.40357 11.6797 7.33333 11.5101 7.33333 11.3333C7.33333 11.1565 7.40357 10.987 7.5286 10.8619C7.65362 10.7369 7.82319 10.6667 8 10.6667C8.17681 10.6667 8.34638 10.7369 8.4714 10.8619C8.59643 10.987 8.66667 11.1565 8.66667 11.3333ZM8.66667 8.66667C8.66667 8.84348 8.59643 9.01305 8.4714 9.13807C8.34638 9.2631 8.17681 9.33333 8 9.33333C7.82319 9.33333 7.65362 9.2631 7.5286 9.13807C7.40357 9.01305 7.33333 8.84348 7.33333 8.66667C7.33333 8.48986 7.40357 8.32029 7.5286 8.19526C7.65362 8.07024 7.82319 8 8 8C8.17681 8 8.34638 8.07024 8.4714 8.19526C8.59643 8.32029 8.66667 8.48986 8.66667 8.66667ZM5.33333 11.3333C5.33333 11.5101 5.2631 11.6797 5.13807 11.8047C5.01305 11.9298 4.84348 12 4.66667 12C4.48986 12 4.32029 11.9298 4.19526 11.8047C4.07024 11.6797 4 11.5101 4 11.3333C4 11.1565 4.07024 10.987 4.19526 10.8619C4.32029 10.7369 4.48986 10.6667 4.66667 10.6667C4.84348 10.6667 5.01305 10.7369 5.13807 10.8619C5.2631 10.987 5.33333 11.1565 5.33333 11.3333ZM5.33333 8.66667C5.33333 8.84348 5.2631 9.01305 5.13807 9.13807C5.01305 9.2631 4.84348 9.33333 4.66667 9.33333C4.48986 9.33333 4.32029 9.2631 4.19526 9.13807C4.07024 9.01305 4 8.84348 4 8.66667C4 8.48986 4.07024 8.32029 4.19526 8.19526C4.32029 8.07024 4.48986 8 4.66667 8C4.84348 8 5.01305 8.07024 5.13807 8.19526C5.2631 8.32029 5.33333 8.48986 5.33333 8.66667Z" fill="#652669"/></svg>
                                                    Book again
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='cancelled-box d-flex flex-wrap align-items-center justify-content-between gap-3 mb-2'>
                                        <div className='left-box d-flex align-items-center gap-2'>
                                            <div className='img-box'>
                                                <Image src={reorder01} alt='' />
                                            </div>
                                            <div className='text-box'>
                                                <div className='top-text d-flex align-items-center gap-2'>
                                                    <h6>Fried Wings -4 pcs</h6>
                                                    <span>40-45 mins</span>
                                                </div>
                                                <div className='icons-txet d-flex align-items-center gap-2'>
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.2201 10.1986L10.2001 13.2186C8.96005 14.4586 6.94672 14.4586 5.70005 13.2186L2.77338 10.2919C1.53338 9.0519 1.53338 7.03857 2.77338 5.7919L5.80005 2.77857C6.43338 2.14523 7.30672 1.80523 8.20005 1.8519L11.5334 2.0119C12.8667 2.0719 13.9267 3.1319 13.9934 4.45857L14.1534 7.7919C14.1934 8.6919 13.8534 9.56523 13.2201 10.1986Z" fill="#652669"/><path opacity="0.4" d="M9.66677 8.0013C8.74629 8.0013 8.0001 7.25511 8.0001 6.33464C8.0001 5.41416 8.74629 4.66797 9.66677 4.66797C10.5872 4.66797 11.3334 5.41416 11.3334 6.33464C11.3334 7.25511 10.5872 8.0013 9.66677 8.0013Z" fill="white" stroke="white" strokeWidth="1.5" strokeLinecap="round"/></svg>Buy1 get 1 +
                                                </div>
                                            </div>
                                        </div>
                                        <div className='right-box'>
                                            <div className='btn-top-border-box'>
                                                <Link href="" className='btn btn-box d-flex align-items-center gap-2'>
                                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.3335 8.0013C1.3335 5.4873 1.3335 4.22997 2.11483 3.4493C2.89616 2.66864 4.15283 2.66797 6.66683 2.66797H9.3335C11.8475 2.66797 13.1048 2.66797 13.8855 3.4493C14.6662 4.23064 14.6668 5.4873 14.6668 8.0013V9.33464C14.6668 11.8486 14.6668 13.106 13.8855 13.8866C13.1042 14.6673 11.8475 14.668 9.3335 14.668H6.66683C4.15283 14.668 2.8955 14.668 2.11483 13.8866C1.33416 13.1053 1.3335 11.8486 1.3335 9.33464V8.0013Z" stroke="#652669"/><path d="M4.66699 2.66797V1.66797M11.3337 2.66797V1.66797M1.66699 6.0013H14.3337" stroke="#652669" strokeLinecap="round"/><path d="M12 11.3333C12 11.5101 11.9298 11.6797 11.8047 11.8047C11.6797 11.9298 11.5101 12 11.3333 12C11.1565 12 10.987 11.9298 10.8619 11.8047C10.7369 11.6797 10.6667 11.5101 10.6667 11.3333C10.6667 11.1565 10.7369 10.987 10.8619 10.8619C10.987 10.7369 11.1565 10.6667 11.3333 10.6667C11.5101 10.6667 11.6797 10.7369 11.8047 10.8619C11.9298 10.987 12 11.1565 12 11.3333ZM12 8.66667C12 8.84348 11.9298 9.01305 11.8047 9.13807C11.6797 9.2631 11.5101 9.33333 11.3333 9.33333C11.1565 9.33333 10.987 9.2631 10.8619 9.13807C10.7369 9.01305 10.6667 8.84348 10.6667 8.66667C10.6667 8.48986 10.7369 8.32029 10.8619 8.19526C10.987 8.07024 11.1565 8 11.3333 8C11.5101 8 11.6797 8.07024 11.8047 8.19526C11.9298 8.32029 12 8.48986 12 8.66667ZM8.66667 11.3333C8.66667 11.5101 8.59643 11.6797 8.4714 11.8047C8.34638 11.9298 8.17681 12 8 12C7.82319 12 7.65362 11.9298 7.5286 11.8047C7.40357 11.6797 7.33333 11.5101 7.33333 11.3333C7.33333 11.1565 7.40357 10.987 7.5286 10.8619C7.65362 10.7369 7.82319 10.6667 8 10.6667C8.17681 10.6667 8.34638 10.7369 8.4714 10.8619C8.59643 10.987 8.66667 11.1565 8.66667 11.3333ZM8.66667 8.66667C8.66667 8.84348 8.59643 9.01305 8.4714 9.13807C8.34638 9.2631 8.17681 9.33333 8 9.33333C7.82319 9.33333 7.65362 9.2631 7.5286 9.13807C7.40357 9.01305 7.33333 8.84348 7.33333 8.66667C7.33333 8.48986 7.40357 8.32029 7.5286 8.19526C7.65362 8.07024 7.82319 8 8 8C8.17681 8 8.34638 8.07024 8.4714 8.19526C8.59643 8.32029 8.66667 8.48986 8.66667 8.66667ZM5.33333 11.3333C5.33333 11.5101 5.2631 11.6797 5.13807 11.8047C5.01305 11.9298 4.84348 12 4.66667 12C4.48986 12 4.32029 11.9298 4.19526 11.8047C4.07024 11.6797 4 11.5101 4 11.3333C4 11.1565 4.07024 10.987 4.19526 10.8619C4.32029 10.7369 4.48986 10.6667 4.66667 10.6667C4.84348 10.6667 5.01305 10.7369 5.13807 10.8619C5.2631 10.987 5.33333 11.1565 5.33333 11.3333ZM5.33333 8.66667C5.33333 8.84348 5.2631 9.01305 5.13807 9.13807C5.01305 9.2631 4.84348 9.33333 4.66667 9.33333C4.48986 9.33333 4.32029 9.2631 4.19526 9.13807C4.07024 9.01305 4 8.84348 4 8.66667C4 8.48986 4.07024 8.32029 4.19526 8.19526C4.32029 8.07024 4.48986 8 4.66667 8C4.84348 8 5.01305 8.07024 5.13807 8.19526C5.2631 8.32029 5.33333 8.48986 5.33333 8.66667Z" fill="#652669"/></svg>
                                                    Book again
                                                </Link>
                                            </div>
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
  )
}

export default SquchmartBookingStatus