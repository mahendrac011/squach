"use client";
import React from 'react'
import { useState } from "react";
import Dropdown from 'react-bootstrap/Dropdown';

const DetailMenu = () => {

    return (
        <div className='sec-detail-menu'>
            <h2 className='text-center section-title'>Menu</h2>
            <div className="filter-container d-flex">
                {/* <div className="toggle-fillter">
                    <button className='toggle-filter btn'>
                        Filter <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M16.5 4.875H12" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M4.5 4.875H1.5" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M7.5 7.5C8.94975 7.5 10.125 6.32475 10.125 4.875C10.125 3.42525 8.94975 2.25 7.5 2.25C6.05025 2.25 4.875 3.42525 4.875 4.875C4.875 6.32475 6.05025 7.5 7.5 7.5Z" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M16.5 13.125H13.5" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M6 13.125H1.5" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M10.5 15.75C11.9497 15.75 13.125 14.5747 13.125 13.125C13.125 11.6753 11.9497 10.5 10.5 10.5C9.05025 10.5 7.875 11.6753 7.875 13.125C7.875 14.5747 9.05025 15.75 10.5 15.75Z" stroke="#262626" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                    </button>
                </div>
                <div className="toggle-sortby">
                <Dropdown>
                                                    <Dropdown.Toggle variant="" id="dropdown-basic">
                                                    Sort By
                                                    </Dropdown.Toggle>

                                                    <Dropdown.Menu>
                                                        <Dropdown.Item href="#/action-1">Sort By Price</Dropdown.Item>
                                                        <Dropdown.Item href="#/action-2">Sort By Offer</Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                </div> */}
                <div className="toggle-button toggle-veg btn">
                    <input type='checkbox' id='veg' />
                    <div className="toggle-icon green">
                        <svg width="19" height="19" viewBox="0 0 19 19" fill="white" xmlns="http://www.w3.org/2000/svg">
                            <rect x="0.65" y="0.65" width="17.7" height="17.7" rx="3.35" stroke="#20A66A" strokeWidth="1.3" />
                            <circle cx="9.5" cy="9.5" r="4.5" fill="#20A66A" />
                        </svg>
                    </div>
                </div>
                <div className="toggle-button toggle-non-veg btn">
                    <input type='checkbox' id='non-veg' />
                    <div className="toggle-icon green">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="white" xmlns="http://www.w3.org/2000/svg">
<rect x="0.892187" y="1.15" width="17.7" height="17.7" rx="3.35" stroke="#BD2F18" strokeWidth="1.3"/>
<path d="M6.00072 12.5L10.2422 6.37797L14.4837 12.5H6.00072Z" fill="#BD2F18" stroke="#BD2F18"/>
</svg>

                    </div>
                </div>
                <button className='btn'>Bestseller</button>
                <button className='btn'>Rating 4.0+</button>
            </div>
        </div>
    )
}

export default DetailMenu
