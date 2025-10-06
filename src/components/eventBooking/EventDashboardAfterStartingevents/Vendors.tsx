"use client";
import React from 'react';
import Image from "next/image";
import { Modal, Button, Form, Dropdown } from 'react-bootstrap';
import CloseModal from "../../../../public/images/close-modal.png";
import Userpic1 from '../../../../public/images/user-pic1.png'
import Link from 'next/link';

const Vendors = () => {
  return (
    <div className='onboard-modal-sec box-card p-24 mt-4 GateMan-Add-More'>
        <div className="select-vendors-sec">
            <div className="heading-head d-flex justify-content-between  align-items-center gap-2 border-bottom pb-2 mb-2">
                <h6 className="mb-0">Vendors</h6>
                <Link href="" className="text-link-purple heading02 font-14 ">Send Alert</Link>
            </div>
            
            <div className='floor-plan-box  d-flex gap-2' >
                <div className='form-left-box p-16 box-card'>
                    <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                        <div className='floor-box-left d-flex align-items-center gap-2'>
                            <div className="img-box">
                                <Image src={Userpic1} alt=""></Image>
                            </div>
                            <div className="text-box">
                                <h3>John Doe</h3>
                                <div className="text d-flex align-items-center gap-1">
                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="9" cy="9" r="9" fill="#DB8AE8"/><path d="M9.86447 4.75531L10.7445 6.51531C10.8645 6.76031 11.1845 6.99531 11.4545 7.04031L13.0495 7.30531C14.0695 7.47531 14.3095 8.21531 13.5745 8.94531L12.3345 10.1853C12.1245 10.3953 12.0095 10.8003 12.0745 11.0903L12.4295 12.6253C12.7095 13.8403 12.0645 14.3103 10.9895 13.6753L9.49447 12.7903C9.22447 12.6303 8.77947 12.6303 8.50447 12.7903L7.00947 13.6753C5.93947 14.3103 5.28947 13.8353 5.56947 12.6253L5.92447 11.0903C5.98947 10.8003 5.87447 10.3953 5.66447 10.1853L4.42447 8.94531C3.69447 8.21531 3.92947 7.47531 4.94947 7.30531L6.54447 7.04031C6.80947 6.99531 7.12947 6.76031 7.24947 6.51531L8.12947 4.75531C8.60947 3.80031 9.38947 3.80031 9.86447 4.75531Z" fill="white"/></svg>
                                    <span>4.2 (2345 Reviews)</span>
                                </div>
                                <div className="text-blue m-0 p-0">#Photographer
                                </div>
                            </div>
                        </div>
                        <div className='floor-box-right'>
                            <ul className='d-flex gap-2 align-items-center list-unstyled'>
                                <li className='text-chat'>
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
                                                <Dropdown.Item href="#/action-1">Mark Attendance</Dropdown.Item>
                                                <Dropdown.Item href="#/action-2">Mark Absent</Dropdown.Item>
                                                <Dropdown.Item href="#/action-3">View Profile</Dropdown.Item>
                                                <Dropdown.Item href="#/action-4">Send Alert</Dropdown.Item>
                                                <Dropdown.Item href="#/action-4">Message Vendor</Dropdown.Item>
                                                <Dropdown.Item href="#/action-4">Booking Summery</Dropdown.Item>
                                                <Dropdown.Item href="#/action-4" className='text-danger'>Remove Gateman</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            
            
            <div className='floor-plan-box  d-flex gap-2 ' >
                <div className='form-left-box p-16 box-card'>
                    <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                        <div className='floor-box-left d-flex align-items-center gap-2'>
                            <div className="img-box">
                                <Image src={Userpic1} alt=""></Image>
                            </div>
                            <div className="text-box">
                                <h3>John Doe</h3>
                                <div className="text d-flex align-items-center gap-1">
                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="9" cy="9" r="9" fill="#DB8AE8"/><path d="M9.86447 4.75531L10.7445 6.51531C10.8645 6.76031 11.1845 6.99531 11.4545 7.04031L13.0495 7.30531C14.0695 7.47531 14.3095 8.21531 13.5745 8.94531L12.3345 10.1853C12.1245 10.3953 12.0095 10.8003 12.0745 11.0903L12.4295 12.6253C12.7095 13.8403 12.0645 14.3103 10.9895 13.6753L9.49447 12.7903C9.22447 12.6303 8.77947 12.6303 8.50447 12.7903L7.00947 13.6753C5.93947 14.3103 5.28947 13.8353 5.56947 12.6253L5.92447 11.0903C5.98947 10.8003 5.87447 10.3953 5.66447 10.1853L4.42447 8.94531C3.69447 8.21531 3.92947 7.47531 4.94947 7.30531L6.54447 7.04031C6.80947 6.99531 7.12947 6.76031 7.24947 6.51531L8.12947 4.75531C8.60947 3.80031 9.38947 3.80031 9.86447 4.75531Z" fill="white"/></svg>
                                    <span>4.2 (2345 Reviews)</span>
                                </div>
                                <div className="text-blue m-0 p-0">#Photographer
                                </div>
                            </div>
                        </div>
                        <div className='floor-box-right'>
                            <ul className='d-flex gap-2 align-items-center list-unstyled'>
                                <li className='text-chat'>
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
                                                <Dropdown.Item href="#/action-1">Mark Attendance</Dropdown.Item>
                                                <Dropdown.Item href="#/action-2">Mark Absent</Dropdown.Item>
                                                <Dropdown.Item href="#/action-3">View Profile</Dropdown.Item>
                                                <Dropdown.Item href="#/action-4">Send Alert</Dropdown.Item>
                                                <Dropdown.Item href="#/action-4">Message Vendor</Dropdown.Item>
                                                <Dropdown.Item href="#/action-4">Booking Summery</Dropdown.Item>
                                                <Dropdown.Item href="#/action-4" className='text-danger'>Remove Gateman</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            
            
            <div className='floor-plan-box  d-flex gap-2' >
                <div className='form-left-box p-16 box-card'>
                    <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                        <div className='floor-box-left d-flex align-items-center gap-2'>
                            <div className="img-box">
                                <Image src={Userpic1} alt=""></Image>
                            </div>
                            <div className="text-box">
                                <h3>John Doe</h3>
                                <div className="text d-flex align-items-center gap-1">
                                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="9" cy="9" r="9" fill="#DB8AE8"/><path d="M9.86447 4.75531L10.7445 6.51531C10.8645 6.76031 11.1845 6.99531 11.4545 7.04031L13.0495 7.30531C14.0695 7.47531 14.3095 8.21531 13.5745 8.94531L12.3345 10.1853C12.1245 10.3953 12.0095 10.8003 12.0745 11.0903L12.4295 12.6253C12.7095 13.8403 12.0645 14.3103 10.9895 13.6753L9.49447 12.7903C9.22447 12.6303 8.77947 12.6303 8.50447 12.7903L7.00947 13.6753C5.93947 14.3103 5.28947 13.8353 5.56947 12.6253L5.92447 11.0903C5.98947 10.8003 5.87447 10.3953 5.66447 10.1853L4.42447 8.94531C3.69447 8.21531 3.92947 7.47531 4.94947 7.30531L6.54447 7.04031C6.80947 6.99531 7.12947 6.76031 7.24947 6.51531L8.12947 4.75531C8.60947 3.80031 9.38947 3.80031 9.86447 4.75531Z" fill="white"/></svg>
                                    <span>4.2 (2345 Reviews)</span>
                                </div>
                                <div className="text-blue m-0 p-0">#Photographer
                                </div>
                            </div>
                        </div>
                        <div className='floor-box-right'>
                            <ul className='d-flex gap-2 align-items-center list-unstyled'>
                                <li className='text-chat'>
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
                                                <Dropdown.Item href="#/action-1">Mark Attendance</Dropdown.Item>
                                                <Dropdown.Item href="#/action-2">Mark Absent</Dropdown.Item>
                                                <Dropdown.Item href="#/action-3">View Profile</Dropdown.Item>
                                                <Dropdown.Item href="#/action-4">Send Alert</Dropdown.Item>
                                                <Dropdown.Item href="#/action-4">Message Vendor</Dropdown.Item>
                                                <Dropdown.Item href="#/action-4">Booking Summery</Dropdown.Item>
                                                <Dropdown.Item href="#/action-4" className='text-danger'>Remove Gateman</Dropdown.Item>
                                            </Dropdown.Menu>
                                        </Dropdown>
                                    </div>
                                </li>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </div>
  )
}

export default Vendors