"use client";
import React, { useEffect, useRef, useState } from 'react';
import Image from "next/image";
import EventsRecommended01 from '../../../../public/images/events-recommended-01.png'
import Modal from 'react-bootstrap/Modal';
import { Form, Button, Dropdown } from 'react-bootstrap';
import CloseModal from "../../../../public/images/close-modal.png";

const SelectingGateman = ({ show, handleClose }: any) => {
   
    return (
        <Modal show={show} onHide={handleClose} centered className="event-location-modal common-modal-sec w-800 pt-4">
            <Modal.Header>
                <Button variant="close-btn" onClick={handleClose}>
                    <Image src={CloseModal} alt="" />
                </Button>
            </Modal.Header>
            <Modal.Body className="common-modal-body p-0  pb-4  border-bottom">
                <div className="modal-content-inner">
                    <h2>Add Hosts to Event</h2>
                    <p>Select people to co-host your event from your community or connections.</p>
                </div>
                    <div className='row pt-4'>
                        <div className='col-md-6'>
                            <div className='bg-pink-light p-3 rounded-3 h-100'>
                               

                                <div className="heading-head mb-2">
                                        <p className="mb-0 fw-bold">Added Co-Hosts</p>    
                                </div>

                                <div className="floor-plan-box d-flex gap-2 mb-2">
                                    <div className="form-left-box p-0">
                                               <div className='event-hosts-details  box-card Explore-card p-2'>
                                                    <div className="event-host-box d-flex align-items-center justify-content-between gap-2">
                                                        <div className='left-img-box d-flex align-items-center gap-2'>
                                                            <div className='img'>
                                                                <Image src={EventsRecommended01} alt=""></Image>
                                                            </div>
                                                            <div className='text'>
                                                                <h6>Mike Shaw</h6>
                                                                <p>Arrca, Ghana</p>
                                                            </div>
                                                        </div>
                                                        <div className="right-text-box txet-end">
                                                            <div className="top-review text-end d-flex align-items-center gap-1 justify-content-end">
                                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8.30469" r="8" fill="#DB8AE8"/><path d="M8.76559 4.53315L9.54782 6.0976C9.65448 6.31537 9.93893 6.52426 10.1789 6.56426L11.5967 6.79982C12.5034 6.95093 12.7167 7.60871 12.0634 8.2576L10.9611 9.35982C10.7745 9.54648 10.6723 9.90648 10.73 10.1643L11.0456 11.5287C11.2945 12.6087 10.7211 13.0265 9.76559 12.462L8.4367 11.6754C8.1967 11.5332 7.80115 11.5332 7.5567 11.6754L6.22782 12.462C5.2767 13.0265 4.69893 12.6043 4.94782 11.5287L5.26337 10.1643C5.32115 9.90648 5.21893 9.54648 5.03226 9.35982L3.93004 8.2576C3.28115 7.60871 3.49004 6.95093 4.3967 6.79982L5.81448 6.56426C6.05004 6.52426 6.33448 6.31537 6.44115 6.0976L7.22337 4.53315C7.65004 3.68426 8.34337 3.68426 8.76559 4.53315Z" fill="white"/></svg>
                                                                <span>4.2</span>
                                                            </div>
                                                            <p className="m-0 p-0">2345 reviews</p>
                                                        </div>
                                                    </div>
                                                </div>
                                    </div>
                                    <div className="right-box-delete position-relative d-flex flex-column"><a className="delete-box" href=""><svg width="24"
                                                height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M20.25 4.5H16.5V3.75C16.5 3.15326 16.2629 2.58097 15.841 2.15901C15.419 1.73705 14.8467 1.5 14.25 1.5H9.75C9.15326 1.5 8.58097 1.73705 8.15901 2.15901C7.73705 2.58097 7.5 3.15326 7.5 3.75V4.5H3.75C3.55109 4.5 3.36032 4.57902 3.21967 4.71967C3.07902 4.86032 3 5.05109 3 5.25C3 5.44891 3.07902 5.63968 3.21967 5.78033C3.36032 5.92098 3.55109 6 3.75 6H4.5V19.5C4.5 19.8978 4.65804 20.2794 4.93934 20.5607C5.22064 20.842 5.60218 21 6 21H18C18.3978 21 18.7794 20.842 19.0607 20.5607C19.342 20.2794 19.5 19.8978 19.5 19.5V6H20.25C20.4489 6 20.6397 5.92098 20.7803 5.78033C20.921 5.63968 21 5.44891 21 5.25C21 5.05109 20.921 4.86032 20.7803 4.71967C20.6397 4.57902 20.4489 4.5 20.25 4.5ZM9 3.75C9 3.55109 9.07902 3.36032 9.21967 3.21967C9.36032 3.07902 9.55109 3 9.75 3H14.25C14.4489 3 14.6397 3.07902 14.7803 3.21967C14.921 3.36032 15 3.55109 15 3.75V4.5H9V3.75ZM18 19.5H6V6H18V19.5ZM10.5 9.75V15.75C10.5 15.9489 10.421 16.1397 10.2803 16.2803C10.1397 16.421 9.94891 16.5 9.75 16.5C9.55109 16.5 9.36032 16.421 9.21967 16.2803C9.07902 16.1397 9 15.9489 9 15.75V9.75C9 9.55109 9.07902 9.36032 9.21967 9.21967C9.36032 9.07902 9.55109 9 9.75 9C9.94891 9 10.1397 9.07902 10.2803 9.21967C10.421 9.36032 10.5 9.55109 10.5 9.75ZM15 9.75V15.75C15 15.9489 14.921 16.1397 14.7803 16.2803C14.6397 16.421 14.4489 16.5 14.25 16.5C14.0511 16.5 13.8603 16.421 13.7197 16.2803C13.579 16.1397 13.5 15.9489 13.5 15.75V9.75C13.5 9.55109 13.579 9.36032 13.7197 9.21967C13.8603 9.07902 14.0511 9 14.25 9C14.4489 9 14.6397 9.07902 14.7803 9.21967C14.921 9.36032 15 9.55109 15 9.75Z"
                                                    fill="#E03C22"></path>
                                            </svg></a></div>
                                </div>

                                <div className="floor-plan-box d-flex gap-2 mb-2">
                                    <div className="form-left-box p-0">
                                               <div className='event-hosts-details  box-card Explore-card p-2'>
                                                    <div className="event-host-box d-flex align-items-center justify-content-between gap-2">
                                                        <div className='left-img-box d-flex align-items-center gap-2'>
                                                            <div className='img'>
                                                                <Image src={EventsRecommended01} alt=""></Image>
                                                            </div>
                                                            <div className='text'>
                                                                <h6>Mili Kababic</h6>
                                                                <p>Arrca, Ghana</p>
                                                            </div>
                                                        </div>
                                                        <div className="right-text-box txet-end">
                                                            <div className="top-review text-end d-flex align-items-center gap-1 justify-content-end">
                                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8.30469" r="8" fill="#DB8AE8"/><path d="M8.76559 4.53315L9.54782 6.0976C9.65448 6.31537 9.93893 6.52426 10.1789 6.56426L11.5967 6.79982C12.5034 6.95093 12.7167 7.60871 12.0634 8.2576L10.9611 9.35982C10.7745 9.54648 10.6723 9.90648 10.73 10.1643L11.0456 11.5287C11.2945 12.6087 10.7211 13.0265 9.76559 12.462L8.4367 11.6754C8.1967 11.5332 7.80115 11.5332 7.5567 11.6754L6.22782 12.462C5.2767 13.0265 4.69893 12.6043 4.94782 11.5287L5.26337 10.1643C5.32115 9.90648 5.21893 9.54648 5.03226 9.35982L3.93004 8.2576C3.28115 7.60871 3.49004 6.95093 4.3967 6.79982L5.81448 6.56426C6.05004 6.52426 6.33448 6.31537 6.44115 6.0976L7.22337 4.53315C7.65004 3.68426 8.34337 3.68426 8.76559 4.53315Z" fill="white"/></svg>
                                                                <span>4.2</span>
                                                            </div>
                                                            <p className="m-0 p-0">2345 reviews</p>
                                                        </div>
                                                    </div>
                                                </div>
                                    </div>
                                    <div className="right-box-delete position-relative d-flex flex-column"><a className="delete-box" href=""><svg width="24"
                                                height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                <path
                                                    d="M20.25 4.5H16.5V3.75C16.5 3.15326 16.2629 2.58097 15.841 2.15901C15.419 1.73705 14.8467 1.5 14.25 1.5H9.75C9.15326 1.5 8.58097 1.73705 8.15901 2.15901C7.73705 2.58097 7.5 3.15326 7.5 3.75V4.5H3.75C3.55109 4.5 3.36032 4.57902 3.21967 4.71967C3.07902 4.86032 3 5.05109 3 5.25C3 5.44891 3.07902 5.63968 3.21967 5.78033C3.36032 5.92098 3.55109 6 3.75 6H4.5V19.5C4.5 19.8978 4.65804 20.2794 4.93934 20.5607C5.22064 20.842 5.60218 21 6 21H18C18.3978 21 18.7794 20.842 19.0607 20.5607C19.342 20.2794 19.5 19.8978 19.5 19.5V6H20.25C20.4489 6 20.6397 5.92098 20.7803 5.78033C20.921 5.63968 21 5.44891 21 5.25C21 5.05109 20.921 4.86032 20.7803 4.71967C20.6397 4.57902 20.4489 4.5 20.25 4.5ZM9 3.75C9 3.55109 9.07902 3.36032 9.21967 3.21967C9.36032 3.07902 9.55109 3 9.75 3H14.25C14.4489 3 14.6397 3.07902 14.7803 3.21967C14.921 3.36032 15 3.55109 15 3.75V4.5H9V3.75ZM18 19.5H6V6H18V19.5ZM10.5 9.75V15.75C10.5 15.9489 10.421 16.1397 10.2803 16.2803C10.1397 16.421 9.94891 16.5 9.75 16.5C9.55109 16.5 9.36032 16.421 9.21967 16.2803C9.07902 16.1397 9 15.9489 9 15.75V9.75C9 9.55109 9.07902 9.36032 9.21967 9.21967C9.36032 9.07902 9.55109 9 9.75 9C9.94891 9 10.1397 9.07902 10.2803 9.21967C10.421 9.36032 10.5 9.55109 10.5 9.75ZM15 9.75V15.75C15 15.9489 14.921 16.1397 14.7803 16.2803C14.6397 16.421 14.4489 16.5 14.25 16.5C14.0511 16.5 13.8603 16.421 13.7197 16.2803C13.579 16.1397 13.5 15.9489 13.5 15.75V9.75C13.5 9.55109 13.579 9.36032 13.7197 9.21967C13.8603 9.07902 14.0511 9 14.25 9C14.4489 9 14.6397 9.07902 14.7803 9.21967C14.921 9.36032 15 9.55109 15 9.75Z"
                                                    fill="#E03C22"></path>
                                            </svg></a></div>
                                </div>
                                
                            </div>
                        </div>
                        <div className='col-md-6'>
                            <div className="heading-head mb-2">
                                    <p className="mb-0 fw-bold">Gateman Library</p>    
                            </div>
                            <div className='story-details-sec mb-24'>
                                <div className='story-box'>
                                    <div className='top-box'>
                                        <div className='communities-list'>
                                            <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-2 pb-2 border-bottom'>
                                                <div className='left-box d-flex align-items-center gap-2'>
                                                    <div className='img-box'>
                                                        <Image src={EventsRecommended01} alt="" />
                                                    </div>
                                                    <div className='text-box'>
                                                        <h6>Kofi</h6>
                                                    </div>
                                                </div>
                                                <div className="events-btn d-flex align-items-center gap-2 ms-auto">
                                                    <a className="btn-small-box btn-blue-box d-flex align-items-center gap-1 text-center" href="">
                                                        <span>Available</span>
                                                    </a>    
                                                </div>
                                                <div className="event-hosts-details ">
                                                    <div className="event-host-box d-flex align-items-center justify-content-between gap-2">
                                                            <div className="top-review text-end d-flex align-items-center gap-1 justify-content-end">
                                                                <svg width="16"
                                                                    height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <circle cx="8" cy="8.30469" r="8" fill="#DB8AE8"></circle>
                                                                    <path
                                                                        d="M8.76559 4.53315L9.54782 6.0976C9.65448 6.31537 9.93893 6.52426 10.1789 6.56426L11.5967 6.79982C12.5034 6.95093 12.7167 7.60871 12.0634 8.2576L10.9611 9.35982C10.7745 9.54648 10.6723 9.90648 10.73 10.1643L11.0456 11.5287C11.2945 12.6087 10.7211 13.0265 9.76559 12.462L8.4367 11.6754C8.1967 11.5332 7.80115 11.5332 7.5567 11.6754L6.22782 12.462C5.2767 13.0265 4.69893 12.6043 4.94782 11.5287L5.26337 10.1643C5.32115 9.90648 5.21893 9.54648 5.03226 9.35982L3.93004 8.2576C3.28115 7.60871 3.49004 6.95093 4.3967 6.79982L5.81448 6.56426C6.05004 6.52426 6.33448 6.31537 6.44115 6.0976L7.22337 4.53315C7.65004 3.68426 8.34337 3.68426 8.76559 4.53315Z"
                                                                        fill="white"></path>
                                                                </svg>
                                                                <span>4.2</span>
                                                            </div>    
                                                    </div>
                                                </div>
                                                <div className="right-box">
                                                    <Dropdown className="cust-dropdown-box">
                                                        <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                                                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.834 4.58333C12.834 3.575 12.009 2.75 11.0007 2.75C9.99232 2.75 9.16732 3.575 9.16732 4.58333C9.16732 5.59167 9.99232 6.41667 11.0007 6.41667C12.009 6.41667 12.834 5.59167 12.834 4.58333Z" fill="#262626"/><path d="M12.834 17.4163C12.834 16.408 12.009 15.583 11.0007 15.583C9.99232 15.583 9.16732 16.408 9.16732 17.4163C9.16732 18.4247 9.99232 19.2497 11.0007 19.2497C12.009 19.2497 12.834 18.4247 12.834 17.4163Z" fill="#262626"/><path d="M12.834 11.0003C12.834 9.99199 12.009 9.16699 11.0007 9.16699C9.99232 9.16699 9.16732 9.99199 9.16732 11.0003C9.16732 12.0087 9.99232 12.8337 11.0007 12.8337C12.009 12.8337 12.834 12.0087 12.834 11.0003Z" fill="#262626"/></svg>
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
                                <div className='story-box'>
                                    <div className='top-box'>
                                        <div className='communities-list'>
                                            <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-2 pb-2 border-bottom'>
                                                <div className='left-box d-flex align-items-center gap-2'>
                                                    <div className='img-box'>
                                                        <Image src={EventsRecommended01} alt="" />
                                                    </div>
                                                    <div className='text-box'>
                                                        <h6>Akosua</h6>
                                                    </div>
                                                </div>
                                                <div className="events-btn d-flex align-items-center gap-2 ms-auto">
                                                    <a className="btn-small-box btn-blue-box d-flex align-items-center gap-1 text-center" href="">
                                                        <span>Available</span>
                                                    </a>    
                                                </div>
                                                <div className="event-hosts-details ">
                                                    <div className="event-host-box d-flex align-items-center justify-content-between gap-2">
                                                            <div className="top-review text-end d-flex align-items-center gap-1 justify-content-end">
                                                                <svg width="16"
                                                                    height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <circle cx="8" cy="8.30469" r="8" fill="#DB8AE8"></circle>
                                                                    <path
                                                                        d="M8.76559 4.53315L9.54782 6.0976C9.65448 6.31537 9.93893 6.52426 10.1789 6.56426L11.5967 6.79982C12.5034 6.95093 12.7167 7.60871 12.0634 8.2576L10.9611 9.35982C10.7745 9.54648 10.6723 9.90648 10.73 10.1643L11.0456 11.5287C11.2945 12.6087 10.7211 13.0265 9.76559 12.462L8.4367 11.6754C8.1967 11.5332 7.80115 11.5332 7.5567 11.6754L6.22782 12.462C5.2767 13.0265 4.69893 12.6043 4.94782 11.5287L5.26337 10.1643C5.32115 9.90648 5.21893 9.54648 5.03226 9.35982L3.93004 8.2576C3.28115 7.60871 3.49004 6.95093 4.3967 6.79982L5.81448 6.56426C6.05004 6.52426 6.33448 6.31537 6.44115 6.0976L7.22337 4.53315C7.65004 3.68426 8.34337 3.68426 8.76559 4.53315Z"
                                                                        fill="white"></path>
                                                                </svg>
                                                                <span>4.2</span>
                                                            </div>    
                                                    </div>
                                                </div>
                                                <div className="right-box">
                                                    <Dropdown className="cust-dropdown-box">
                                                        <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                                                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.834 4.58333C12.834 3.575 12.009 2.75 11.0007 2.75C9.99232 2.75 9.16732 3.575 9.16732 4.58333C9.16732 5.59167 9.99232 6.41667 11.0007 6.41667C12.009 6.41667 12.834 5.59167 12.834 4.58333Z" fill="#262626"/><path d="M12.834 17.4163C12.834 16.408 12.009 15.583 11.0007 15.583C9.99232 15.583 9.16732 16.408 9.16732 17.4163C9.16732 18.4247 9.99232 19.2497 11.0007 19.2497C12.009 19.2497 12.834 18.4247 12.834 17.4163Z" fill="#262626"/><path d="M12.834 11.0003C12.834 9.99199 12.009 9.16699 11.0007 9.16699C9.99232 9.16699 9.16732 9.99199 9.16732 11.0003C9.16732 12.0087 9.99232 12.8337 11.0007 12.8337C12.009 12.8337 12.834 12.0087 12.834 11.0003Z" fill="#262626"/></svg>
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
                                <div className='story-box'>
                                    <div className='top-box'>
                                        <div className='communities-list'>
                                            <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-2 pb-2 border-bottom'>
                                                <div className='left-box d-flex align-items-center gap-2'>
                                                    <div className='img-box'>
                                                        <Image src={EventsRecommended01} alt="" />
                                                    </div>
                                                    <div className='text-box'>
                                                        <h6>Kwame</h6>
                                                    </div>
                                                </div>
                                                <div className="events-btn d-flex align-items-center gap-2 ms-auto">
                                                    <a className="btn-small-box btn-green-box d-flex align-items-center gap-1 text-center" href="">
                                                        <span>Assigned</span>
                                                    </a>    
                                                </div>
                                                <div className="event-hosts-details ">
                                                    <div className="event-host-box d-flex align-items-center justify-content-between gap-2">
                                                            <div className="top-review text-end d-flex align-items-center gap-1 justify-content-end">
                                                                <svg width="16"
                                                                    height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <circle cx="8" cy="8.30469" r="8" fill="#DB8AE8"></circle>
                                                                    <path
                                                                        d="M8.76559 4.53315L9.54782 6.0976C9.65448 6.31537 9.93893 6.52426 10.1789 6.56426L11.5967 6.79982C12.5034 6.95093 12.7167 7.60871 12.0634 8.2576L10.9611 9.35982C10.7745 9.54648 10.6723 9.90648 10.73 10.1643L11.0456 11.5287C11.2945 12.6087 10.7211 13.0265 9.76559 12.462L8.4367 11.6754C8.1967 11.5332 7.80115 11.5332 7.5567 11.6754L6.22782 12.462C5.2767 13.0265 4.69893 12.6043 4.94782 11.5287L5.26337 10.1643C5.32115 9.90648 5.21893 9.54648 5.03226 9.35982L3.93004 8.2576C3.28115 7.60871 3.49004 6.95093 4.3967 6.79982L5.81448 6.56426C6.05004 6.52426 6.33448 6.31537 6.44115 6.0976L7.22337 4.53315C7.65004 3.68426 8.34337 3.68426 8.76559 4.53315Z"
                                                                        fill="white"></path>
                                                                </svg>
                                                                <span>4.2</span>
                                                            </div>    
                                                    </div>
                                                </div>
                                                <div className="right-box">
                                                    <Dropdown className="cust-dropdown-box">
                                                        <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                                                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.834 4.58333C12.834 3.575 12.009 2.75 11.0007 2.75C9.99232 2.75 9.16732 3.575 9.16732 4.58333C9.16732 5.59167 9.99232 6.41667 11.0007 6.41667C12.009 6.41667 12.834 5.59167 12.834 4.58333Z" fill="#262626"/><path d="M12.834 17.4163C12.834 16.408 12.009 15.583 11.0007 15.583C9.99232 15.583 9.16732 16.408 9.16732 17.4163C9.16732 18.4247 9.99232 19.2497 11.0007 19.2497C12.009 19.2497 12.834 18.4247 12.834 17.4163Z" fill="#262626"/><path d="M12.834 11.0003C12.834 9.99199 12.009 9.16699 11.0007 9.16699C9.99232 9.16699 9.16732 9.99199 9.16732 11.0003C9.16732 12.0087 9.99232 12.8337 11.0007 12.8337C12.009 12.8337 12.834 12.0087 12.834 11.0003Z" fill="#262626"/></svg>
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
                                <div className='story-box'>
                                    <div className='top-box'>
                                        <div className='communities-list'>
                                            <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-2 pb-2 border-bottom'>
                                                <div className='left-box d-flex align-items-center gap-2'>
                                                    <div className='img-box'>
                                                        <Image src={EventsRecommended01} alt="" />
                                                    </div>
                                                    <div className='text-box'>
                                                        <h6>Yaw</h6>
                                                    </div>
                                                </div>
                                                <div className="events-btn d-flex align-items-center gap-2 ms-auto">
                                                    <a className="btn-small-box btn-green-box d-flex align-items-center gap-1 text-center" href="">
                                                        <span>Assigned</span>
                                                    </a>    
                                                </div>
                                                <div className="event-hosts-details ">
                                                    <div className="event-host-box d-flex align-items-center justify-content-between gap-2">
                                                            <div className="top-review text-end d-flex align-items-center gap-1 justify-content-end">
                                                                <svg width="16"
                                                                    height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <circle cx="8" cy="8.30469" r="8" fill="#DB8AE8"></circle>
                                                                    <path
                                                                        d="M8.76559 4.53315L9.54782 6.0976C9.65448 6.31537 9.93893 6.52426 10.1789 6.56426L11.5967 6.79982C12.5034 6.95093 12.7167 7.60871 12.0634 8.2576L10.9611 9.35982C10.7745 9.54648 10.6723 9.90648 10.73 10.1643L11.0456 11.5287C11.2945 12.6087 10.7211 13.0265 9.76559 12.462L8.4367 11.6754C8.1967 11.5332 7.80115 11.5332 7.5567 11.6754L6.22782 12.462C5.2767 13.0265 4.69893 12.6043 4.94782 11.5287L5.26337 10.1643C5.32115 9.90648 5.21893 9.54648 5.03226 9.35982L3.93004 8.2576C3.28115 7.60871 3.49004 6.95093 4.3967 6.79982L5.81448 6.56426C6.05004 6.52426 6.33448 6.31537 6.44115 6.0976L7.22337 4.53315C7.65004 3.68426 8.34337 3.68426 8.76559 4.53315Z"
                                                                        fill="white"></path>
                                                                </svg>
                                                                <span>4.2</span>
                                                            </div>    
                                                    </div>
                                                </div>
                                                <div className="right-box">
                                                    <Dropdown className="cust-dropdown-box">
                                                        <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                                                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.834 4.58333C12.834 3.575 12.009 2.75 11.0007 2.75C9.99232 2.75 9.16732 3.575 9.16732 4.58333C9.16732 5.59167 9.99232 6.41667 11.0007 6.41667C12.009 6.41667 12.834 5.59167 12.834 4.58333Z" fill="#262626"/><path d="M12.834 17.4163C12.834 16.408 12.009 15.583 11.0007 15.583C9.99232 15.583 9.16732 16.408 9.16732 17.4163C9.16732 18.4247 9.99232 19.2497 11.0007 19.2497C12.009 19.2497 12.834 18.4247 12.834 17.4163Z" fill="#262626"/><path d="M12.834 11.0003C12.834 9.99199 12.009 9.16699 11.0007 9.16699C9.99232 9.16699 9.16732 9.99199 9.16732 11.0003C9.16732 12.0087 9.99232 12.8337 11.0007 12.8337C12.009 12.8337 12.834 12.0087 12.834 11.0003Z" fill="#262626"/></svg>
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
                                <div className='story-box'>
                                    <div className='top-box'>
                                        <div className='communities-list'>
                                            <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-2 pb-2 border-bottom'>
                                                <div className='left-box d-flex align-items-center gap-2'>
                                                    <div className='img-box'>
                                                        <Image src={EventsRecommended01} alt="" />
                                                    </div>
                                                    <div className='text-box'>
                                                        <h6>Afia</h6>
                                                    </div>
                                                </div>
                                                <div className="events-btn d-flex align-items-center gap-2 ms-auto">
                                                    <a className="btn-small-box d-flex align-items-center gap-1 text-center" href="">
                                                        <span>Busy</span>
                                                    </a>    
                                                </div>
                                                <div className="event-hosts-details ">
                                                    <div className="event-host-box d-flex align-items-center justify-content-between gap-2">
                                                            <div className="top-review text-end d-flex align-items-center gap-1 justify-content-end">
                                                                <svg width="16"
                                                                    height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                                    <circle cx="8" cy="8.30469" r="8" fill="#DB8AE8"></circle>
                                                                    <path
                                                                        d="M8.76559 4.53315L9.54782 6.0976C9.65448 6.31537 9.93893 6.52426 10.1789 6.56426L11.5967 6.79982C12.5034 6.95093 12.7167 7.60871 12.0634 8.2576L10.9611 9.35982C10.7745 9.54648 10.6723 9.90648 10.73 10.1643L11.0456 11.5287C11.2945 12.6087 10.7211 13.0265 9.76559 12.462L8.4367 11.6754C8.1967 11.5332 7.80115 11.5332 7.5567 11.6754L6.22782 12.462C5.2767 13.0265 4.69893 12.6043 4.94782 11.5287L5.26337 10.1643C5.32115 9.90648 5.21893 9.54648 5.03226 9.35982L3.93004 8.2576C3.28115 7.60871 3.49004 6.95093 4.3967 6.79982L5.81448 6.56426C6.05004 6.52426 6.33448 6.31537 6.44115 6.0976L7.22337 4.53315C7.65004 3.68426 8.34337 3.68426 8.76559 4.53315Z"
                                                                        fill="white"></path>
                                                                </svg>
                                                                <span>4.2</span>
                                                            </div>    
                                                    </div>
                                                </div>
                                                <div className="right-box">
                                                    <Dropdown className="cust-dropdown-box">
                                                        <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                                                <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.834 4.58333C12.834 3.575 12.009 2.75 11.0007 2.75C9.99232 2.75 9.16732 3.575 9.16732 4.58333C9.16732 5.59167 9.99232 6.41667 11.0007 6.41667C12.009 6.41667 12.834 5.59167 12.834 4.58333Z" fill="#262626"/><path d="M12.834 17.4163C12.834 16.408 12.009 15.583 11.0007 15.583C9.99232 15.583 9.16732 16.408 9.16732 17.4163C9.16732 18.4247 9.99232 19.2497 11.0007 19.2497C12.009 19.2497 12.834 18.4247 12.834 17.4163Z" fill="#262626"/><path d="M12.834 11.0003C12.834 9.99199 12.009 9.16699 11.0007 9.16699C9.99232 9.16699 9.16732 9.99199 9.16732 11.0003C9.16732 12.0087 9.99232 12.8337 11.0007 12.8337C12.009 12.8337 12.834 12.0087 12.834 11.0003Z" fill="#262626"/></svg>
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
                            </div>
                        </div>
                    </div>
            </Modal.Body>
            <Modal.Footer className="modal-footer-box justify-content-end border-top px-0 pb-0">
                <button className='btn btn-primary btn-light'>Close</button>
                <button className='btn btn-primary'>Save Details</button>
            </Modal.Footer>
        </Modal>
    );
};

export default SelectingGateman;
