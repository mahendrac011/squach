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
                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="10" fill="white" /><path d="M17.57 13.9302L11.5 20.0002L17.57 26.0702" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" /><path d="M28.5019 20H11.6719" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" /></svg>
                        <span className="d-block text-purple">Property Dashboard</span>
                    </Link>
                </div>
                <div className="right-btn">
                    <ul className="d-flex align-items-center gap-2 p-0 m-0 list-unstyled">

                        <li>
                            <Dropdown className="cust-dropdown-box">
                                <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent m-0 btn btn-border border-0 p-0 d-flex align-items-center">
                                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="32" height="32" rx="16" fill="white" /><path d="M17.9297 16.0004C17.9294 17.0614 17.0611 17.9291 16 17.9291C14.9394 17.9288 14.0715 17.0804 14.0713 16.0004C14.0713 14.9201 14.9392 14.0709 16 14.0707C17.0613 14.0707 17.9297 14.9391 17.9297 16.0004Z" fill="#652669" stroke="#652669" stroke-width="0.0941176" /><path d="M17.9297 21.6473C17.9294 22.7084 17.0611 23.576 16 23.576C14.9394 23.5758 14.0715 22.7274 14.0713 21.6473C14.0713 20.5671 14.9392 19.7179 16 19.7177C17.0613 19.7177 17.9297 20.5861 17.9297 21.6473Z" fill="#652669" stroke="#652669" stroke-width="0.0941176" /><path d="M17.9297 10.3533C17.9294 11.4143 17.0611 12.282 16 12.282C14.9394 12.2817 14.0715 11.4333 14.0713 10.3533C14.0713 9.27301 14.9392 8.42383 16 8.42358C17.0613 8.42358 17.9297 9.29199 17.9297 10.3533Z" fill="#652669" stroke="#652669" stroke-width="0.0941176" /></svg>
                                </Dropdown.Toggle>

                                <Dropdown.Menu align="end">
                                    <Dropdown.Item href="#/action-1" className="bg-transparent text-black text-decoration-none  d-flex align-items-center gap-2">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M19.0013 5H5.0013C3.71264 5 2.66797 6.04467 2.66797 7.33333V16.6667C2.66797 17.9553 3.71264 19 5.0013 19H19.0013C20.29 19 21.3346 17.9553 21.3346 16.6667V7.33333C21.3346 6.04467 20.29 5 19.0013 5Z" stroke="#262626" stroke-width="1.5" />
                                            <path d="M2.66797 8.5L10.9583 12.6452C11.2822 12.807 11.6393 12.8913 12.0013 12.8913C12.3634 12.8913 12.7204 12.807 13.0443 12.6452L21.3346 8.5" stroke="#262626" stroke-width="1.5" />
                                        </svg>

                                        <span>Message</span>
                                    </Dropdown.Item>
                                    <Dropdown.Item href="#/action-2" className="bg-transparent text-black text-decoration-none  d-flex align-items-center gap-2">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M12.1187 12.7805C12.0487 12.7705 11.9587 12.7705 11.8787 12.7805C10.1187 12.7205 8.71875 11.2805 8.71875 9.51047C8.71875 7.70047 10.1787 6.23047 11.9987 6.23047C13.8087 6.23047 15.2787 7.70047 15.2787 9.51047C15.2687 11.2805 13.8787 12.7205 12.1187 12.7805Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                            <path d="M18.7417 19.3805C16.9617 21.0105 14.6017 22.0005 12.0017 22.0005C9.40172 22.0005 7.04172 21.0105 5.26172 19.3805C5.36172 18.4405 5.96172 17.5205 7.03172 16.8005C9.77172 14.9805 14.2517 14.9805 16.9717 16.8005C18.0417 17.5205 18.6417 18.4405 18.7417 19.3805Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" />
                                        </svg>

                                        <span>View Owner Profile</span>
                                    </Dropdown.Item>
                                    <Dropdown.Item href="#/action-3" className="bg-transparent text-black text-decoration-none  d-flex align-items-center gap-2">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M21 7V17C21 20 19.5 22 16 22H8C4.5 22 3 20 3 17V7C3 4 4.5 2 8 2H16C19.5 2 21 4 21 7Z" stroke="#262626" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                            <path d="M14.5 4.5V6.5C14.5 7.6 15.4 8.5 16.5 8.5H18.5" stroke="#262626" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                            <path d="M8 13H12" stroke="#262626" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                            <path d="M8 17H16" stroke="#262626" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round" />
                                        </svg>
                                        <span>Documents</span>
                                    </Dropdown.Item>

                                    <Dropdown.Item href="#/action-3" className="bg-transparent text-black text-decoration-none  d-flex align-items-center gap-2">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.23033 20.8824H6.26667C5.66551 20.8824 5.08897 20.6468 4.66389 20.2276C4.23881 19.8085 4 19.2399 4 18.6471V5.23529C4 4.64246 4.23881 4.0739 4.66389 3.6547C5.08897 3.2355 5.66551 3 6.26667 3H15.3333C15.9345 3 16.511 3.2355 16.9361 3.6547C17.3612 4.0739 17.6 4.64246 17.6 5.23529V14.1765M14.2 19.7647L16.4667 22L21 17.5294M8.53333 7.47059H13.0667M8.53333 11.9412H10.8" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                                        <span>Move  In Checklist</span>
                                    </Dropdown.Item>

                                    <Dropdown.Item href="#/action-3" className="bg-transparent text-black text-decoration-none  d-flex align-items-center gap-2">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.72827 19.7C7.54827 18.82 8.79828 18.89 9.51828 19.85L10.5283 21.2C11.3383 22.27 12.6483 22.27 13.4583 21.2L14.4683 19.85C15.1883 18.89 16.4383 18.82 17.2583 19.7C19.0383 21.6 20.4883 20.97 20.4883 18.31V7.04C20.4883 3.01 19.5483 2 15.7683 2H8.20828C4.42828 2 3.48828 3.01 3.48828 7.04V18.3C3.49828 20.97 4.95827 21.59 6.72827 19.7Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M9.25 10H14.75" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
