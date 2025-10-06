"use client";
import Image from "next/image";
import EventsRecommended01 from '../../../../public/images/events-recommended-01.png'
import { Button } from "react-bootstrap";
import { useState } from "react";
import Link from "next/link";
import { Dropdown } from 'react-bootstrap'

const EventHosts = () => {
  return (
    <div className='event-hosts-sec'>
        <div className='box-card mb-4 p-24'> 
            <div className="heading-head d-flex justify-content-between  align-items-center gap-2 border-bottom pb-2">
                <h6 className="mb-0 me-auto">Hosts</h6>
                <Link href="" className="text-link-purple heading02 font-14 ">Send Alert</Link>
            </div>
            <div className='event-hosts-details mt-3'>
                <div className="event-host-box d-flex align-items-center justify-content-between gap-2">
                    <div className='left-img-box d-flex align-items-center gap-2 me-auto'>
                        <div className='img'>
                            <Image src={EventsRecommended01} alt=""></Image>
                        </div>
                        <div className='text'>
                            <h6>John Doe</h6>
                            <p>Unity Social Networks <span className='text-green d-block'> #Host</span></p>
                        </div>
                    </div>
                    <div className="right-text-box txet-end">
                        <div className="top-review text-end d-flex align-items-center gap-1 justify-content-end">
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8.30469" r="8" fill="#DB8AE8"/><path d="M8.76559 4.53315L9.54782 6.0976C9.65448 6.31537 9.93893 6.52426 10.1789 6.56426L11.5967 6.79982C12.5034 6.95093 12.7167 7.60871 12.0634 8.2576L10.9611 9.35982C10.7745 9.54648 10.6723 9.90648 10.73 10.1643L11.0456 11.5287C11.2945 12.6087 10.7211 13.0265 9.76559 12.462L8.4367 11.6754C8.1967 11.5332 7.80115 11.5332 7.5567 11.6754L6.22782 12.462C5.2767 13.0265 4.69893 12.6043 4.94782 11.5287L5.26337 10.1643C5.32115 9.90648 5.21893 9.54648 5.03226 9.35982L3.93004 8.2576C3.28115 7.60871 3.49004 6.95093 4.3967 6.79982L5.81448 6.56426C6.05004 6.52426 6.33448 6.31537 6.44115 6.0976L7.22337 4.53315C7.65004 3.68426 8.34337 3.68426 8.76559 4.53315Z" fill="white"/></svg>
                            <span>4.2</span>
                        </div>
                        <p className="m-0 p-0">2345 reviews</p>
                    </div>
                    <div className='dropDown-box'>
                        <Dropdown className="cust-dropdown-box">
                            <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="32" height="32" rx="16" fill="#FAF5FF"/>
                                    <rect width="32" height="32" rx="16" stroke="#FAF5FF"/>
                                    <path d="M18.1875 16C18.1875 16.4326 18.0592 16.8556 17.8188 17.2153C17.5785 17.575 17.2368 17.8554 16.8371 18.021C16.4374 18.1866 15.9976 18.2299 15.5732 18.1455C15.1489 18.0611 14.7591 17.8527 14.4532 17.5468C14.1473 17.2409 13.9389 16.8511 13.8545 16.4268C13.7701 16.0024 13.8134 15.5626 13.979 15.1629C14.1446 14.7632 14.425 14.4215 14.7847 14.1812C15.1444 13.9408 15.5674 13.8125 16 13.8125C16.5802 13.8125 17.1366 14.043 17.5468 14.4532C17.957 14.8634 18.1875 15.4198 18.1875 16ZM16 11.9375C16.4326 11.9375 16.8556 11.8092 17.2153 11.5688C17.575 11.3285 17.8554 10.9868 18.021 10.5871C18.1866 10.1874 18.2299 9.74757 18.1455 9.32324C18.0611 8.89891 17.8527 8.50913 17.5468 8.2032C17.2409 7.89728 16.8511 7.68894 16.4268 7.60453C16.0024 7.52013 15.5626 7.56345 15.1629 7.72901C14.7632 7.89458 14.4215 8.17496 14.1812 8.53469C13.9408 8.89442 13.8125 9.31735 13.8125 9.75C13.8125 10.3302 14.043 10.8866 14.4532 11.2968C14.8634 11.707 15.4198 11.9375 16 11.9375ZM16 20.0625C15.5674 20.0625 15.1444 20.1908 14.7847 20.4312C14.425 20.6715 14.1446 21.0132 13.979 21.4129C13.8134 21.8126 13.7701 22.2524 13.8545 22.6768C13.9389 23.1011 14.1473 23.4909 14.4532 23.7968C14.7591 24.1027 15.1489 24.3111 15.5732 24.3955C15.9976 24.4799 16.4374 24.4366 16.8371 24.271C17.2368 24.1054 17.5785 23.825 17.8188 23.4653C18.0592 23.1056 18.1875 22.6826 18.1875 22.25C18.1875 21.6698 17.957 21.1134 17.5468 20.7032C17.1366 20.293 16.5802 20.0625 16 20.0625Z" fill="black"/>
                                    </svg>

                            </Dropdown.Toggle>

                            <Dropdown.Menu align="end">
                                <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>
                <div className="event-host-box d-flex align-items-center justify-content-between gap-2">
                    <div className='left-img-box d-flex align-items-center gap-2 me-auto'>
                        <div className='img'>
                            <Image src={EventsRecommended01} alt=""></Image>
                        </div>
                        <div className='text'>
                            <h6>Mike Shaw</h6>
                            <p>Unity Social Networks <span className='text-blue d-block'> #Co-Host</span></p>
                        </div>
                    </div>
                    <div className="right-text-box txet-end">
                        <div className="top-review text-end d-flex align-items-center gap-1 justify-content-end">
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8.30469" r="8" fill="#DB8AE8"/><path d="M8.76559 4.53315L9.54782 6.0976C9.65448 6.31537 9.93893 6.52426 10.1789 6.56426L11.5967 6.79982C12.5034 6.95093 12.7167 7.60871 12.0634 8.2576L10.9611 9.35982C10.7745 9.54648 10.6723 9.90648 10.73 10.1643L11.0456 11.5287C11.2945 12.6087 10.7211 13.0265 9.76559 12.462L8.4367 11.6754C8.1967 11.5332 7.80115 11.5332 7.5567 11.6754L6.22782 12.462C5.2767 13.0265 4.69893 12.6043 4.94782 11.5287L5.26337 10.1643C5.32115 9.90648 5.21893 9.54648 5.03226 9.35982L3.93004 8.2576C3.28115 7.60871 3.49004 6.95093 4.3967 6.79982L5.81448 6.56426C6.05004 6.52426 6.33448 6.31537 6.44115 6.0976L7.22337 4.53315C7.65004 3.68426 8.34337 3.68426 8.76559 4.53315Z" fill="white"/></svg>
                            <span>4.2</span>
                        </div>
                        <p className="m-0 p-0">2345 reviews</p>
                    </div>
                    <div className='dropDown-box'>
                        <Dropdown className="cust-dropdown-box">
                            <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="32" height="32" rx="16" fill="#FAF5FF"/>
                                    <rect width="32" height="32" rx="16" stroke="#FAF5FF"/>
                                    <path d="M18.1875 16C18.1875 16.4326 18.0592 16.8556 17.8188 17.2153C17.5785 17.575 17.2368 17.8554 16.8371 18.021C16.4374 18.1866 15.9976 18.2299 15.5732 18.1455C15.1489 18.0611 14.7591 17.8527 14.4532 17.5468C14.1473 17.2409 13.9389 16.8511 13.8545 16.4268C13.7701 16.0024 13.8134 15.5626 13.979 15.1629C14.1446 14.7632 14.425 14.4215 14.7847 14.1812C15.1444 13.9408 15.5674 13.8125 16 13.8125C16.5802 13.8125 17.1366 14.043 17.5468 14.4532C17.957 14.8634 18.1875 15.4198 18.1875 16ZM16 11.9375C16.4326 11.9375 16.8556 11.8092 17.2153 11.5688C17.575 11.3285 17.8554 10.9868 18.021 10.5871C18.1866 10.1874 18.2299 9.74757 18.1455 9.32324C18.0611 8.89891 17.8527 8.50913 17.5468 8.2032C17.2409 7.89728 16.8511 7.68894 16.4268 7.60453C16.0024 7.52013 15.5626 7.56345 15.1629 7.72901C14.7632 7.89458 14.4215 8.17496 14.1812 8.53469C13.9408 8.89442 13.8125 9.31735 13.8125 9.75C13.8125 10.3302 14.043 10.8866 14.4532 11.2968C14.8634 11.707 15.4198 11.9375 16 11.9375ZM16 20.0625C15.5674 20.0625 15.1444 20.1908 14.7847 20.4312C14.425 20.6715 14.1446 21.0132 13.979 21.4129C13.8134 21.8126 13.7701 22.2524 13.8545 22.6768C13.9389 23.1011 14.1473 23.4909 14.4532 23.7968C14.7591 24.1027 15.1489 24.3111 15.5732 24.3955C15.9976 24.4799 16.4374 24.4366 16.8371 24.271C17.2368 24.1054 17.5785 23.825 17.8188 23.4653C18.0592 23.1056 18.1875 22.6826 18.1875 22.25C18.1875 21.6698 17.957 21.1134 17.5468 20.7032C17.1366 20.293 16.5802 20.0625 16 20.0625Z" fill="black"/>
                                    </svg>

                            </Dropdown.Toggle>

                            <Dropdown.Menu align="end">
                                <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>
                <div className="event-host-box d-flex align-items-center justify-content-between gap-2">
                    <div className='left-img-box d-flex align-items-center gap-2 me-auto'>
                        <div className='img'>
                            <Image src={EventsRecommended01} alt=""></Image>
                        </div>
                        <div className='text'>
                            <h6>Mili Kababic</h6>
                            <p>Unity Social Networks <span className='text-blue d-block'> #Co-Host</span></p>
                        </div>
                    </div>
                    <div className="right-text-box txet-end">
                        <div className="top-review text-end d-flex align-items-center gap-1 justify-content-end">
                            <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8.30469" r="8" fill="#DB8AE8"/><path d="M8.76559 4.53315L9.54782 6.0976C9.65448 6.31537 9.93893 6.52426 10.1789 6.56426L11.5967 6.79982C12.5034 6.95093 12.7167 7.60871 12.0634 8.2576L10.9611 9.35982C10.7745 9.54648 10.6723 9.90648 10.73 10.1643L11.0456 11.5287C11.2945 12.6087 10.7211 13.0265 9.76559 12.462L8.4367 11.6754C8.1967 11.5332 7.80115 11.5332 7.5567 11.6754L6.22782 12.462C5.2767 13.0265 4.69893 12.6043 4.94782 11.5287L5.26337 10.1643C5.32115 9.90648 5.21893 9.54648 5.03226 9.35982L3.93004 8.2576C3.28115 7.60871 3.49004 6.95093 4.3967 6.79982L5.81448 6.56426C6.05004 6.52426 6.33448 6.31537 6.44115 6.0976L7.22337 4.53315C7.65004 3.68426 8.34337 3.68426 8.76559 4.53315Z" fill="white"/></svg>
                            <span>4.2</span>
                        </div>
                        <p className="m-0 p-0">2345 reviews</p>
                    </div>
                    <div className='dropDown-box'>
                        <Dropdown className="cust-dropdown-box">
                            <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <rect width="32" height="32" rx="16" fill="#FAF5FF"/>
                                    <rect width="32" height="32" rx="16" stroke="#FAF5FF"/>
                                    <path d="M18.1875 16C18.1875 16.4326 18.0592 16.8556 17.8188 17.2153C17.5785 17.575 17.2368 17.8554 16.8371 18.021C16.4374 18.1866 15.9976 18.2299 15.5732 18.1455C15.1489 18.0611 14.7591 17.8527 14.4532 17.5468C14.1473 17.2409 13.9389 16.8511 13.8545 16.4268C13.7701 16.0024 13.8134 15.5626 13.979 15.1629C14.1446 14.7632 14.425 14.4215 14.7847 14.1812C15.1444 13.9408 15.5674 13.8125 16 13.8125C16.5802 13.8125 17.1366 14.043 17.5468 14.4532C17.957 14.8634 18.1875 15.4198 18.1875 16ZM16 11.9375C16.4326 11.9375 16.8556 11.8092 17.2153 11.5688C17.575 11.3285 17.8554 10.9868 18.021 10.5871C18.1866 10.1874 18.2299 9.74757 18.1455 9.32324C18.0611 8.89891 17.8527 8.50913 17.5468 8.2032C17.2409 7.89728 16.8511 7.68894 16.4268 7.60453C16.0024 7.52013 15.5626 7.56345 15.1629 7.72901C14.7632 7.89458 14.4215 8.17496 14.1812 8.53469C13.9408 8.89442 13.8125 9.31735 13.8125 9.75C13.8125 10.3302 14.043 10.8866 14.4532 11.2968C14.8634 11.707 15.4198 11.9375 16 11.9375ZM16 20.0625C15.5674 20.0625 15.1444 20.1908 14.7847 20.4312C14.425 20.6715 14.1446 21.0132 13.979 21.4129C13.8134 21.8126 13.7701 22.2524 13.8545 22.6768C13.9389 23.1011 14.1473 23.4909 14.4532 23.7968C14.7591 24.1027 15.1489 24.3111 15.5732 24.3955C15.9976 24.4799 16.4374 24.4366 16.8371 24.271C17.2368 24.1054 17.5785 23.825 17.8188 23.4653C18.0592 23.1056 18.1875 22.6826 18.1875 22.25C18.1875 21.6698 17.957 21.1134 17.5468 20.7032C17.1366 20.293 16.5802 20.0625 16 20.0625Z" fill="black"/>
                                    </svg>

                            </Dropdown.Toggle>

                            <Dropdown.Menu align="end">
                                <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>
            </div>
        </div>
    </div>
  )
}

export default EventHosts