"use client";

import React, { useRef, useState } from 'react'
import Image from "next/image";

import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Dropdown from 'react-bootstrap/Dropdown';

import BlogHeading01 from '../../../../public/images/booking-tabs-heading-01.png'
import reorder01 from '../../../../public/images/reorder-img.png'

import Link from 'next/link';
import { Button } from 'react-bootstrap';



const SquchmartBookingStatus = () => {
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
    <div className='tabs-mart-sec fooddeliveryTabSec mb-3'>
        <div className='container'>
            <div className='tabs-inner-booking'>
                <Tabs defaultActiveKey="active-box" id="justify-tab-example" className="mb-0" justify>
                    <Tab eventKey="active-box" title="Delivery">
                        <div className='tabs-booking-inner px-40 bg-white'>
                           <div className='d-flex justify-content-between align-items-center mb-0'>
                                <div className='tabs-header-box'>
                                    <h5 className='mb-2'>Order Date & Time</h5>
                                    <p>Wed, 07 Jan 2025 at 07:00 PM</p>
                                </div>
                                <Link className='edit-link' href="#">Edit</Link>
                            </div>
                            <div className="separatebar"></div>
                            <div className='d-flex justify-content-between align-items-center mb-0'>
                                <div className='tabs-header-box'>
                                    <h5>Pickup From Restaurant  <span> ( No delivery fee )</span></h5>
                                    <p>21 Dr Isert St, 1035 Ghana Accra</p>
                                </div>
                                
                            </div>
                           </div>   
                       
                    </Tab>
                    <Tab eventKey="favorite" title="Take Away">
                        <div className='tabs-booking-inner px-40  bg-white'>
                           <div className='d-flex justify-content-between align-items-center mb-0'>
                                <div className='tabs-header-box'>
                                    <h5 className='mb-2'>Order Date & Time</h5>
                                    <p>Wed, 07 Jan 2025 at 07:00 PM</p>
                                </div>
                                <Link className='edit-link' href="#">Edit</Link>
                            </div>
                            <div className="separatebar"></div>
                            <div className='d-flex justify-content-between align-items-center mb-0'>
                                <div className='tabs-header-box'>
                                    <h5>Pickup From Restaurant  <span> ( No delivery fee )</span></h5>
                                    <p>21 Dr Isert St, 1035 Ghana Accra</p>
                                </div>
                                <Link className='edit-link' href="#">Edit</Link>
                            </div>
                           </div>
                    </Tab>
                </Tabs>
            </div>
        </div>
    </div>
  )
}

export default SquchmartBookingStatus