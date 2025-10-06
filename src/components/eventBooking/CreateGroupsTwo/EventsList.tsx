"use client";
import Image from "next/image";
import Link from 'next/link'
import React from 'react'
import { Dropdown } from 'react-bootstrap'
import CreateEventsLogo01 from '../../../../public/images/createEventsLogo.png'
import CreateEventsLogo02 from '../../../../public/images/EventsLogo02.png'
import CreateEventsLogo03 from '../../../../public/images/eventsLogo03.png'




const EventsList = () => {
  return (
    <div className='events-list-sec'>
        <div className='events-list-box d-flex align-items-center gap-2 justify-content-between flex-wrap box-card p-16'>
            <div className='d-flex align-items-center gap-2 left-box'>
                <div className='img-box text-center'>
                    <Image src={CreateEventsLogo01} alt=""></Image>
                </div>
                <div className='details-list'>
                    <h2>New York Fashion Week</h2>
                    <ul className='p-0 list-unstyled m-0 d-flex align-items-center gap-1 flex-wrap'>
                        <li className='txet-purple'>#Fashion & Lifestyle</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Paid</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Public</li>
                    </ul>
                </div>
            </div>
            <div className='listing-box'>
                <ul className='d-flex list-unstyled align-items-center gap-2'>
                    <li className='text-center'>
                        -- <span className='d-block'>Requests</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        -- <span className='d-block'>Members</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        -- <span className='d-block'>Events</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        -- <span className='d-block'>Admins</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        -- <span className='d-block'>Saved</span>
                    </li>
                </ul>
            </div>
            <div className='enclava-text'>
                <p className='m-0 p-0'>Get ready for an unforgettable day of connection, fun, and good vibes! 🎉 Join us for a high-energy social event where meeting new people is just the beginning. Whether you're here to make friends, network, or just unwind — we’ve got something for everyone.</p>
            </div>
            <div className='events-btn d-flex align-items-center gap-2 w-auto'>
                {/* <Link className='btn-small-box btn-yellow-box d-flex align-items-center gap-1 text-center' href="">
                    <span>In Review</span>
                </Link> */}
                <div className='dropDown-box'>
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
        <div className='events-list-box d-flex align-items-center gap-2 justify-content-between flex-wrap box-card p-16'>
            <div className='d-flex align-items-center gap-2 left-box'>
                <div className='img-box text-center'>
                    <Image src={CreateEventsLogo02} alt=""></Image>
                </div>
                <div className='details-list'>
                    <h2>Local Food Fest</h2>
                    <ul className='p-0 list-unstyled m-0 d-flex align-items-center gap-1 flex-wrap'>
                        <li className='txet-purple'>#Food & Culture</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Free</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Public</li>
                    </ul>
                </div>
            </div>
            <div className='listing-box'>
                <ul className='d-flex list-unstyled align-items-center gap-2'>
                    <li className='text-center'>
                        12 <span className='d-block'>Requests</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        253 <span className='d-block'>Members</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        52 <span className='d-block'>Events</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        12 <span className='d-block'>Admins</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        85 <span className='d-block'>Saved</span>
                    </li>
                </ul>
            </div>
            <div className='enclava-text'>
                <p className='m-0 p-0'>Get ready for an unforgettable day of connection, fun, and good vibes! 🎉 Join us for a high-energy social event where meeting new people is just the beginning. Whether you're here to make friends, network, or just unwind — we’ve got something for everyone.</p>
            </div>
            <div className='events-btn d-flex align-items-center gap-2 w-auto'>
                {/* <Link className='btn-small-box btn-green-box d-flex align-items-center gap-1 text-center' href="">
                    <span>Verified</span>
                </Link> */}
                <div className='dropDown-box'>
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
        <div className='events-list-box d-flex align-items-center gap-2 justify-content-between flex-wrap box-card p-16'>
            <div className='d-flex align-items-center gap-2 left-box'>
                <div className='img-box text-center'>
                    <Image src={CreateEventsLogo03} alt=""></Image>
                </div>
                <div className='details-list'>
                    <h2>Indian’s in Ghana</h2>
                    <ul className='p-0 list-unstyled m-0 d-flex align-items-center gap-1 flex-wrap'>
                        <li className='txet-purple'>#Socialty Building</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Free</li>
                        <li>
                            <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                        </li>
                        <li>Privet</li>
                    </ul>
                </div>
            </div>
            <div className='listing-box'>
                <ul className='d-flex list-unstyled align-items-center gap-2'>
                    <li className='text-center'>
                        12 <span className='d-block'>Requests</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        253 <span className='d-block'>Members</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        52 <span className='d-block'>Events</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        12 <span className='d-block'>Admins</span>
                    </li>
                    <li>
                        <svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg>
                    </li>
                    <li className='text-center'>
                        85 <span className='d-block'>Saved</span>
                    </li>
                </ul>
            </div>
            <div className='enclava-text'>
                <p className='m-0 p-0'>Get ready for an unforgettable day of connection, fun, and good vibes! 🎉 Join us for a high-energy social event where meeting new people is just the beginning. Whether you're here to make friends, network, or just unwind — we’ve got something for everyone.</p>
            </div>
            <div className='events-btn d-flex align-items-center gap-2 w-auto'>
                {/* <Link className='btn-small-box btn-green-box d-flex align-items-center gap-1 text-center' href="">
                    <span>Verified</span>
                </Link> */}
                <div className='dropDown-box'>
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
  )
}

export default EventsList