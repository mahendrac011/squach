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
import ImageCardExplore1 from "../../../../public/images/card-explore-img-1.png";
import Imageveg from "../../../../public/images/veg-img.png";
import ImageRatingstart from "../../../public/images/rating-star.png";
import ImageStar from "../../../../public/images/icon-star-rating.svg";

import Link from 'next/link';
import { Button } from 'react-bootstrap';
import ModalAddCustomerReviews from './ModalAddCustomerReviews';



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
const [showAddCustomerReviews, setAddCustomerReviews] = useState(false);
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
                                            <div className='d-flex align-items-center p-2 border-bottom date-remind-box'>
                                                <div className='date-time'>
                                                    Jan 24, 2025 - 05:00 PM
                                                </div>
                                                <div className='remind-me d-flex align-items-center gap-2 ms-auto'>
                                                    <label>Remind me</label>
                                                    <div className='swithc-toggle ms-auto'>
                                                        <div className="form-check form-switch">
                                                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                                                                            
                                            <div className='card-explore card-dine-wrap p-2'>
                                            <div className='d-flex'>
                                                <div className='imgthumb'>
                                                <div className='imgthumb-inner'>
                                                    <Image src={ImageCardExplore1} alt="" />
                                                    
                                                </div>
                                                </div>
                                                <div className='flex-grow-1 pt-1'>
                                                
                                                <div className='restaurant-name m-0'>
                                                    <div className='d-flex justify-content-between align-items-center'>
                                                        <h6 className='m-0  text-truncate'>Buka Restaurant...</h6>
                                                        <div className='restaurant-rating m-0'>
                                                            <span className="rating-value">
                                                            <Image src={ImageStar} alt="" />
                                                            </span>
                                                            <span>4.2</span>
                                                        </div>
                                                    </div>                                                        
                                                </div>
                                                <div className='d-flex justify-content-between'>
                                                    <div className='restaurant-price m-0'>₵24.00 for two</div>
                                                    <div className='restaurant-rating m-0'>
                                                        <span className="delivery-time m-0">4.0 km</span>
                                                    </div>
                                                </div>
                                                <p className='m-0'>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                                                </div>
                                            </div>
                                            </div>

                                            <div className='d-flex justify-content-between help-request-row '>
                                                
                                                <div className='request-cancellation'>
                                                    Request Cancellation
                                                </div>
                                                <div className='need-help d-flex align-items-center gap-2'>
                                                    Navigate
                                                </div>
                                            </div>


                                        </div>

                                    </div>

                                    <div className='col-lg-4 col-md-6 mb-3'>

                                        <div className='tabs-booking-box'>
                                            <div className='d-flex align-items-center p-2 border-bottom date-remind-box'>
                                                <div className='date-time'>
                                                    Jan 24, 2025 - 05:00 PM
                                                </div>
                                                <div className='remind-me d-flex align-items-center gap-2 ms-auto'>
                                                    <label>Remind me</label>
                                                    <div className='swithc-toggle ms-auto'>
                                                        <div className="form-check form-switch">
                                                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                                                                            
                                            <div className='card-explore card-dine-wrap p-2'>
                                            <div className='d-flex'>
                                                <div className='imgthumb'>
                                                <div className='imgthumb-inner'>
                                                    <Image src={ImageCardExplore1} alt="" />
                                                    
                                                </div>
                                                </div>
                                                <div className='flex-grow-1 pt-1'>
                                                
                                                <div className='restaurant-name m-0'>
                                                    <div className='d-flex justify-content-between align-items-center'>
                                                        <h6 className='m-0  text-truncate'>Buka Restaurant...</h6>
                                                        <div className='restaurant-rating m-0'>
                                                            <span className="rating-value">
                                                            <Image src={ImageStar} alt="" />
                                                            </span>
                                                            <span>4.2</span>
                                                        </div>
                                                    </div>                                                        
                                                </div>
                                                <div className='d-flex justify-content-between'>
                                                    <div className='restaurant-price m-0'>₵24.00 for two</div>
                                                    <div className='restaurant-rating m-0'>
                                                        <span className="delivery-time m-0">4.0 km</span>
                                                    </div>
                                                </div>
                                                <p className='m-0'>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                                                </div>
                                            </div>
                                            </div>

                                            <div className='d-flex justify-content-between help-request-row '>
                                                
                                                <div className='request-cancellation'>
                                                    Request Cancellation
                                                </div>
                                                <div className='need-help d-flex align-items-center gap-2'>
                                                    Navigate
                                                </div>
                                            </div>


                                        </div>

                                    </div>

                                    <div className='col-lg-4 col-md-6 mb-3'>

                                        <div className='tabs-booking-box'>
                                            <div className='d-flex align-items-center p-2 border-bottom date-remind-box'>
                                                <div className='date-time'>
                                                    Jan 24, 2025 - 05:00 PM
                                                </div>
                                                <div className='remind-me d-flex align-items-center gap-2 ms-auto'>
                                                    <label>Remind me</label>
                                                    <div className='swithc-toggle ms-auto'>
                                                        <div className="form-check form-switch">
                                                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                                                                            
                                            <div className='card-explore card-dine-wrap p-2'>
                                            <div className='d-flex'>
                                                <div className='imgthumb'>
                                                <div className='imgthumb-inner'>
                                                    <Image src={ImageCardExplore1} alt="" />
                                                    
                                                </div>
                                                </div>
                                                <div className='flex-grow-1 pt-1'>
                                                
                                                <div className='restaurant-name m-0'>
                                                    <div className='d-flex justify-content-between align-items-center'>
                                                        <h6 className='m-0  text-truncate'>Buka Restaurant...</h6>
                                                        <div className='restaurant-rating m-0'>
                                                            <span className="rating-value">
                                                            <Image src={ImageStar} alt="" />
                                                            </span>
                                                            <span>4.2</span>
                                                        </div>
                                                    </div>                                                        
                                                </div>
                                                <div className='d-flex justify-content-between'>
                                                    <div className='restaurant-price m-0'>₵24.00 for two</div>
                                                    <div className='restaurant-rating m-0'>
                                                        <span className="delivery-time m-0">4.0 km</span>
                                                    </div>
                                                </div>
                                                <p className='m-0'>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                                                </div>
                                            </div>
                                            </div>

                                            <div className='d-flex justify-content-between help-request-row '>
                                                
                                                <div className='request-cancellation'>
                                                    Request Cancellation
                                                </div>
                                                <div className='need-help d-flex align-items-center gap-2'>
                                                    Navigate
                                                </div>
                                            </div>


                                        </div>

                                    </div>

                                    <div className='col-lg-4 col-md-6 mb-3'>

                                        <div className='tabs-booking-box'>
                                            <div className='d-flex align-items-center p-2 border-bottom date-remind-box'>
                                                <div className='date-time'>
                                                    Jan 24, 2025 - 05:00 PM
                                                </div>
                                                <div className='remind-me d-flex align-items-center gap-2 ms-auto'>
                                                    <label>Remind me</label>
                                                    <div className='swithc-toggle ms-auto'>
                                                        <div className="form-check form-switch">
                                                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                                                                            
                                            <div className='card-explore card-dine-wrap p-2'>
                                            <div className='d-flex'>
                                                <div className='imgthumb'>
                                                <div className='imgthumb-inner'>
                                                    <Image src={ImageCardExplore1} alt="" />
                                                    
                                                </div>
                                                </div>
                                                <div className='flex-grow-1 pt-1'>
                                                
                                                <div className='restaurant-name m-0'>
                                                    <div className='d-flex justify-content-between align-items-center'>
                                                        <h6 className='m-0  text-truncate'>Buka Restaurant...</h6>
                                                        <div className='restaurant-rating m-0'>
                                                            <span className="rating-value">
                                                            <Image src={ImageStar} alt="" />
                                                            </span>
                                                            <span>4.2</span>
                                                        </div>
                                                    </div>                                                        
                                                </div>
                                                <div className='d-flex justify-content-between'>
                                                    <div className='restaurant-price m-0'>₵24.00 for two</div>
                                                    <div className='restaurant-rating m-0'>
                                                        <span className="delivery-time m-0">4.0 km</span>
                                                    </div>
                                                </div>
                                                <p className='m-0'>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                                                </div>
                                            </div>
                                            </div>

                                            <div className='d-flex justify-content-between help-request-row '>
                                                
                                                <div className='request-cancellation'>
                                                    Request Cancellation
                                                </div>
                                                <div className='need-help d-flex align-items-center gap-2'>
                                                    Navigate
                                                </div>
                                            </div>


                                        </div>

                                    </div>


                                    
                                    
                                </div>
                            </div>
                        </Tab>
                        <Tab eventKey="favorite" title="Favorite">
                            <div className="sec-offter-main sec-order-fav sec-card-fav-dine px-40">                                
                                    <div className="row">
                                        <div className="col-auto col-lg-4 col-md-6 mb-3">
                                            <div className="card-box-offer">
                                                <div className="cardthumbimg">
                                                    <div className="position-relative">
                                                        <button className="favorite-button">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.3875 13.5062C8.175 13.5812 7.825 13.5812 7.6125 13.5062C5.8 12.8875 1.75 10.3062 1.75 5.93125C1.75 4 3.30625 2.4375 5.225 2.4375C6.3625 2.4375 7.36875 2.9875 8 3.8375C8.63125 2.9875 9.64375 2.4375 10.775 2.4375C12.6938 2.4375 14.25 4 14.25 5.93125C14.25 10.3062 10.2 12.8875 8.3875 13.5062Z" fill="#F73179" stroke="#F73179" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                                                        </button>
                                                        <Image src={ImageCardExplore1} alt="" />
                                                        <div className="position-absolute">
                                                            <div className="deal-title mb-0">FLAT DEAL  50% OFF</div>
                                                            <div className="deal-description">above  ₵249 </div>
                                                        </div>
                                                    </div>
                    
                                                </div>
                                                <div className="cardlower-box">
                                                    <h6 className='green-color fs-12 d-flex gap-1 fw-bold'> 
                                                        <svg width="22" height="13" viewBox="0 0 22 13" fill="none" xmlns="http://www.w3.org/2000/svg">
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
                                                    <div className="restaurant-price m-0">₵24.00 for two</div>
                                                    <ul className="d-flex align-items-center list-unstyled m-0">
                                                        <li className='me-1'>
                                                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                        </li>
                                                        <li>4.2</li>
                                                        <li className="separator">•</li>
                                                        <li>4.0 km</li>
                                                    </ul>
                                                    <p className="m-0">Mexican , Italian , African</p>
                                                    <p className="m-0 text-truncate">640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-auto col-lg-4 col-md-6 mb-3">
                                            <div className="card-box-offer">
                                                <div className="cardthumbimg">
                                                    <div className="position-relative">
                                                        <button className="favorite-button">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.3875 13.5062C8.175 13.5812 7.825 13.5812 7.6125 13.5062C5.8 12.8875 1.75 10.3062 1.75 5.93125C1.75 4 3.30625 2.4375 5.225 2.4375C6.3625 2.4375 7.36875 2.9875 8 3.8375C8.63125 2.9875 9.64375 2.4375 10.775 2.4375C12.6938 2.4375 14.25 4 14.25 5.93125C14.25 10.3062 10.2 12.8875 8.3875 13.5062Z" fill="#F73179" stroke="#F73179" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                                                        </button>
                                                        <Image src={ImageCardExplore1} alt="" />
                                                        <div className="position-absolute">
                                                            <div className="deal-title mb-0">FLAT DEAL  50% OFF</div>
                                                            <div className="deal-description">above  ₵249 </div>
                                                        </div>
                                                    </div>
                    
                                                </div>
                                                <div className="cardlower-box">
                                                    <div className="offer-name fs-16">La Chaumiere</div>
                                                    <div className="restaurant-price m-0">₵24.00 for two</div>
                                                    <ul className="d-flex align-items-center list-unstyled m-0">
                                                        <li className='me-1'>
                                                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                        </li>
                                                        <li>4.2</li>
                                                        <li className="separator">•</li>
                                                        <li>4.0 km</li>
                                                    </ul>
                                                    <p className="m-0">Mexican , Italian , African</p>
                                                    <p className="m-0 text-truncate">640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-auto col-lg-4 col-md-6 mb-3">
                                            <div className="card-box-offer">
                                                <div className="cardthumbimg">
                                                    <div className="position-relative">
                                                        <button className="favorite-button">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.3875 13.5062C8.175 13.5812 7.825 13.5812 7.6125 13.5062C5.8 12.8875 1.75 10.3062 1.75 5.93125C1.75 4 3.30625 2.4375 5.225 2.4375C6.3625 2.4375 7.36875 2.9875 8 3.8375C8.63125 2.9875 9.64375 2.4375 10.775 2.4375C12.6938 2.4375 14.25 4 14.25 5.93125C14.25 10.3062 10.2 12.8875 8.3875 13.5062Z" fill="#F73179" stroke="#F73179" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                                                        </button>
                                                        <Image src={ImageCardExplore1} alt="" />
                                                        <div className="position-absolute">
                                                            <div className="deal-title mb-0">FLAT DEAL  50% OFF</div>
                                                            <div className="deal-description">above  ₵249 </div>
                                                        </div>
                                                    </div>
                    
                                                </div>
                                                <div className="cardlower-box">
                                                    <div className="offer-name fs-16">The Chop Bar</div>
                                                    <div className="restaurant-price m-0">₵24.00 for two</div>
                                                    <ul className="d-flex align-items-center list-unstyled m-0">
                                                        <li className='me-1'>
                                                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                        </li>
                                                        <li>4.2</li>
                                                        <li className="separator">•</li>
                                                        <li>4.0 km</li>
                                                    </ul>
                                                     <p className="m-0">Mexican , Italian , African</p>
                                                    <p className="m-0 text-truncate">640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-auto col-lg-4 col-md-6 mb-3">
                                            <div className="card-box-offer">
                                                <div className="cardthumbimg">
                                                    <div className="position-relative">
                                                        <button className="favorite-button">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.3875 13.5062C8.175 13.5812 7.825 13.5812 7.6125 13.5062C5.8 12.8875 1.75 10.3062 1.75 5.93125C1.75 4 3.30625 2.4375 5.225 2.4375C6.3625 2.4375 7.36875 2.9875 8 3.8375C8.63125 2.9875 9.64375 2.4375 10.775 2.4375C12.6938 2.4375 14.25 4 14.25 5.93125C14.25 10.3062 10.2 12.8875 8.3875 13.5062Z" fill="#F73179" stroke="#F73179" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                                                        </button>
                                                        <Image src={ImageCardExplore1} alt="" />
                                                        <div className="position-absolute">
                                                            <div className="deal-title mb-0">FLAT DEAL  50% OFF</div>
                                                            <div className="deal-description">above  ₵249 </div>
                                                        </div>
                                                    </div>
                    
                                                </div>
                                                <div className="cardlower-box">
                                                    <div className="offer-name fs-16">Santoku</div>
                                                    <div className="restaurant-price m-0">₵24.00 for two</div>
                                                    <ul className="d-flex align-items-center list-unstyled m-0">
                                                        <li className='me-1'>
                                                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                        </li>
                                                        <li>4.2</li>
                                                        <li className="separator">•</li>
                                                        <li>4.0 km</li>
                                                    </ul>
                                                    <p className="m-0">Mexican , Italian , African</p>
                                                    <p className="m-0 text-truncate">640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>
                                                </div>
                                            </div>
                                        </div>
                                        <div className="col-auto col-lg-4 col-md-6 mb-3">
                                            <div className="card-box-offer">
                                                <div className="cardthumbimg">
                                                    <div className="position-relative">
                                                        <button className="favorite-button">
                                                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M8.3875 13.5062C8.175 13.5812 7.825 13.5812 7.6125 13.5062C5.8 12.8875 1.75 10.3062 1.75 5.93125C1.75 4 3.30625 2.4375 5.225 2.4375C6.3625 2.4375 7.36875 2.9875 8 3.8375C8.63125 2.9875 9.64375 2.4375 10.775 2.4375C12.6938 2.4375 14.25 4 14.25 5.93125C14.25 10.3062 10.2 12.8875 8.3875 13.5062Z" fill="#F73179" stroke="#F73179" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                                                        </button>
                                                        <Image src={ImageCardExplore1} alt="" />
                                                        <div className="position-absolute">
                                                            <div className="deal-title mb-0">FLAT DEAL  50% OFF</div>
                                                            <div className="deal-description">above  ₵249 </div>
                                                        </div>
                                                    </div>
                    
                                                </div>
                                                <div className="cardlower-box">
                                                    <div className="offer-name fs-16">Buka Restaurant</div>
                                                    <div className="restaurant-price m-0">₵24.00 for two</div>
                                                    <ul className="d-flex align-items-center list-unstyled m-0">
                                                        <li className='me-1'>
                                                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                        </li>
                                                        <li>4.2</li>
                                                        <li className="separator">•</li>
                                                        <li>4.0 km</li>
                                                    </ul>
                                                    <p className="m-0">Mexican , Italian , African</p>
                                                    <p className="m-0 text-truncate">640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>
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
                                            <div className='d-flex align-items-center p-2 border-bottom date-remind-box'>
                                                <div className='date-time'>
                                                    Jan 24, 2025 - 05:00 PM
                                                </div>
                                                <div className='remind-me d-flex align-items-center gap-2 ms-auto'>
                                                    <label>Remind me</label>
                                                    <div className='swithc-toggle ms-auto'>
                                                        <div className="form-check form-switch">
                                                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                                                                            
                                            <div className='card-explore card-dine-wrap p-2'>
                                            <div className='d-flex'>
                                                <div className='imgthumb'>
                                                <div className='imgthumb-inner'>
                                                    <Image src={ImageCardExplore1} alt="" />
                                                    
                                                </div>
                                                </div>
                                                <div className='flex-grow-1 pt-1'>
                                                
                                                <div className='restaurant-name m-0'>
                                                    <div className='d-flex justify-content-between align-items-center'>
                                                        <h6 className='m-0  text-truncate'>Buka Restaurant...</h6>
                                                        <div className='restaurant-rating m-0'>
                                                            <span className="rating-value">
                                                            <Image src={ImageStar} alt="" />
                                                            </span>
                                                            <span>4.2</span>
                                                        </div>
                                                    </div>                                                        
                                                </div>
                                                <div className='d-flex justify-content-between'>
                                                    <div className='restaurant-price m-0'>₵24.00 for two</div>
                                                    <div className='restaurant-rating m-0'>
                                                        <span className="delivery-time m-0">4.0 km</span>
                                                    </div>
                                                </div>
                                                <p className='m-0'>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                                                </div>
                                            </div>
                                            </div>

                                            <div className='d-flex justify-content-center help-request-row '>
                                                <div className='share-your-review  me-auto cursor-pointer' onClick={() => setAddCustomerReviews(true)}>
                                                    Share Your Review
                                                </div>
                                                <div className='Book-again'>
                                                    Book Again
                                                </div>                                                
                                            </div>


                                        </div>

                                    </div>

                                    <div className='col-lg-4 col-md-6 mb-3'>

                                        <div className='tabs-booking-box'>
                                            <div className='d-flex align-items-center p-2 border-bottom date-remind-box'>
                                                <div className='date-time'>
                                                    Jan 24, 2025 - 05:00 PM
                                                </div>
                                                <div className='remind-me d-flex align-items-center gap-2 ms-auto'>
                                                    <label>Remind me</label>
                                                    <div className='swithc-toggle ms-auto'>
                                                        <div className="form-check form-switch">
                                                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                                                                            
                                            <div className='card-explore card-dine-wrap p-2'>
                                            <div className='d-flex'>
                                                <div className='imgthumb'>
                                                <div className='imgthumb-inner'>
                                                    <Image src={ImageCardExplore1} alt="" />
                                                    
                                                </div>
                                                </div>
                                                <div className='flex-grow-1 pt-1'>
                                                
                                                <div className='restaurant-name m-0'>
                                                    <div className='d-flex justify-content-between align-items-center'>
                                                        <h6 className='m-0  text-truncate'>Buka Restaurant...</h6>
                                                        <div className='restaurant-rating m-0'>
                                                            <span className="rating-value">
                                                            <Image src={ImageStar} alt="" />
                                                            </span>
                                                            <span>4.2</span>
                                                        </div>
                                                    </div>                                                        
                                                </div>
                                                <div className='d-flex justify-content-between'>
                                                    <div className='restaurant-price m-0'>₵24.00 for two</div>
                                                    <div className='restaurant-rating m-0'>
                                                        <span className="delivery-time m-0">4.0 km</span>
                                                    </div>
                                                </div>
                                                <p className='m-0'>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                                                </div>
                                            </div>
                                            </div>

                                            <div className='d-flex justify-content-center help-request-row '>
                                                <div className='Book-again'>
                                                    Book Again
                                                </div>                                                
                                            </div>


                                        </div>

                                    </div>

                                    <div className='col-lg-4 col-md-6 mb-3'>

                                        <div className='tabs-booking-box'>
                                            <div className='d-flex align-items-center p-2 border-bottom date-remind-box'>
                                                <div className='date-time'>
                                                    Jan 24, 2025 - 05:00 PM
                                                </div>
                                                <div className='remind-me d-flex align-items-center gap-2 ms-auto'>
                                                    <label>Remind me</label>
                                                    <div className='swithc-toggle ms-auto'>
                                                        <div className="form-check form-switch">
                                                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                                                                            
                                            <div className='card-explore card-dine-wrap p-2'>
                                            <div className='d-flex'>
                                                <div className='imgthumb'>
                                                <div className='imgthumb-inner'>
                                                    <Image src={ImageCardExplore1} alt="" />
                                                    
                                                </div>
                                                </div>
                                                <div className='flex-grow-1 pt-1'>
                                                
                                                <div className='restaurant-name m-0'>
                                                    <div className='d-flex justify-content-between align-items-center'>
                                                        <h6 className='m-0  text-truncate'>Buka Restaurant...</h6>
                                                        <div className='restaurant-rating m-0'>
                                                            <span className="rating-value">
                                                            <Image src={ImageStar} alt="" />
                                                            </span>
                                                            <span>4.2</span>
                                                        </div>
                                                    </div>                                                        
                                                </div>
                                                <div className='d-flex justify-content-between'>
                                                    <div className='restaurant-price m-0'>₵24.00 for two</div>
                                                    <div className='restaurant-rating m-0'>
                                                        <span className="delivery-time m-0">4.0 km</span>
                                                    </div>
                                                </div>
                                                <p className='m-0'>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                                                </div>
                                            </div>
                                            </div>

                                            <div className='d-flex justify-content-center help-request-row '>
                                                <div className='Book-again'>
                                                    Book Again
                                                </div>                                                
                                            </div>


                                        </div>

                                    </div>

                                    <div className='col-lg-4 col-md-6 mb-3'>

                                        <div className='tabs-booking-box'>
                                            <div className='d-flex align-items-center p-2 border-bottom date-remind-box'>
                                                <div className='date-time'>
                                                    Jan 24, 2025 - 05:00 PM
                                                </div>
                                                <div className='remind-me d-flex align-items-center gap-2 ms-auto'>
                                                    <label>Remind me</label>
                                                    <div className='swithc-toggle ms-auto'>
                                                        <div className="form-check form-switch">
                                                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                                                                            
                                            <div className='card-explore card-dine-wrap p-2'>
                                            <div className='d-flex'>
                                                <div className='imgthumb'>
                                                <div className='imgthumb-inner'>
                                                    <Image src={ImageCardExplore1} alt="" />
                                                    
                                                </div>
                                                </div>
                                                <div className='flex-grow-1 pt-1'>
                                                
                                                <div className='restaurant-name m-0'>
                                                    <div className='d-flex justify-content-between align-items-center'>
                                                        <h6 className='m-0  text-truncate'>Buka Restaurant...</h6>
                                                        <div className='restaurant-rating m-0'>
                                                            <span className="rating-value">
                                                            <Image src={ImageStar} alt="" />
                                                            </span>
                                                            <span>4.2</span>
                                                        </div>
                                                    </div>                                                        
                                                </div>
                                                <div className='d-flex justify-content-between'>
                                                    <div className='restaurant-price m-0'>₵24.00 for two</div>
                                                    <div className='restaurant-rating m-0'>
                                                        <span className="delivery-time m-0">4.0 km</span>
                                                    </div>
                                                </div>
                                                <p className='m-0'>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

                                                </div>
                                            </div>
                                            </div>

                                            <div className='d-flex justify-content-center help-request-row '>
                                                <div className='Book-again'>
                                                    Book Again
                                                </div>                                                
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
                                            <div className='d-flex align-items-center p-2 border-bottom date-remind-box'>
                                                <div className='date-time'>
                                                    Jan 24, 2025 - 05:00 PM
                                                </div>
                                                <div className='remind-me d-flex align-items-center gap-2 ms-auto'>
                                                    <label>Remind me</label>
                                                    <div className='swithc-toggle ms-auto'>
                                                        <div className="form-check form-switch">
                                                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                                                                            
                                            <div className='card-explore card-dine-wrap p-2'>
                                            <div className='d-flex'>
                                                <div className='imgthumb'>
                                                <div className='imgthumb-inner'>
                                                    <Image src={ImageCardExplore1} alt="" />
                                                    
                                                </div>
                                                </div>
                                                <div className='flex-grow-1 pt-1'>
                                                
                                                <div className='restaurant-name m-0'>
                                                    <div className='d-flex justify-content-between align-items-center'>
                                                        <h6 className='m-0  text-truncate'>Buka Restaurant...</h6>
                                                        <div className='restaurant-rating m-0'>
                                                            <span className="rating-value">
                                                            <Image src={ImageStar} alt="" />
                                                            </span>
                                                            <span>4.2</span>
                                                        </div>
                                                    </div>                                                        
                                                </div>
                                                <div className='d-flex justify-content-between'>
                                                    <div className='restaurant-price m-0'>₵24.00 for two</div>
                                                    <div className='restaurant-rating m-0'>
                                                        <span className="delivery-time m-0">4.0 km</span>
                                                    </div>
                                                </div>
                                                <p className='m-0'>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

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
                                                                    <p>Tables are not available at the moment</p>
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
                                            <div className='d-flex align-items-center p-2 border-bottom date-remind-box'>
                                                <div className='date-time'>
                                                    Jan 24, 2025 - 05:00 PM
                                                </div>
                                                <div className='remind-me d-flex align-items-center gap-2 ms-auto'>
                                                    <label>Remind me</label>
                                                    <div className='swithc-toggle ms-auto'>
                                                        <div className="form-check form-switch">
                                                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                                                                            
                                            <div className='card-explore card-dine-wrap p-2'>
                                            <div className='d-flex'>
                                                <div className='imgthumb'>
                                                <div className='imgthumb-inner'>
                                                    <Image src={ImageCardExplore1} alt="" />
                                                    
                                                </div>
                                                </div>
                                                <div className='flex-grow-1 pt-1'>
                                                
                                                <div className='restaurant-name m-0'>
                                                    <div className='d-flex justify-content-between align-items-center'>
                                                        <h6 className='m-0  text-truncate'>Buka Restaurant...</h6>
                                                        <div className='restaurant-rating m-0'>
                                                            <span className="rating-value">
                                                            <Image src={ImageStar} alt="" />
                                                            </span>
                                                            <span>4.2</span>
                                                        </div>
                                                    </div>                                                        
                                                </div>
                                                <div className='d-flex justify-content-between'>
                                                    <div className='restaurant-price m-0'>₵24.00 for two</div>
                                                    <div className='restaurant-rating m-0'>
                                                        <span className="delivery-time m-0">4.0 km</span>
                                                    </div>
                                                </div>
                                                <p className='m-0'>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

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
                                                                    <p>Tables are not available at the moment</p>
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
                                            <div className='d-flex align-items-center p-2 border-bottom date-remind-box'>
                                                <div className='date-time'>
                                                    Jan 24, 2025 - 05:00 PM
                                                </div>
                                                <div className='remind-me d-flex align-items-center gap-2 ms-auto'>
                                                    <label>Remind me</label>
                                                    <div className='swithc-toggle ms-auto'>
                                                        <div className="form-check form-switch">
                                                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>

                                                                                            
                                            <div className='card-explore card-dine-wrap p-2'>
                                            <div className='d-flex'>
                                                <div className='imgthumb'>
                                                <div className='imgthumb-inner'>
                                                    <Image src={ImageCardExplore1} alt="" />
                                                    
                                                </div>
                                                </div>
                                                <div className='flex-grow-1 pt-1'>
                                                
                                                <div className='restaurant-name m-0'>
                                                    <div className='d-flex justify-content-between align-items-center'>
                                                        <h6 className='m-0  text-truncate'>Buka Restaurant...</h6>
                                                        <div className='restaurant-rating m-0'>
                                                            <span className="rating-value">
                                                            <Image src={ImageStar} alt="" />
                                                            </span>
                                                            <span>4.2</span>
                                                        </div>
                                                    </div>                                                        
                                                </div>
                                                <div className='d-flex justify-content-between'>
                                                    <div className='restaurant-price m-0'>₵24.00 for two</div>
                                                    <div className='restaurant-rating m-0'>
                                                        <span className="delivery-time m-0">4.0 km</span>
                                                    </div>
                                                </div>
                                                <p className='m-0'>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>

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
                                                                    <p>Tables are not available at the moment</p>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    </div>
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
        <ModalAddCustomerReviews show={showAddCustomerReviews} handleClose={() => setAddCustomerReviews(false)}/>
    </div>
  )
}

export default SquchmartBookingStatus