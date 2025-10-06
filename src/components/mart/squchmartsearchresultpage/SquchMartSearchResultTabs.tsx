"use client";

import React, { useRef, useState } from 'react'
import Image from "next/image";

import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Link from 'next/link';

import SearchSortFilter from "./SearchSortFilter";
import BookingTop from "../../../../public/images/detail-imags-1.jpg"
import BookBtn from "../../../../public/images/book-btn.png"
import Mangoes from './Mangoes';
import Apple from './Apple';
import GreenKiwi from './Greenkiwi';
import Papaya from './Papaya';


 

const SquchMartSearchResultTabs = () => {
  return (
    

            <div className='my-booking-bottom-sec  position-relative'>
                
    <div className='my-booking-tabs pb-4'>
        <Tabs defaultActiveKey="M" id="justify-tab-example" className="mb-3" justify>
            <Tab eventKey="M" title="Mango">
                <SearchSortFilter/>
                <Mangoes/>
            </Tab>
            <Tab eventKey="A" title="Apple">
                <SearchSortFilter/>
                <Apple/>
            </Tab>
            <Tab eventKey="G" title="Green kiwi">
                <SearchSortFilter/>
                <GreenKiwi/>
            </Tab>
            <Tab eventKey="P" title="Papaya">
                <SearchSortFilter/>
                <Papaya/>
            </Tab>
        </Tabs>
    </div>
    </div>
  )
}

export default SquchMartSearchResultTabs