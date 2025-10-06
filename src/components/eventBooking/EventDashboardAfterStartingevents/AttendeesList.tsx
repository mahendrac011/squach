"use client";
import React from 'react';
import Image from "next/image";
import { Modal, Button, Form, Dropdown } from 'react-bootstrap';
import CloseModal from "../../../../public/images/close-modal.png";
import Userpic1 from '../../../../public/images/user-pic1.png'
import Link from 'next/link';

const AttendeesList = () => {
  return (
    <div className='onboard-modal-sec box-card p-24'>
        <div className="select-vendors-sec">
            <div className="heading-head d-flex justify-content-between  align-items-center gap-2 border-bottom pb-2 mb-2">
                <h6 className="mb-0">Attendees List</h6>
                <Link href="" className="text-link-purple heading02 font-14 ">Send Alert</Link>
            </div>
            
            <div className='mt-3'>
                <div className='floor-plan-box border-vendors-box d-flex gap-2 mb-3 ' >
                    <div className='form-left-box p-16 box-card'>
                        <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                            <div className='floor-box-left d-flex align-items-center gap-2'>
                                <div className="img-box">
                                    <Image src={Userpic1} alt=""></Image>
                                </div>
                                <div className="text-box">
                                    <h3 className='m-0'>John Doe</h3>
                                    <div className="text-link-purple m-0 p-0">15 Seats</div>
                                </div>
                            </div>
                            <div className='ms-auto text-blue me-2'>
                                #Member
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
                                                    <Dropdown.Item href="#/action-1">View Profile</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2">Send Alert</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3" className='text-danger'>Initiate kickout</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-4" className='text-danger'>Report Attendee</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>                
                
                <div className='floor-plan-box border-vendors-box d-flex gap-2 mb-3 ' >
                    <div className='form-left-box p-16 box-card'>
                        <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                            <div className='floor-box-left d-flex align-items-center gap-2'>
                                <div className="img-box">
                                    <Image src={Userpic1} alt=""></Image>
                                </div>
                                <div className="text-box">
                                    <h3 className='m-0'>Emili Garsia</h3>
                                    <div className="text-link-purple m-0 p-0">2 seats</div>
                                </div>
                            </div>
                            <div className='floor-box-right'>
                                <ul className='d-flex gap-2 align-items-center list-unstyled'>
                                    <li className='text-chat'>
                                        <Link href="" className="link-btn">
                                            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <rect width="32" height="32" rx="16" fill="#FAF5FF"/>
                                            <rect width="32" height="32" rx="16" stroke="#FAF5FF"/>
                                            <g clip-path="url(#clip0_426_36199)">
                                            <path d="M17.0123 18.0997C17.7961 17.6115 18.3996 16.8813 18.7315 16.0196C19.0634 15.1579 19.1056 14.2115 18.8517 13.3237C18.5978 12.4359 18.0617 11.6549 17.3244 11.0989C16.5872 10.5429 15.6889 10.2422 14.7655 10.2422C13.8421 10.2422 12.9438 10.5429 12.2065 11.0989C11.4692 11.6549 10.9331 12.4359 10.6792 13.3237C10.4254 14.2115 10.4676 15.1579 10.7994 16.0196C11.1313 16.8813 11.7348 17.6115 12.5186 18.0997C11.228 18.5222 10.0667 19.3116 9.13296 20.4228C9.0476 20.5243 9.00606 20.6556 9.01749 20.7878C9.02891 20.9199 9.09237 21.0421 9.1939 21.1275C9.29543 21.2129 9.42671 21.2544 9.55886 21.243C9.69102 21.2315 9.81322 21.1681 9.89859 21.0666C11.153 19.5691 12.8817 18.7447 14.7623 18.7447C16.643 18.7447 18.3717 19.5691 19.6292 21.0666C19.7146 21.1681 19.8368 21.2315 19.9689 21.243C20.1011 21.2544 20.2324 21.2129 20.3339 21.1275C20.4354 21.0421 20.4989 20.9199 20.5103 20.7878C20.5217 20.6556 20.4802 20.5243 20.3948 20.4228C19.4611 19.3116 18.2998 18.5222 17.0123 18.0997ZM11.5123 14.4947C11.5123 13.8519 11.7029 13.2235 12.0601 12.6891C12.4172 12.1546 12.9248 11.7381 13.5186 11.4921C14.1125 11.2461 14.7659 11.1817 15.3964 11.3071C16.0268 11.4325 16.6059 11.7421 17.0604 12.1966C17.515 12.6511 17.8245 13.2302 17.9499 13.8606C18.0753 14.4911 18.0109 15.1445 17.7649 15.7384C17.519 16.3323 17.1024 16.8398 16.5679 17.197C16.0335 17.5541 15.4051 17.7447 14.7623 17.7447C13.9007 17.7437 13.0746 17.401 12.4653 16.7917C11.8561 16.1824 11.5133 15.3563 11.5123 14.4947ZM23.8661 16.5984L21.8661 18.5984C21.8197 18.6449 21.7645 18.6818 21.7038 18.707C21.6431 18.7321 21.578 18.7451 21.5123 18.7451C21.4466 18.7451 21.3816 18.7321 21.3209 18.707C21.2602 18.6818 21.205 18.6449 21.1586 18.5984L20.1586 17.5984C20.0648 17.5046 20.0121 17.3774 20.0121 17.2447C20.0121 17.112 20.0648 16.9848 20.1586 16.8909C20.2524 16.7971 20.3797 16.7444 20.5123 16.7444C20.645 16.7444 20.7723 16.7971 20.8661 16.8909L21.5123 17.5378L23.1586 15.8909C23.2524 15.7971 23.3797 15.7444 23.5123 15.7444C23.645 15.7444 23.7723 15.7971 23.8661 15.8909C23.9599 15.9848 24.0126 16.112 24.0126 16.2447C24.0126 16.3774 23.9599 16.5046 23.8661 16.5984Z" fill="#262626"/>
                                            </g>
                                            <defs>
                                            <clipPath id="clip0_426_36199">
                                            <rect width="16" height="16" fill="white" transform="translate(8.01172 8.24219)"/>
                                            </clipPath>
                                            </defs>
                                            </svg>

                                        </Link>
                                    </li>
                                    <li className='text-chat'>
                                        <Link href="" className="link-btn">
                                            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <rect width="32" height="32" rx="16" fill="#FAF5FF"/>
                                            <rect width="32" height="32" rx="16" stroke="#FAF5FF"/>
                                            <rect width="16" height="16" transform="translate(8 8)" fill="#FAF5FF"/>
                                            <path d="M20.3145 19.2226L20.5745 21.3293C20.6412 21.8826 20.0479 22.2693 19.5745 21.9826L16.7812 20.3226C16.4745 20.3226 16.1745 20.3026 15.8812 20.2626C16.3745 19.6826 16.6679 18.9493 16.6679 18.1559C16.6679 16.2626 15.0279 14.7293 13.0012 14.7293C12.2279 14.7293 11.5145 14.9493 10.9212 15.3359C10.9012 15.1693 10.8945 15.0026 10.8945 14.8293C10.8945 11.7959 13.5279 9.33594 16.7812 9.33594C20.0345 9.33594 22.6679 11.7959 22.6679 14.8293C22.6679 16.6293 21.7412 18.2226 20.3145 19.2226Z" fill="#FAF5FF" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/>
                                            <path d="M16.6654 18.1532C16.6654 18.9465 16.372 19.6799 15.8787 20.2599C15.2187 21.0599 14.172 21.5732 12.9987 21.5732L11.2587 22.6065C10.9654 22.7865 10.592 22.5399 10.632 22.1999L10.7987 20.8866C9.90536 20.2666 9.33203 19.2732 9.33203 18.1532C9.33203 16.9799 9.9587 15.9465 10.9187 15.3332C11.512 14.9465 12.2254 14.7266 12.9987 14.7266C15.0254 14.7266 16.6654 16.2599 16.6654 18.1532Z" fill="#FAF5FF" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/>
                                            </svg>

                                        </Link>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>                
                
                <div className='floor-plan-box border-vendors-box d-flex gap-2 mb-3 ' >
                    <div className='form-left-box p-16 box-card'>
                        <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                            <div className='floor-box-left d-flex align-items-center gap-2'>
                                <div className="img-box">
                                    <Image src={Userpic1} alt=""></Image>
                                </div>
                                <div className="text-box">
                                    <h3 className='m-0'>Carlos Motalo</h3>
                                    
                                    <div className="text-link-purple m-0 p-0">23 seats</div>
                                </div>
                            </div>
                            <div className='ms-auto text-blue me-2'>
                                #Member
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
                                                    <Dropdown.Item href="#/action-1">View Profile</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2">Send Alert</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3" className='text-danger'>Initiate kickout</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-4" className='text-danger'>Report Attendee</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='floor-plan-box border-vendors-box d-flex gap-2 mb-3 ' >
                    <div className='form-left-box p-16 box-card'>
                        <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                            <div className='floor-box-left d-flex align-items-center gap-2'>
                                <div className="img-box">
                                    <Image src={Userpic1} alt=""></Image>
                                </div>
                                <div className="text-box">
                                    <h3 className='m-0'>John Doe</h3>
                                    <div className="text-link-purple m-0 p-0">15 Seats</div>
                                </div>
                            </div>
                            <div className='ms-auto text-blue me-2'>
                                #Member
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
                                                    <Dropdown.Item href="#/action-1">View Profile</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2">Send Alert</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3" className='text-danger'>Initiate kickout</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-4" className='text-danger'>Report Attendee</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>                
                
                <div className='floor-plan-box border-vendors-box d-flex gap-2 mb-3 ' >
                    <div className='form-left-box p-16 box-card'>
                        <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                            <div className='floor-box-left d-flex align-items-center gap-2'>
                                <div className="img-box">
                                    <Image src={Userpic1} alt=""></Image>
                                </div>
                                <div className="text-box">
                                    <h3 className='m-0'>Emili Garsia</h3>
                                    <div className="text-link-purple m-0 p-0">2 seats</div>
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
                                                    <Dropdown.Item href="#/action-1">View Profile</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2">Send Alert</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3" className='text-danger'>Initiate kickout</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-4" className='text-danger'>Report Attendee</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>                
                
                <div className='floor-plan-box border-vendors-box d-flex gap-2 mb-3 ' >
                    <div className='form-left-box p-16 box-card'>
                        <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                            <div className='floor-box-left d-flex align-items-center gap-2'>
                                <div className="img-box">
                                    <Image src={Userpic1} alt=""></Image>
                                </div>
                                <div className="text-box">
                                    <h3 className='m-0'>Carlos Motalo</h3>
                                    
                                    <div className="text-link-purple m-0 p-0">23 seats</div>
                                </div>
                            </div>
                            <div className='ms-auto text-blue me-2'>
                                #Member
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
                                                    <Dropdown.Item href="#/action-1">View Profile</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2">Send Alert</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3" className='text-danger'>Initiate kickout</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-4" className='text-danger'>Report Attendee</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='floor-plan-box border-vendors-box d-flex gap-2 mb-3 ' >
                    <div className='form-left-box p-16 box-card'>
                        <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                            <div className='floor-box-left d-flex align-items-center gap-2'>
                                <div className="img-box">
                                    <Image src={Userpic1} alt=""></Image>
                                </div>
                                <div className="text-box">
                                    <h3 className='m-0'>Carlos Motalo</h3>
                                    
                                    <div className="text-link-purple m-0 p-0">23 seats</div>
                                </div>
                            </div>
                            <div className='ms-auto text-blue me-2'>
                                #Member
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
                                                    <Dropdown.Item href="#/action-1">View Profile</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2">Send Alert</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3" className='text-danger'>Initiate kickout</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-4" className='text-danger'>Report Attendee</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>

                <div className='floor-plan-box border-vendors-box d-flex gap-2 mb-3 ' >
                    <div className='form-left-box p-16 box-card'>
                        <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                            <div className='floor-box-left d-flex align-items-center gap-2'>
                                <div className="img-box">
                                    <Image src={Userpic1} alt=""></Image>
                                </div>
                                <div className="text-box">
                                    <h3 className='m-0'>John Doe</h3>
                                    <div className="text-link-purple m-0 p-0">15 Seats</div>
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
                                                    <Dropdown.Item href="#/action-1">View Profile</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2">Send Alert</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3" className='text-danger'>Initiate kickout</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-4" className='text-danger'>Report Attendee</Dropdown.Item>
                                                </Dropdown.Menu>
                                            </Dropdown>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                
                <div className='floor-plan-box border-vendors-box d-flex gap-2 mb-3 ' >
                    <div className='form-left-box p-16 box-card'>
                        <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                            <div className='floor-box-left d-flex align-items-center gap-2'>
                                <div className="img-box">
                                    <Image src={Userpic1} alt=""></Image>
                                </div>
                                <div className="text-box">
                                    <h3 className='m-0'>John Doe</h3>
                                    <div className="text-link-purple m-0 p-0">15 Seats</div>
                                </div>
                            </div>
                            <div className='ms-auto text-blue me-2'>
                                #Member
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
                                                    <Dropdown.Item href="#/action-1">View Profile</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-2">Send Alert</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-3" className='text-danger'>Initiate kickout</Dropdown.Item>
                                                    <Dropdown.Item href="#/action-4" className='text-danger'>Report Attendee</Dropdown.Item>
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
    </div>
  )
}

export default AttendeesList