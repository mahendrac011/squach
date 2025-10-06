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
import MartFiltersModal from "./MartFiltersModal";


const SearchSortFilter = () => {
     const [showMartFilter, setShowMartFilter] = useState(false);
 
  return (
    <div className="card-filter-short">
            <ul className="list-unstyled d-flex align-items-center m-0">
                <li>
                    <button className='toggle-filter btn' onClick={() => setShowMartFilter(true)}>
                        Filter <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16.5 4.875H12" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M4.5 4.875H1.5" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M7.5 7.5C8.94975 7.5 10.125 6.32475 10.125 4.875C10.125 3.42525 8.94975 2.25 7.5 2.25C6.05025 2.25 4.875 3.42525 4.875 4.875C4.875 6.32475 6.05025 7.5 7.5 7.5Z" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M16.5 13.125H13.5" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M6 13.125H1.5" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M10.5 15.75C11.9497 15.75 13.125 14.5747 13.125 13.125C13.125 11.6753 11.9497 10.5 10.5 10.5C9.05025 10.5 7.875 11.6753 7.875 13.125C7.875 14.5747 9.05025 15.75 10.5 15.75Z" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </button>
                        {/* <Link href="" className="toggle-filter btn">Filter <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16.5 4.875H12" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M4.5 4.875H1.5" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M7.5 7.5C8.94975 7.5 10.125 6.32475 10.125 4.875C10.125 3.42525 8.94975 2.25 7.5 2.25C6.05025 2.25 4.875 3.42525 4.875 4.875C4.875 6.32475 6.05025 7.5 7.5 7.5Z" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M16.5 13.125H13.5" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M6 13.125H1.5" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M10.5 15.75C11.9497 15.75 13.125 14.5747 13.125 13.125C13.125 11.6753 11.9497 10.5 10.5 10.5C9.05025 10.5 7.875 11.6753 7.875 13.125C7.875 14.5747 9.05025 15.75 10.5 15.75Z" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                        </Link> */}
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
                {/* <li>
                    <Link href="" className="btn">10 Minutes Delivery</Link>
                </li> */}
            </ul>
            <MartFiltersModal show={showMartFilter} handleClose={() => setShowMartFilter(false)}/>
        </div>

  )
}

export default SearchSortFilter
