"use client";
import React, { useRef, useState } from 'react'
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import Link from "next/link";

import SimpleBar from "simplebar-react";
import "simplebar-react/dist/simplebar.min.css"

import Dropdown from 'react-bootstrap/Dropdown';

const FilterDesign = () => {
  return (
    <div className='filterDesign-sec px-40'>
        <div className='block-header '>
            <div className='d-flex align-item-center'>
              <h2 className='heading02 m-0'>Restaurants Offering Dine-In</h2>              
            </div>
          </div>
            <div className=' bg-dark-gray '>
            <div className='scrollbar-design-overflow'>
                <ul className="com-slider-box d-flex flex-wrap align-items-center gap-3 ">
                    <li>
                        <Link className="slider-box d-flex align-items-center gap-2 active-filter" href="">
                            <span className="item">2</span>
                            Filter
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M16.5 4.875H12" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/><path d="M4.5 4.875H1.5" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/><path d="M7.5 7.5C8.94975 7.5 10.125 6.32475 10.125 4.875C10.125 3.42525 8.94975 2.25 7.5 2.25C6.05025 2.25 4.875 3.42525 4.875 4.875C4.875 6.32475 6.05025 7.5 7.5 7.5Z" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/><path d="M16.5 13.125H13.5" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/><path d="M6 13.125H1.5" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.5 15.75C11.9497 15.75 13.125 14.5747 13.125 13.125C13.125 11.6753 11.9497 10.5 10.5 10.5C9.05025 10.5 7.875 11.6753 7.875 13.125C7.875 14.5747 9.05025 15.75 10.5 15.75Z" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/></svg>
                        </Link>
                    </li>
                    <li>
                        <Dropdown>
                            <Dropdown.Toggle variant="success" id="dropdown-basic">
                                Sort By
                            </Dropdown.Toggle>

                            <Dropdown.Menu>
                                <Dropdown.Item href="#/action-1">Sort By Price</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Sort By Offer</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </li>
                    <li>
                        <Link className="slider-box active-filter" href="">
                            Rating 4.0+
                            <span className='ms-2 align-self-start d-inline-flex'>
                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 8.55469L9 0.554688" stroke="#652669" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M9 8.55469L1 0.554688" stroke="#652669" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </span>
                        </Link>
                    </li>
                    <li>
                        <Link className="slider-box active-filter" href="">
                            Pure Veg
                            <span className='ms-2 align-self-start d-inline-flex'>
                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M1 8.55469L9 0.554688" stroke="#652669" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M9 8.55469L1 0.554688" stroke="#652669" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </span>
                        </Link>
                    </li>
                </ul>
                </div>
            </div>
    </div>
  )
}

export default FilterDesign