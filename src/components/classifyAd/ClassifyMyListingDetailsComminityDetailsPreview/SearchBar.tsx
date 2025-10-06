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
                                  <Dropdown.Item href="#/action-1" className=" bg-transparent text-black d-flex align-items-center gap-2 py-2">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M15 22.75H9C3.57 22.75 1.25 20.43 1.25 15V9C1.25 3.57 3.57 1.25 9 1.25H11C11.41 1.25 11.75 1.59 11.75 2C11.75 2.41 11.41 2.75 11 2.75H9C4.39 2.75 2.75 4.39 2.75 9V15C2.75 19.61 4.39 21.25 9 21.25H15C19.61 21.25 21.25 19.61 21.25 15V13C21.25 12.59 21.59 12.25 22 12.25C22.41 12.25 22.75 12.59 22.75 13V15C22.75 20.43 20.43 22.75 15 22.75Z" fill="#262626"/>
                                    <path d="M8.49935 17.6925C7.88935 17.6925 7.32935 17.4725 6.91935 17.0725C6.42935 16.5825 6.21935 15.8725 6.32935 15.1225L6.75935 12.1125C6.83935 11.5325 7.21935 10.7825 7.62935 10.3725L15.5093 2.4925C17.4993 0.5025 19.5193 0.5025 21.5093 2.4925C22.5993 3.5825 23.0893 4.6925 22.9893 5.8025C22.8993 6.7025 22.4193 7.5825 21.5093 8.4825L13.6293 16.3625C13.2193 16.7725 12.4693 17.1525 11.8893 17.2325L8.87935 17.6625C8.74935 17.6925 8.61935 17.6925 8.49935 17.6925ZM16.5693 3.5525L8.68935 11.4325C8.49935 11.6225 8.27935 12.0625 8.23935 12.3225L7.80935 15.3325C7.76935 15.6225 7.82935 15.8625 7.97935 16.0125C8.12935 16.1625 8.36935 16.2225 8.65935 16.1825L11.6693 15.7525C11.9293 15.7125 12.3793 15.4925 12.5593 15.3025L20.4393 7.4225C21.0893 6.7725 21.4293 6.1925 21.4793 5.6525C21.5393 5.0025 21.1993 4.3125 20.4393 3.5425C18.8393 1.9425 17.7393 2.3925 16.5693 3.5525Z" fill="#262626"/>
                                    <path d="M19.8515 9.83027C19.7815 9.83027 19.7115 9.82027 19.6515 9.80027C17.0215 9.06027 14.9315 6.97027 14.1915 4.34027C14.0815 3.94027 14.3115 3.53027 14.7115 3.41027C15.1115 3.30027 15.5215 3.53027 15.6315 3.93027C16.2315 6.06027 17.9215 7.75027 20.0515 8.35027C20.4515 8.46027 20.6815 8.88027 20.5715 9.28027C20.4815 9.62027 20.1815 9.83027 19.8515 9.83027Z" fill="#262626"/>
                                    </svg>

                                    <span>Edit</span>
                                  </Dropdown.Item>
                                  <Dropdown.Item href="#/action-2" className=" bg-transparent text-black d-flex align-items-center gap-2 py-2">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M14.926 2.91032L8.274 6.10432C7.77193 6.34902 7.2009 6.41329 6.657 6.28632C6.42752 6.22941 6.19562 6.1827 5.962 6.14632C4.137 5.93932 3 7.38332 3 9.04432V9.95632C3 11.6163 4.137 13.0613 5.962 12.8523C6.19587 12.8178 6.42783 12.7714 6.657 12.7133C7.20101 12.5867 7.77205 12.6513 8.274 12.8963L14.926 16.0893C16.453 16.8223 17.217 17.1893 18.068 16.9033C18.92 16.6173 19.212 16.0043 19.796 14.7783C20.5885 13.1317 21.0001 11.3277 21.0001 9.50032C21.0001 7.6729 20.5885 5.86894 19.796 4.22232C19.212 2.99632 18.92 2.38232 18.068 2.09732C17.217 1.81132 16.453 2.17632 14.926 2.91032Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M7.49986 12.5V6.5M11.4579 20.77L9.96686 22C6.60486 19.334 7.01586 18.063 7.01586 13H8.14986C8.60986 15.86 9.69486 17.216 11.1929 18.197C12.1149 18.801 12.3049 20.072 11.4579 20.77Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>

                                    <span>Add Promotion</span>
                                  </Dropdown.Item>
                                  <Dropdown.Item href="#/action-3" className=" bg-transparent text-black d-flex align-items-center gap-2 py-2">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M8.38086 11.9981L10.7909 14.4181L15.6209 9.57812" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M10.7509 2.45031C11.4409 1.86031 12.5709 1.86031 13.2709 2.45031L14.8509 3.81031C15.1509 4.07031 15.7109 4.28031 16.1109 4.28031H17.8109C18.8709 4.28031 19.7409 5.15031 19.7409 6.21031V7.91031C19.7409 8.30031 19.9509 8.87031 20.2109 9.17031L21.5709 10.7503C22.1609 11.4403 22.1609 12.5703 21.5709 13.2703L20.2109 14.8503C19.9509 15.1503 19.7409 15.7103 19.7409 16.1103V17.8103C19.7409 18.8703 18.8709 19.7403 17.8109 19.7403H16.1109C15.7209 19.7403 15.1509 19.9503 14.8509 20.2103L13.2709 21.5703C12.5809 22.1603 11.4509 22.1603 10.7509 21.5703L9.17086 20.2103C8.87086 19.9503 8.31086 19.7403 7.91086 19.7403H6.18086C5.12086 19.7403 4.25086 18.8703 4.25086 17.8103V16.1003C4.25086 15.7103 4.04086 15.1503 3.79086 14.8503L2.44086 13.2603C1.86086 12.5703 1.86086 11.4503 2.44086 10.7603L3.79086 9.17031C4.04086 8.87031 4.25086 8.31031 4.25086 7.92031V6.20031C4.25086 5.14031 5.12086 4.27031 6.18086 4.27031H7.91086C8.30086 4.27031 8.87086 4.06031 9.17086 3.80031L10.7509 2.45031Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>

                                    <span>Mark as Sold</span>
                                  </Dropdown.Item>
                                   <Dropdown.Item href="#/action-3" className=" bg-transparent text-black d-flex align-items-center gap-2 py-2">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M3.16992 7.44141L11.9999 12.5514L20.7699 7.47141" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M12 21.6091V12.5391" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                    <path d="M9.93062 2.48126L4.59063 5.44126C3.38063 6.11126 2.39062 7.79126 2.39062 9.17126V14.8213C2.39062 16.2013 3.38063 17.8813 4.59063 18.5513L9.93062 21.5213C11.0706 22.1513 12.9406 22.1513 14.0806 21.5213L19.4206 18.5513C20.6306 17.8813 21.6206 16.2013 21.6206 14.8213V9.17126C21.6206 7.79126 20.6306 6.11126 19.4206 5.44126L14.0806 2.47126C12.9306 1.84126 11.0706 1.84126 9.93062 2.48126Z" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                    </svg>


                                    <span>Charity Dashboard</span>
                                  </Dropdown.Item>
                                  
                                  <Dropdown.Item href="#/action-5" className=" bg-transparent text-red d-flex align-items-center gap-2 red-color py-2">
                                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M21 5.98047C17.67 5.65047 14.32 5.48047 10.98 5.48047C9 5.48047 7.02 5.58047 5.04 5.78047L3 5.98047" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8.5 4.97L8.72 3.66C8.88 2.71 9 2 10.69 2H13.31C15 2 15.13 2.75 15.28 3.67L15.5 4.97" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M18.8504 9.14062L18.2004 19.2106C18.0904 20.7806 18.0004 22.0006 15.2104 22.0006H8.79039C6.00039 22.0006 5.91039 20.7806 5.80039 19.2106L5.15039 9.14062" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M10.3301 16.5H13.6601" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.5 12.5H14.5" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                                    <span>Remove Ad</span>
                                  </Dropdown.Item>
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
