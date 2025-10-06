"use client";
import Link from "next/link";

import React, { useState } from 'react'
import { Dropdown } from "react-bootstrap";
import ReportAdModal from "./ReportAdModal";



const SearchBar = () => {
    
        const [showAddExperience, setShowAddExperience] = useState(false);
    
        const handleAddExperience = () => {
            setShowAddExperience(true);
        };
       
        const handleCloseAll = () => {
            setShowAddExperience(false);
        };

    return (
        <div className="search-box d-flex align-items-center gap-3 pt-4 pb-4">
            <div className="right-filter position-relative d-flex align-items-center justify-content-between gap-2 w-100">
                <div className='left-btn'>
                    <Link href="" className='btn btn-back-btn p-0 m-0 d-flex align-items-center gap-2'>
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="10" fill="white"/><path d="M17.57 13.9302L11.5 20.0002L17.57 26.0702" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M28.5019 20H11.6719" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        <span className="d-block text-purple">#AD1234567890</span>
                    </Link>
                </div>
                <div className="right-btn">
                    <ul className="d-flex align-items-center gap-2 p-0 m-0 list-unstyled">
                        <li>
                            <Link href="" className="btn-btn-box">
                                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="32" height="32" rx="16" fill="white"/><path d="M20.1199 17.955C19.3063 17.955 18.5893 18.3303 18.1389 18.9009L14.2452 17.0317C14.3098 16.8251 14.3552 16.6111 14.3552 16.3852C14.3552 16.0787 14.2882 15.7875 14.1725 15.5195L18.2474 13.2206C18.7009 13.7196 19.3675 14.0432 20.1199 14.0432C21.4823 14.0432 22.5905 13.0043 22.5905 11.7271C22.5905 10.4498 21.4823 9.41089 20.1199 9.41089C18.7576 9.41089 17.6494 10.4498 17.6494 11.7271C17.6494 12.0214 17.714 12.3006 17.8213 12.5598L13.7342 14.8654C13.2811 14.3813 12.6241 14.069 11.8847 14.069C10.5223 14.069 9.41406 15.1079 9.41406 16.3852C9.41406 17.6624 10.5223 18.7013 11.8847 18.7013C12.7117 18.7013 13.4409 18.3151 13.8895 17.7284L17.7704 19.5915C17.699 19.8078 17.6494 20.0331 17.6494 20.2712C17.6494 21.5484 18.7576 22.5874 20.1199 22.5874C21.4823 22.5874 22.5905 21.5484 22.5905 20.2712C22.5905 18.994 21.4823 17.955 20.1199 17.955Z" fill="#652669"/></svg>
                            </Link>
                        </li>
                        <li>
                            <Dropdown className="cust-dropdown-box">
                              <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent m-0 btn btn-border border-0 p-0 d-flex align-items-center">
                                      <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="32" height="32" rx="16" fill="white"/><path d="M17.9297 16.0004C17.9294 17.0614 17.0611 17.9291 16 17.9291C14.9394 17.9288 14.0715 17.0804 14.0713 16.0004C14.0713 14.9201 14.9392 14.0709 16 14.0707C17.0613 14.0707 17.9297 14.9391 17.9297 16.0004Z" fill="#652669" stroke="#652669" stroke-width="0.0941176"/><path d="M17.9297 21.6473C17.9294 22.7084 17.0611 23.576 16 23.576C14.9394 23.5758 14.0715 22.7274 14.0713 21.6473C14.0713 20.5671 14.9392 19.7179 16 19.7177C17.0613 19.7177 17.9297 20.5861 17.9297 21.6473Z" fill="#652669" stroke="#652669" stroke-width="0.0941176"/><path d="M17.9297 10.3533C17.9294 11.4143 17.0611 12.282 16 12.282C14.9394 12.2817 14.0715 11.4333 14.0713 10.3533C14.0713 9.27301 14.9392 8.42383 16 8.42358C17.0613 8.42358 17.9297 9.29199 17.9297 10.3533Z" fill="#652669" stroke="#652669" stroke-width="0.0941176"/></svg>
                              </Dropdown.Toggle>

                              <Dropdown.Menu align="end">
                                  <Dropdown.Item href="#/action-1" className=" bg-transparent text-black d-flex align-items-center gap-2 bg-transparent text-black"   onClick={handleAddExperience}>
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 9.60059V13.6014" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.0011 19.5306H7.15217C4.37563 19.5306 3.2154 17.5462 4.55967 15.1217L7.05615 10.6248L9.40862 6.40001C10.8329 3.83151 13.1694 3.83151 14.5936 6.40001L16.9461 10.6328L19.4426 15.1297C20.7868 17.5542 19.6186 19.5386 16.8501 19.5386H12.0011V19.5306Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.9961 16.002H12.0033" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    <span>Report Ad</span>
                                  </Dropdown.Item>
                                  <Dropdown.Item href="#/action-2" className=" bg-transparent text-black d-flex align-items-center gap-2 bg-transparent text-black">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M18.9993 5H4.99935C3.71068 5 2.66602 6.04467 2.66602 7.33333V16.6667C2.66602 17.9553 3.71068 19 4.99935 19H18.9993C20.288 19 21.3327 17.9553 21.3327 16.6667V7.33333C21.3327 6.04467 20.288 5 18.9993 5Z" stroke="#262626" stroke-width="1.5"/><path d="M2.66602 8.5L10.9563 12.6452C11.2802 12.807 11.6373 12.8913 11.9993 12.8913C12.3614 12.8913 12.7185 12.807 13.0423 12.6452L21.3327 8.5" stroke="#262626" stroke-width="1.5"/></svg>
                                    <span>Contact Seller</span>
                                  </Dropdown.Item>
                                    <Dropdown.Item href="#/action-3" className=" bg-transparent text-black d-flex align-items-center gap-2 bg-transparent text-black"><svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.38086 12.0001L10.7909 14.4201L15.6209 9.58008" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M10.7509 2.45031C11.4409 1.86031 12.5709 1.86031 13.2709 2.45031L14.8509 3.81031C15.1509 4.07031 15.7109 4.28031 16.1109 4.28031H17.8109C18.8709 4.28031 19.7409 5.15031 19.7409 6.21031V7.91031C19.7409 8.30031 19.9509 8.87031 20.2109 9.17031L21.5709 10.7503C22.1609 11.4403 22.1609 12.5703 21.5709 13.2703L20.2109 14.8503C19.9509 15.1503 19.7409 15.7103 19.7409 16.1103V17.8103C19.7409 18.8703 18.8709 19.7403 17.8109 19.7403H16.1109C15.7209 19.7403 15.1509 19.9503 14.8509 20.2103L13.2709 21.5703C12.5809 22.1603 11.4509 22.1603 10.7509 21.5703L9.17086 20.2103C8.87086 19.9503 8.31086 19.7403 7.91086 19.7403H6.18086C5.12086 19.7403 4.25086 18.8703 4.25086 17.8103V16.1003C4.25086 15.7103 4.04086 15.1503 3.79086 14.8503L2.44086 13.2603C1.86086 12.5703 1.86086 11.4503 2.44086 10.7603L3.79086 9.17031C4.04086 8.87031 4.25086 8.31031 4.25086 7.92031V6.20031C4.25086 5.14031 5.12086 4.27031 6.18086 4.27031H7.91086C8.30086 4.27031 8.87086 4.06031 9.17086 3.80031L10.7509 2.45031Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    <span>View Seller Profile</span>
                                  </Dropdown.Item>
                              </Dropdown.Menu>
                          </Dropdown>
                        </li>
                    </ul>
                </div>
            </div>

            <ReportAdModal show={showAddExperience} handleClose={handleCloseAll} />

        </div>
    )
}

export default SearchBar