</svg>


                                        <span>Transactions</span>
                                    </Dropdown.Item>

                                    <Dropdown.Item href="#/action-3" className="bg-transparent text-black text-decoration-none  d-flex align-items-center gap-2">
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M9.15859 11.62C9.12859 11.62 9.10859 11.62 9.07859 11.62C9.02859 11.61 8.95859 11.61 8.89859 11.62C5.99859 11.53 3.80859 9.25 3.80859 6.44C3.80859 3.58 6.13859 1.25 8.99859 1.25C11.8586 1.25 14.1886 3.58 14.1886 6.44C14.1786 9.25 11.9786 11.53 9.18859 11.62C9.17859 11.62 9.16859 11.62 9.15859 11.62ZM8.99859 2.75C6.96859 2.75 5.30859 4.41 5.30859 6.44C5.30859 8.44 6.86859 10.05 8.85859 10.12C8.91859 10.11 9.04859 10.11 9.17859 10.12C11.1386 10.03 12.6786 8.42 12.6886 6.44C12.6886 4.41 11.0286 2.75 8.99859 2.75Z" fill="#262626"/>
<path d="M16.5384 11.75C16.5084 11.75 16.4784 11.75 16.4484 11.74C16.0384 11.78 15.6184 11.49 15.5784 11.08C15.5384 10.67 15.7884 10.3 16.1984 10.25C16.3184 10.24 16.4484 10.24 16.5584 10.24C18.0184 10.16 19.1584 8.96 19.1584 7.49C19.1584 5.97 17.9284 4.74 16.4084 4.74C15.9984 4.75 15.6584 4.41 15.6584 4C15.6584 3.59 15.9984 3.25 16.4084 3.25C18.7484 3.25 20.6584 5.16 20.6584 7.5C20.6584 9.8 18.8584 11.66 16.5684 11.75C16.5584 11.75 16.5484 11.75 16.5384 11.75Z" fill="#262626"/>
<path d="M9.17156 22.55C7.21156 22.55 5.24156 22.05 3.75156 21.05C2.36156 20.13 1.60156 18.87 1.60156 17.5C1.60156 16.13 2.36156 14.86 3.75156 13.93C6.75156 11.94 11.6116 11.94 14.5916 13.93C15.9716 14.85 16.7416 16.11 16.7416 17.48C16.7416 18.85 15.9816 20.12 14.5916 21.05C13.0916 22.05 11.1316 22.55 9.17156 22.55ZM4.58156 15.19C3.62156 15.83 3.10156 16.65 3.10156 17.51C3.10156 18.36 3.63156 19.18 4.58156 19.81C7.07156 21.48 11.2716 21.48 13.7616 19.81C14.7216 19.17 15.2416 18.35 15.2416 17.49C15.2416 16.64 14.7116 15.82 13.7616 15.19C11.2716 13.53 7.07156 13.53 4.58156 15.19Z" fill="#262626"/>
<path d="M18.3382 20.75C17.9882 20.75 17.6782 20.51 17.6082 20.15C17.5282 19.74 17.7882 19.35 18.1882 19.26C18.8182 19.13 19.3982 18.88 19.8482 18.53C20.4182 18.1 20.7282 17.56 20.7282 16.99C20.7282 16.42 20.4182 15.88 19.8582 15.46C19.4182 15.12 18.8682 14.88 18.2182 14.73C17.8182 14.64 17.5582 14.24 17.6482 13.83C17.7382 13.43 18.1382 13.17 18.5482 13.26C19.4082 13.45 20.1582 13.79 20.7682 14.26C21.6982 14.96 22.2282 15.95 22.2282 16.99C22.2282 18.03 21.6882 19.02 20.7582 19.73C20.1382 20.21 19.3582 20.56 18.4982 20.73C18.4382 20.75 18.3882 20.75 18.3382 20.75Z" fill="#262626"/>
</svg>



                                        <span>Add Reference Contact</span>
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
