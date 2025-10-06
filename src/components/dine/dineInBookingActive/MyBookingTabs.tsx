"use client";

import React, { useRef, useState } from 'react'
import Image from "next/image";

import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Dropdown from 'react-bootstrap/Dropdown';

import reorder01 from '../../../../public/images/reorder-img.png'
import MyBooking01 from '../../../../public/images/MyBooking-01.png'
import Form from 'react-bootstrap/Form';

import Link from 'next/link';



const MyBookingTabs = () => {
    
    const [expanded1, setExpanded1] = useState(false);
    const [expanded2, setExpanded2] = useState(false);
    
    const contentRef1 = useRef<HTMLDivElement | null>(null);
    const contentRef2 = useRef<HTMLDivElement | null>(null);
    
      
      const toggleExpand = (ref: React.RefObject<HTMLDivElement>, setExpanded: React.Dispatch<React.SetStateAction<boolean>>, expanded: boolean) => {
        if (ref.current) {
          ref.current.style.height = expanded ? "240px" : `${ref.current.scrollHeight}px`;
        }
        setExpanded(!expanded);
      };
    
      return (
        <div className='tabs-mart-sec myBooking-sec sec-gap pt-0 mb-0 pb-0'>
            <div className='container bg-dark-gray pb-4'>
                <div className='tabs-inner-booking position-relative'>
                    <Tabs defaultActiveKey="active-box" id="justify-tab-example" className="mb-3" justify>
                        <Tab eventKey="active-box" title="Active">
                            <div className='tabs-booking-inner px-40'>
                                <div className='row'>
                                    <div className='col-md-12'>
                                        <div className='list-buttton-top-box'>
                                            <ul className='d-flex flex-wrap align-items-center gap-2'>
                                                <li>
                                                    <Link href="" className='btn btn-primary'>Favorites</Link>
                                                </li>
                                                <li>
                                                    <Dropdown>
                                                        <Dropdown.Toggle variant="success" id="dropdown-basic">
                                                        Price 149-300
                                                        </Dropdown.Toggle>
    
                                                        <Dropdown.Menu>
                                                            <Dropdown.Item href="#/action-1">Price 149-300</Dropdown.Item>
                                                            <Dropdown.Item href="#/action-2">Price 149-300 action</Dropdown.Item>
                                                            <Dropdown.Item href="#/action-3">Price 149-300 else</Dropdown.Item>
                                                        </Dropdown.Menu>
                                                    </Dropdown>
                                                </li>
                                                <li>
                                                    <Link href="" className='btn btn-primary'>Price&#62;300</Link>
                                                </li>
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                                <div className='row'>
                                    <div className='col-lg-4 col-md-6 mb-3'>
                                        <div className='tabs-booking-box'>
                                            <div className='myBooking-box'>
                                                <div className='top-booking d-flex align-items-center gap-2 justify-content-between'>
                                                    <h2>Jan 24, 2025 - 17:00 PM</h2>
                                                    <Form>
                                                        <Form.Check type="switch" id="custom-switch" label="Remind me" />
                                                    </Form>
                                                </div>
                                                <div className='mid-box-booking d-flex align-items-center gap-2 '>
                                                    <div className='left-img-box'>
                                                        <Image src={MyBooking01} alt="" />
                                                    </div>
                                                    <div className='right-text-box d-flex gap-2'>
                                                        <div className='text-details'>
                                                            <h3>Buka Restaurant.....</h3>
                                                            <ul className='lsting-price d-flex align-items-center'>
                                                                <li>₵24.00 for two</li>
                                                                <li>40-45 mins</li>
                                                            </ul>
                                                            <ul className='text-inline-box d-flex align-items-center'>
                                                                <li>Mexican ,</li>
                                                                <li>Italian ,</li> 
                                                                <li>African</li>
                                                            </ul>
                                                            <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>
                                                        </div>
                                                        <div className='rating-box'>
                                                            <h6 className='d-flex align-items-center'>
                                                                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="5.33008" cy="5.5" r="5" fill="#DB8AE8"/><path d="M5.81175 3.14108L6.30064 4.11886C6.3673 4.25497 6.54508 4.38553 6.69508 4.41053L7.58119 4.55775C8.14786 4.65219 8.28119 5.0633 7.87286 5.46886L7.18397 6.15775C7.0673 6.27441 7.00341 6.49941 7.03953 6.66053L7.23675 7.5133C7.3923 8.1883 7.03397 8.44941 6.43675 8.09664L5.60619 7.60497C5.45619 7.51608 5.20897 7.51608 5.05619 7.60497L4.22564 8.09664C3.63119 8.44941 3.27008 8.18553 3.42564 7.5133L3.62286 6.66053C3.65897 6.49941 3.59508 6.27441 3.47841 6.15775L2.78953 5.46886C2.38397 5.0633 2.51453 4.65219 3.08119 4.55775L3.9673 4.41053C4.11453 4.38553 4.2923 4.25497 4.35897 4.11886L4.84786 3.14108C5.11453 2.61053 5.54786 2.61053 5.81175 3.14108Z" fill="white"/></svg>
                                                                <span>4.2</span>
                                                            </h6>
                                                        </div>
                                                    </div>
                                                </div>
                                                <ul className='btn-box-bottom d-flex align-items-center gap-2'>
                                                    <li>
                                                        <Link href="" className='btn btn-light'>cancel</Link>
                                                    </li>  
                                                    <li>
                                                        <Link href="" className='btn btn-primary'>Navigate</Link>
                                                    </li>
                                                </ul>
                                            </div>   
                                        </div>
                                    </div>
                                    <div className='col-lg-4 col-md-6 mb-3'>
                                        <div className='tabs-booking-box'>
                                            <div className='myBooking-box'>
                                                <div className='top-booking d-flex align-items-center gap-2 justify-content-between'>
                                                    <h2>Jan 24, 2025 - 17:00 PM</h2>
                                                    <Form>
                                                        <Form.Check type="switch" id="custom-switch" label="Remind me" />
                                                    </Form>
                                                </div>
                                                <div className='mid-box-booking d-flex align-items-center gap-2 '>
                                                    <div className='left-img-box'>
                                                        <Image src={MyBooking01} alt="" />
                                                    </div>
                                                    <div className='right-text-box d-flex gap-2'>
                                                        <div className='text-details'>
                                                            <h3>Buka Restaurant.....</h3>
                                                            <ul className='lsting-price d-flex align-items-center'>
                                                                <li>₵24.00 for two</li>
                                                                <li>40-45 mins</li>
                                                            </ul>
                                                            <ul className='text-inline-box d-flex align-items-center'>
                                                                <li>Mexican ,</li>
                                                                <li>Italian ,</li> 
                                                                <li>African</li>
                                                            </ul>
                                                            <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>
                                                        </div>
                                                        <div className='rating-box'>
                                                            <h6 className='d-flex align-items-center'>
                                                                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="5.33008" cy="5.5" r="5" fill="#DB8AE8"/><path d="M5.81175 3.14108L6.30064 4.11886C6.3673 4.25497 6.54508 4.38553 6.69508 4.41053L7.58119 4.55775C8.14786 4.65219 8.28119 5.0633 7.87286 5.46886L7.18397 6.15775C7.0673 6.27441 7.00341 6.49941 7.03953 6.66053L7.23675 7.5133C7.3923 8.1883 7.03397 8.44941 6.43675 8.09664L5.60619 7.60497C5.45619 7.51608 5.20897 7.51608 5.05619 7.60497L4.22564 8.09664C3.63119 8.44941 3.27008 8.18553 3.42564 7.5133L3.62286 6.66053C3.65897 6.49941 3.59508 6.27441 3.47841 6.15775L2.78953 5.46886C2.38397 5.0633 2.51453 4.65219 3.08119 4.55775L3.9673 4.41053C4.11453 4.38553 4.2923 4.25497 4.35897 4.11886L4.84786 3.14108C5.11453 2.61053 5.54786 2.61053 5.81175 3.14108Z" fill="white"/></svg>
                                                                <span>4.2</span>
                                                            </h6>
                                                        </div>
                                                    </div>
                                                </div>
                                                <ul className='btn-box-bottom d-flex align-items-center gap-2'>
                                                    <li>
                                                        <Link href="" className='btn btn-light'>cancel</Link>
                                                    </li>  
                                                    <li>
                                                        <Link href="" className='btn btn-primary'>Navigate</Link>
                                                    </li>
                                                </ul>
                                            </div>   
                                        </div>
                                    </div>
                                    <div className='col-lg-4 col-md-6 mb-3'>
                                        <div className='tabs-booking-box'>
                                            <div className='myBooking-box'>
                                                <div className='top-booking d-flex align-items-center gap-2 justify-content-between'>
                                                    <h2>Jan 24, 2025 - 17:00 PM</h2>
                                                    <Form>
                                                        <Form.Check type="switch" id="custom-switch" label="Remind me" />
                                                    </Form>
                                                </div>
                                                <div className='mid-box-booking d-flex align-items-center gap-2 '>
                                                    <div className='left-img-box'>
                                                        <Image src={MyBooking01} alt="" />
                                                    </div>
                                                    <div className='right-text-box d-flex gap-2'>
                                                        <div className='text-details'>
                                                            <h3>Buka Restaurant.....</h3>
                                                            <ul className='lsting-price d-flex align-items-center'>
                                                                <li>₵24.00 for two</li>
                                                                <li>40-45 mins</li>
                                                            </ul>
                                                            <ul className='text-inline-box d-flex align-items-center'>
                                                                <li>Mexican ,</li>
                                                                <li>Italian ,</li> 
                                                                <li>African</li>
                                                            </ul>
                                                            <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>
                                                        </div>
                                                        <div className='rating-box'>
                                                            <h6 className='d-flex align-items-center'>
                                                                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="5.33008" cy="5.5" r="5" fill="#DB8AE8"/><path d="M5.81175 3.14108L6.30064 4.11886C6.3673 4.25497 6.54508 4.38553 6.69508 4.41053L7.58119 4.55775C8.14786 4.65219 8.28119 5.0633 7.87286 5.46886L7.18397 6.15775C7.0673 6.27441 7.00341 6.49941 7.03953 6.66053L7.23675 7.5133C7.3923 8.1883 7.03397 8.44941 6.43675 8.09664L5.60619 7.60497C5.45619 7.51608 5.20897 7.51608 5.05619 7.60497L4.22564 8.09664C3.63119 8.44941 3.27008 8.18553 3.42564 7.5133L3.62286 6.66053C3.65897 6.49941 3.59508 6.27441 3.47841 6.15775L2.78953 5.46886C2.38397 5.0633 2.51453 4.65219 3.08119 4.55775L3.9673 4.41053C4.11453 4.38553 4.2923 4.25497 4.35897 4.11886L4.84786 3.14108C5.11453 2.61053 5.54786 2.61053 5.81175 3.14108Z" fill="white"/></svg>
                                                                <span>4.2</span>
                                                            </h6>
                                                        </div>
                                                    </div>
                                                </div>
                                                <ul className='btn-box-bottom d-flex align-items-center gap-2'>
                                                    <li>
                                                        <Link href="" className='btn btn-light'>cancel</Link>
                                                    </li>  
                                                    <li>
                                                        <Link href="" className='btn btn-primary'>Navigate</Link>
                                                    </li>
                                                </ul>
                                            </div>   
                                        </div>
                                    </div>
                                    <div className='col-lg-4 col-md-6 mb-3'>
                                        <div className='tabs-booking-box'>
                                            <div className='myBooking-box'>
                                                <div className='top-booking d-flex align-items-center gap-2 justify-content-between'>
                                                    <h2>Jan 24, 2025 - 17:00 PM</h2>
                                                    <Form>
                                                        <Form.Check type="switch" id="custom-switch" label="Remind me" />
                                                    </Form>
                                                </div>
                                                <div className='mid-box-booking d-flex align-items-center gap-2 '>
                                                    <div className='left-img-box'>
                                                        <Image src={MyBooking01} alt="" />
                                                    </div>
                                                    <div className='right-text-box d-flex gap-2'>
                                                        <div className='text-details'>
                                                            <h3>Buka Restaurant.....</h3>
                                                            <ul className='lsting-price d-flex align-items-center'>
                                                                <li>₵24.00 for two</li>
                                                                <li>40-45 mins</li>
                                                            </ul>
                                                            <ul className='text-inline-box d-flex align-items-center'>
                                                                <li>Mexican ,</li>
                                                                <li>Italian ,</li> 
                                                                <li>African</li>
                                                            </ul>
                                                            <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>
                                                        </div>
                                                        <div className='rating-box'>
                                                            <h6 className='d-flex align-items-center'>
                                                                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="5.33008" cy="5.5" r="5" fill="#DB8AE8"/><path d="M5.81175 3.14108L6.30064 4.11886C6.3673 4.25497 6.54508 4.38553 6.69508 4.41053L7.58119 4.55775C8.14786 4.65219 8.28119 5.0633 7.87286 5.46886L7.18397 6.15775C7.0673 6.27441 7.00341 6.49941 7.03953 6.66053L7.23675 7.5133C7.3923 8.1883 7.03397 8.44941 6.43675 8.09664L5.60619 7.60497C5.45619 7.51608 5.20897 7.51608 5.05619 7.60497L4.22564 8.09664C3.63119 8.44941 3.27008 8.18553 3.42564 7.5133L3.62286 6.66053C3.65897 6.49941 3.59508 6.27441 3.47841 6.15775L2.78953 5.46886C2.38397 5.0633 2.51453 4.65219 3.08119 4.55775L3.9673 4.41053C4.11453 4.38553 4.2923 4.25497 4.35897 4.11886L4.84786 3.14108C5.11453 2.61053 5.54786 2.61053 5.81175 3.14108Z" fill="white"/></svg>
                                                                <span>4.2</span>
                                                            </h6>
                                                        </div>
                                                    </div>
                                                </div>
                                                <ul className='btn-box-bottom d-flex align-items-center gap-2'>
                                                    <li>
                                                        <Link href="" className='btn btn-light'>cancel</Link>
                                                    </li>  
                                                    <li>
                                                        <Link href="" className='btn btn-primary'>Navigate</Link>
                                                    </li>
                                                </ul>
                                            </div>   
                                        </div>
                                    </div>
                                    <div className='col-lg-4 col-md-6 mb-3'>
                                        <div className='tabs-booking-box'>
                                            <div className='myBooking-box'>
                                                <div className='top-booking d-flex align-items-center gap-2 justify-content-between'>
                                                    <h2>Jan 24, 2025 - 17:00 PM</h2>
                                                    <Form>
                                                        <Form.Check type="switch" id="custom-switch" label="Remind me" />
                                                    </Form>
                                                </div>
                                                <div className='mid-box-booking d-flex align-items-center gap-2 '>
                                                    <div className='left-img-box'>
                                                        <Image src={MyBooking01} alt="" />
                                                    </div>
                                                    <div className='right-text-box d-flex gap-2'>
                                                        <div className='text-details'>
                                                            <h3>Buka Restaurant.....</h3>
                                                            <ul className='lsting-price d-flex align-items-center'>
                                                                <li>₵24.00 for two</li>
                                                                <li>40-45 mins</li>
                                                            </ul>
                                                            <ul className='text-inline-box d-flex align-items-center'>
                                                                <li>Mexican ,</li>
                                                                <li>Italian ,</li> 
                                                                <li>African</li>
                                                            </ul>
                                                            <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>
                                                        </div>
                                                        <div className='rating-box'>
                                                            <h6 className='d-flex align-items-center'>
                                                                <svg width="11" height="11" viewBox="0 0 11 11" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="5.33008" cy="5.5" r="5" fill="#DB8AE8"/><path d="M5.81175 3.14108L6.30064 4.11886C6.3673 4.25497 6.54508 4.38553 6.69508 4.41053L7.58119 4.55775C8.14786 4.65219 8.28119 5.0633 7.87286 5.46886L7.18397 6.15775C7.0673 6.27441 7.00341 6.49941 7.03953 6.66053L7.23675 7.5133C7.3923 8.1883 7.03397 8.44941 6.43675 8.09664L5.60619 7.60497C5.45619 7.51608 5.20897 7.51608 5.05619 7.60497L4.22564 8.09664C3.63119 8.44941 3.27008 8.18553 3.42564 7.5133L3.62286 6.66053C3.65897 6.49941 3.59508 6.27441 3.47841 6.15775L2.78953 5.46886C2.38397 5.0633 2.51453 4.65219 3.08119 4.55775L3.9673 4.41053C4.11453 4.38553 4.2923 4.25497 4.35897 4.11886L4.84786 3.14108C5.11453 2.61053 5.54786 2.61053 5.81175 3.14108Z" fill="white"/></svg>
                                                                <span>4.2</span>
                                                            </h6>
                                                        </div>
                                                    </div>
                                                </div>
                                                <ul className='btn-box-bottom d-flex align-items-center gap-2'>
                                                    <li>
                                                        <Link href="" className='btn btn-light'>cancel</Link>
                                                    </li>  
                                                    <li>
                                                        <Link href="" className='btn btn-primary'>Navigate</Link>
                                                    </li>
                                                </ul>
                                            </div>   
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Tab>
                        <Tab eventKey="Completed" title="Completed">
                            <div className='tabs-booking-inner px-40'>
                                <div className='row'>
                                    <div className='col-md-12 mb-3'>
                                        <div className='tabs-booking-box'>
                                            <div className='myBooking-box myBooking-tabs-second d-flex flex-md-nowrap flex-wrap justify-content-between align-items-end gap-2'>
                                                <div className='mid-box-booking d-flex align-items-center gap-2 '>
                                                    <div className='left-img-box'>
                                                        <Image src={MyBooking01} alt="" />
                                                    </div>
                                                    <div className='right-text-box d-flex gap-2'>
                                                        <div className='text-details'>
                                                            <h3>Buka Restaurant.....</h3>
                                                            <ul className='lsting-price d-flex align-items-center'>
                                                                <li>07 july - 08 july 2024</li>
                                                                <li>2 Guest</li>
                                                            </ul>
                                                            <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <ul className='btn-box-bottom flex-wrap d-flex align-items-center gap-2'>
                                                    <li className='w-md-100'>
                                                        <Link href="" className='btn btn-light'>Book Again</Link>
                                                    </li>  
                                                    <li className='w-md-100'>
                                                        <Link href="" className='btn btn-primary'>Share your review</Link>
                                                    </li>
                                                </ul>
                                            </div>   
                                        </div>
                                    </div>
                                    <div className='col-md-12 mb-3'>
                                        <div className='tabs-booking-box'>
                                            <div className='myBooking-box myBooking-tabs-second d-flex flex-md-nowrap flex-wrap  justify-content-between align-items-end gap-2'>
                                                <div className='mid-box-booking d-flex align-items-center gap-2 '>
                                                    <div className='left-img-box'>
                                                        <Image src={MyBooking01} alt="" />
                                                    </div>
                                                    <div className='right-text-box d-flex gap-2'>
                                                        <div className='text-details'>
                                                            <h3>Buka Restaurant.....</h3>
                                                            <ul className='lsting-price d-flex align-items-center'>
                                                                <li>07 july - 08 july 2024</li>
                                                                <li>2 Guest</li>
                                                            </ul>
                                                            <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>
                                                        </div>
                                                    </div>
                                                </div>
                                                <ul className='btn-box-bottom flex-md-wrap d-flex align-items-center gap-2'>
                                                    <li className='w-md-100'>
                                                        <Link href="" className='btn btn-light'>Book Again</Link>
                                                    </li>  
                                                </ul>
                                            </div>   
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </Tab>
                        <Tab eventKey="cancelled" title="Cancelled">
                            <div className='tabs-cancelled-inner px-40'>
                                <div className='row'>
                                    <div className='col-md-12 mb-3'>
                                        <div className='cancelled-box d-flex flex-wrap align-items-center justify-content-between gap-3 mb-2'>
                                            <div className='left-box d-flex align-items-center gap-2'>
                                                <div className='img-box'>
                                                    <Image src={reorder01} alt='' />
                                                </div>
                                                <div className='text-box'>
                                                   <div className='text-details'>
                                                        <h3>Buka Restaurant.....</h3>
                                                        <ul className='lsting-price d-flex align-items-center'>
                                                            <li>07 july - 08 july 2024</li>
                                                            <li>2 Guest</li>
                                                        </ul>
                                                        <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className='right-box-cancelled  d-flex align-items-center gap-2 flex-wrap'>
                                                <div className='mid-box'>
                                                    <div className='red-alert-box'>
                                                        <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.3332 7.5013C11.3332 7.72232 11.2454 7.93428 11.0891 8.09056C10.9328 8.24684 10.7209 8.33464 10.4998 8.33464C10.2788 8.33464 10.0669 8.24684 9.91058 8.09056C9.7543 7.93428 9.6665 7.72232 9.6665 7.5013C9.6665 7.28029 9.7543 7.06833 9.91058 6.91205C10.0669 6.75577 10.2788 6.66797 10.4998 6.66797C10.7209 6.66797 10.9328 6.75577 11.0891 6.91205C11.2454 7.06833 11.3332 7.28029 11.3332 7.5013ZM10.4998 9.79297C10.6656 9.79297 10.8246 9.85882 10.9418 9.97603C11.059 10.0932 11.1248 10.2522 11.1248 10.418V14.5846C11.1248 14.7504 11.059 14.9094 10.9418 15.0266C10.8246 15.1438 10.6656 15.2096 10.4998 15.2096C10.3341 15.2096 10.1751 15.1438 10.0579 15.0266C9.94069 14.9094 9.87484 14.7504 9.87484 14.5846V10.418C9.87484 10.2522 9.94069 10.0932 10.0579 9.97603C10.1751 9.85882 10.3341 9.79297 10.4998 9.79297Z" fill="#E03C22"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12.3914 3.32622C12.181 3.01857 11.8988 2.76687 11.5692 2.59295C11.2395 2.41903 10.8725 2.32812 10.4998 2.32813C10.1271 2.32812 9.75998 2.41903 9.43034 2.59295C9.10071 2.76687 8.81847 3.01857 8.60809 3.32622L8.24809 3.85288C5.99323 7.15223 4.0557 10.6576 2.46143 14.3221L2.38643 14.4954C2.2556 14.7957 2.19715 15.1226 2.21579 15.4497C2.23443 15.7768 2.32965 16.0949 2.49376 16.3785C2.65787 16.662 2.88628 16.903 3.16061 17.0821C3.43493 17.2612 3.74749 17.3734 4.07309 17.4096C8.34423 17.8871 12.6553 17.8871 16.9264 17.4096C17.252 17.3734 17.5646 17.2612 17.8389 17.0821C18.1132 16.903 18.3417 16.662 18.5058 16.3785C18.6699 16.0949 18.7651 15.7768 18.7837 15.4497C18.8024 15.1226 18.7439 14.7957 18.6131 14.4954L18.5381 14.3221C16.9438 10.6576 15.0063 7.15223 12.7514 3.85288L12.3914 3.32622ZM9.63976 4.03122C9.73538 3.89132 9.86368 3.77685 10.0135 3.69776C10.1634 3.61866 10.3303 3.57732 10.4998 3.57732C10.6692 3.57732 10.8361 3.61866 10.986 3.69776C11.1358 3.77685 11.2641 3.89132 11.3598 4.03122L11.7198 4.55788C13.9303 7.79186 15.8293 11.2281 17.3914 14.8204L17.4664 14.9937C17.5192 15.1146 17.5428 15.2462 17.5354 15.3778C17.528 15.5095 17.4898 15.6376 17.4238 15.7518C17.3577 15.866 17.2658 15.963 17.1554 16.0352C17.045 16.1073 16.9192 16.1525 16.7881 16.1671C12.6089 16.6337 8.39059 16.6337 4.21143 16.1671C4.08027 16.1526 3.95436 16.1075 3.84384 16.0354C3.73332 15.9633 3.6413 15.8663 3.57519 15.7521C3.50909 15.6379 3.47077 15.5098 3.46331 15.378C3.45585 15.2463 3.47947 15.1146 3.53226 14.9937L3.60726 14.8204C5.17008 11.2282 7.06939 7.79209 9.27976 4.55788L9.63976 4.03122Z" fill="#E03C22"/></svg>
                                                        <p>Service Partner rejected your booking</p>
                                                    </div>
                                                </div>
                                                <div className='right-box'>
                                                    <div className='grey-box d-flex flex-wrap align-items-center justify-content-center'>
                                                        <div className='heading-top-box w-100'>
                                                            <p>Service Partner Remarks</p>
                                                        </div>
                                                        <div className='text-box w-100'>
                                                            <p>this cuisine is not available at the moment</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='cancelled-box d-flex flex-wrap align-items-center justify-content-between gap-3 mb-2'>
                                            <div className='left-box d-flex align-items-center gap-2'>
                                                <div className='img-box'>
                                                    <Image src={reorder01} alt='' />
                                                </div>
                                                <div className='text-box'>
                                                   <div className='text-details'>
                                                        <h3>Buka Restaurant.....</h3>
                                                        <ul className='lsting-price d-flex align-items-center'>
                                                            <li>07 july - 08 july 2024</li>
                                                            <li>2 Guest</li>
                                                        </ul>
                                                        <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className='right-box-cancelled  d-flex align-items-center gap-2 flex-wrap'>
                                                <div className='mid-box'>
                                                    <div className='red-alert-box'>
                                                        <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.3332 7.5013C11.3332 7.72232 11.2454 7.93428 11.0891 8.09056C10.9328 8.24684 10.7209 8.33464 10.4998 8.33464C10.2788 8.33464 10.0669 8.24684 9.91058 8.09056C9.7543 7.93428 9.6665 7.72232 9.6665 7.5013C9.6665 7.28029 9.7543 7.06833 9.91058 6.91205C10.0669 6.75577 10.2788 6.66797 10.4998 6.66797C10.7209 6.66797 10.9328 6.75577 11.0891 6.91205C11.2454 7.06833 11.3332 7.28029 11.3332 7.5013ZM10.4998 9.79297C10.6656 9.79297 10.8246 9.85882 10.9418 9.97603C11.059 10.0932 11.1248 10.2522 11.1248 10.418V14.5846C11.1248 14.7504 11.059 14.9094 10.9418 15.0266C10.8246 15.1438 10.6656 15.2096 10.4998 15.2096C10.3341 15.2096 10.1751 15.1438 10.0579 15.0266C9.94069 14.9094 9.87484 14.7504 9.87484 14.5846V10.418C9.87484 10.2522 9.94069 10.0932 10.0579 9.97603C10.1751 9.85882 10.3341 9.79297 10.4998 9.79297Z" fill="#E03C22"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12.3914 3.32622C12.181 3.01857 11.8988 2.76687 11.5692 2.59295C11.2395 2.41903 10.8725 2.32812 10.4998 2.32813C10.1271 2.32812 9.75998 2.41903 9.43034 2.59295C9.10071 2.76687 8.81847 3.01857 8.60809 3.32622L8.24809 3.85288C5.99323 7.15223 4.0557 10.6576 2.46143 14.3221L2.38643 14.4954C2.2556 14.7957 2.19715 15.1226 2.21579 15.4497C2.23443 15.7768 2.32965 16.0949 2.49376 16.3785C2.65787 16.662 2.88628 16.903 3.16061 17.0821C3.43493 17.2612 3.74749 17.3734 4.07309 17.4096C8.34423 17.8871 12.6553 17.8871 16.9264 17.4096C17.252 17.3734 17.5646 17.2612 17.8389 17.0821C18.1132 16.903 18.3417 16.662 18.5058 16.3785C18.6699 16.0949 18.7651 15.7768 18.7837 15.4497C18.8024 15.1226 18.7439 14.7957 18.6131 14.4954L18.5381 14.3221C16.9438 10.6576 15.0063 7.15223 12.7514 3.85288L12.3914 3.32622ZM9.63976 4.03122C9.73538 3.89132 9.86368 3.77685 10.0135 3.69776C10.1634 3.61866 10.3303 3.57732 10.4998 3.57732C10.6692 3.57732 10.8361 3.61866 10.986 3.69776C11.1358 3.77685 11.2641 3.89132 11.3598 4.03122L11.7198 4.55788C13.9303 7.79186 15.8293 11.2281 17.3914 14.8204L17.4664 14.9937C17.5192 15.1146 17.5428 15.2462 17.5354 15.3778C17.528 15.5095 17.4898 15.6376 17.4238 15.7518C17.3577 15.866 17.2658 15.963 17.1554 16.0352C17.045 16.1073 16.9192 16.1525 16.7881 16.1671C12.6089 16.6337 8.39059 16.6337 4.21143 16.1671C4.08027 16.1526 3.95436 16.1075 3.84384 16.0354C3.73332 15.9633 3.6413 15.8663 3.57519 15.7521C3.50909 15.6379 3.47077 15.5098 3.46331 15.378C3.45585 15.2463 3.47947 15.1146 3.53226 14.9937L3.60726 14.8204C5.17008 11.2282 7.06939 7.79209 9.27976 4.55788L9.63976 4.03122Z" fill="#E03C22"/></svg>
                                                        <p>Cancelled by you</p>
                                                    </div>
                                                </div>
                                                <div className='right-box'>
                                                    <div className='grey-box d-flex flex-wrap align-items-center justify-content-center'>
                                                        <div className='heading-top-box w-100'>
                                                            <p>Service Partner Remarks</p>
                                                        </div>
                                                        <div className='text-box w-100'>
                                                            <p>Had a different issue</p>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='cancelled-box d-flex flex-wrap align-items-end justify-content-between gap-3 mb-2'>
                                            <div className='left-box d-flex align-items-center gap-2'>
                                                <div className='img-box'>
                                                    <Image src={reorder01} alt='' />
                                                </div>
                                                <div className='text-box'>
                                                   <div className='text-details'>
                                                        <h3>Buka Restaurant.....</h3>
                                                        <ul className='lsting-price d-flex align-items-center'>
                                                            <li>07 july - 08 july 2024</li>
                                                            <li>2 Guest</li>
                                                        </ul>
                                                        <p>640 m drive to Accra Airport (ACC-Kotoka Intl.)</p>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className='right-box-cancelled d-flex align-items-center gap-2 flex-wrap'>
                                                <div className='right-box'>
                                                    <ul className='btn-box-bottom flex-wrap d-flex align-items-center gap-2'>
                                                        <li className='w-100'>
                                                           <Link href="" className='btn btn-light'>Book Again</Link>
                                                       </li> 
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                        
                                    </div>
                                </div>
                            </div>
                        </Tab>
                    </Tabs>
                </div>
            </div>
        </div>
  )
}

export default MyBookingTabs