"use client";

import React, { useRef, useState } from 'react'
import Image from "next/image";

import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import Link from 'next/link';

import SearchSortFilter from "./SearchSortFilter";
import BookingTop from "../../../../public/images/detail-imags-1.jpg"
import BookBtn from "../../../../public/images/book-btn.png"
import Cheeses from './Cheese';
import Paneer from './Paneer';
import Pizza from './Pizza';
import Vegi from './Veg';
import Corn from './Corn';
import Onion from './Onion';
import Margherita from './Margherita';
import Onion2 from './Onion2';
import Capsicum from './Capsicum';


 

const SquchMartSearchResultTabs = () => {
  return (
    

            <div className='my-booking-bottom-sec  position-relative'>
                
    <div className='my-booking-tabs  pb-4'>
        <Tabs defaultActiveKey="Pi" id="justify-tab-example" className="mb-3 srp-food-dilivery-tabs" justify>
            <Tab eventKey="Pi" title="Pizza">
                <SearchSortFilter/>
                <Pizza/>
            </Tab>
            <Tab eventKey="Veg" title="Veg">
                <SearchSortFilter/>
                <Vegi />
            </Tab>
            <Tab eventKey="Cheese" title="Cheese">
                <SearchSortFilter/>
                <Cheeses/>
            </Tab>
            <Tab eventKey="Paneer" title="Paneer">
                <SearchSortFilter/>
                <Paneer/>
            </Tab>
            <Tab eventKey="Corn" title="Corn">
                <SearchSortFilter/>
                <Corn/>
            </Tab>
            <Tab eventKey="Onion" title="Onion">
                <SearchSortFilter/>
                <Onion/>
            </Tab>
            <Tab eventKey="Margherita" title="Margherita">
                <SearchSortFilter/>
                <Margherita/>
            </Tab>    
            <Tab eventKey="Onion2" title="Onion">
                <SearchSortFilter/>
                <Onion2/>
            </Tab>
            <Tab eventKey="Capsicum" title="Capsicum">
                <SearchSortFilter/>
                <Capsicum/>
            </Tab>
            

            
            
        </Tabs>
    </div>
    </div>
  )
}

export default SquchMartSearchResultTabs