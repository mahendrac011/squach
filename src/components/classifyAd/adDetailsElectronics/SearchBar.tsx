"use client";
import Link from "next/link";

import React from 'react'
import { Dropdown } from "react-bootstrap";



const SearchBar = () => {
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
                                  <Dropdown.Item href="#/action-1" className="bg-transparent text-black">Action</Dropdown.Item>
                                  <Dropdown.Item href="#/action-2" className="bg-transparent text-black">Another action</Dropdown.Item>
                                  <Dropdown.Item href="#/action-3" className="bg-transparent text-black">Something else</Dropdown.Item>
                              </Dropdown.Menu>
                          </Dropdown>
                        </li>
                    </ul>
                </div>
            </div>
        </div>
    )
}

export default SearchBar
