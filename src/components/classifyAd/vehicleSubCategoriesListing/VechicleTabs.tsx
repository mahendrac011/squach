"use client";
import React from 'react'
import Image from "next/image";
import Tab from 'react-bootstrap/Tab';
import Tabs from 'react-bootstrap/Tabs';
import CategoryIcons01 from '../../../../public/images/category-icons-01.png';
import CategoryIcons02 from '../../../../public/images/category-icons-02.png';
import CategoryIcons03 from '../../../../public/images/category-icons-03.png';
import CategoryIcons04 from '../../../../public/images/category-icons-04.png';
import CategoryIcons05 from '../../../../public/images/category-icons-05.png';
import CategoryIcons06 from '../../../../public/images/category-icons-06.png';
import CategoryIcons07 from '../../../../public/images/category-icons-07.png';
import CategoryIcons08 from '../../../../public/images/category-icons-08.png';
import CategoryIcons09 from '../../../../public/images/category-icons-09.png';
/*********/ 

import TabsItem01 from '../../../../public/images/tabs-item-01.png'
import TabsItem02 from '../../../../public/images/tabs-item-02.png'
import TabsItem03 from '../../../../public/images/tabs-item-03.png'
import TabsItem04 from '../../../../public/images/tabs-item-04.png'
import TabsItem05 from '../../../../public/images/tabs-item-05.png'
import TabsItemPlaceHolder from '../../../../public/images/tabsItemsPlaceholder.png'
import Link from 'next/link';

const VechicleTabs = () => {
  return (
    <div className='vechicle-tabs-vechicle-sec px-40'>
        <div className='inner-vechicle-tabs-sec d-flex flex-wrap gap-md-4 pb-4 align-items-start'>
            <Tabs defaultActiveKey="home" id="uncontrolled-tab-example" className="">
                <Tab eventKey="home" title={ <span className="d-flex align-items-center gap-2 icons-box">  <Image src={CategoryIcons01} alt="" /> Vehicles </span>}>
                    <div className='tabs-contant-sec box-card p-24'>
                        <div className='header-h'>
                            <h2>Vehicles Categories</h2>
                        </div>
                        <div className='tabs-content-items-box'>
                            <div className='row'>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItem01} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Motorcycle</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItem02} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Bicycles</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItem03} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Cars</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItem04} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Scooters</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItem05} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Spare Parts</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Commercial Vehicle</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Spare Parts</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Spare Parts</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Spare Parts</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="button-bottom-box">
                                <hr className='light-grey-border p-0 m-0 mt-2 mb-3'/>
                                <div className='d-flex align-items-center justify-content-end'>
                                    <Link href="" className='btn btn-primary'>Explore All</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </Tab>
                <Tab eventKey="profile" title={ <span className="d-flex align-items-center gap-2 icons-box"> <Image src={CategoryIcons02} alt="" /> Real Estate </span>}>
                   <div className='tabs-contant-sec box-card p-24'>
                        <div className='header-h'>
                            <h2>Real Estate Categories</h2>
                        </div>
                        <div className='tabs-content-items-box'>
                            <div className='row'>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>House & Apartment </h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Lands & Plots</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Shop & Office </h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Pg & Guest House</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Pg & Guest House</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Pg & Guest House</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Pg & Guest House</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Pg & Guest House</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="button-bottom-box">
                                <hr className='light-grey-border p-0 m-0 mt-2 mb-3'/>
                                <div className='d-flex align-items-center justify-content-end'>
                                    <Link href="" className='btn btn-primary'>Explore All</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </Tab>
                <Tab eventKey="Jobs" title={ <span className="d-flex align-items-center gap-2 icons-box"> <Image src={CategoryIcons03} alt="" /> Jobs </span>}>
                    <div className='tabs-contant-sec box-card p-24'>
                        <div className='header-h'>
                            <h2>Jobs Categories</h2>
                        </div>
                        <div className='tabs-content-items-box'>
                            <div className='row'>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Data Entry & Back Office </h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Sales & Marketing</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Office Assistant </h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Driver</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Teacher</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Cook</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Accountant </h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Auto-Cad Designer</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Operator & Technician</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="button-bottom-box">
                                <hr className='light-grey-border p-0 m-0 mt-2 mb-3'/>
                                <div className='d-flex align-items-center justify-content-end'>
                                    <Link href="" className='btn btn-primary'>Explore All</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </Tab>
                <Tab eventKey="Services" title={ <span className="d-flex align-items-center gap-2 icons-box"> <Image src={CategoryIcons04} alt="" /> Services </span>}>
                     <div className='tabs-contant-sec box-card p-24'>
                        <div className='header-h'>
                            <h2>Services Categories</h2>
                        </div>
                        <div className='tabs-content-items-box'>
                            <div className='row'>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Education & Classes </h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Cleaning & Pest Control</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Tour & Travel </h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Electronic Repair</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Health Beauty</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Packers & Movers</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="button-bottom-box">
                                <hr className='light-grey-border p-0 m-0 mt-2 mb-3'/>
                                <div className='d-flex align-items-center justify-content-end'>
                                    <Link href="" className='btn btn-primary'>Explore All</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </Tab>
                <Tab eventKey="Electronic" title={ <span className="d-flex align-items-center gap-2 icons-box"> <Image src={CategoryIcons05} alt="" /> Electronic </span>}>
                    <div className='tabs-contant-sec box-card p-24'>
                        <div className='header-h'>
                            <h2>Electronics Categories</h2>
                        </div>
                        <div className='tabs-content-items-box'>
                            <div className='row'>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>T.v. , Video -Audio </h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Kitchen</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Computers & Laptop </h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Cameras & Lenses</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Games & Entertainment</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Fridges</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Computer Accessories</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>ACs</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Mobile</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Washing Machines</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="button-bottom-box">
                                <hr className='light-grey-border p-0 m-0 mt-2 mb-3'/>
                                <div className='d-flex align-items-center justify-content-end'>
                                    <Link href="" className='btn btn-primary'>Explore All</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </Tab>
                <Tab eventKey="Fashion" title={ <span className="d-flex align-items-center gap-2 icons-box"> <Image src={CategoryIcons06} alt="" /> Fashion </span>}>
                    <div className='tabs-contant-sec box-card p-24'>
                        <div className='header-h'>
                            <h2>Fashion Categories</h2>
                        </div>
                        <div className='tabs-content-items-box'>
                            <div className='row'>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Men</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Women</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Kid</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="button-bottom-box">
                                <hr className='light-grey-border p-0 m-0 mt-2 mb-3'/>
                                <div className='d-flex align-items-center justify-content-end'>
                                    <Link href="" className='btn btn-primary'>Explore All</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </Tab>
                <Tab eventKey="Garden" title={ <span className="d-flex align-items-center gap-2 icons-box"> <Image src={CategoryIcons07} alt="" /> Home & Garden </span>}>
                   <div className='tabs-contant-sec box-card p-24'>
                        <div className='header-h'>
                            <h2>Home & Garden Categories</h2>
                        </div>
                        <div className='tabs-content-items-box'>
                            <div className='row'>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Home Decor & Repair</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Furniture</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Garden Tools & Plant</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Outdoor Furniture</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Outdoor Furniture</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="button-bottom-box">
                                <hr className='light-grey-border p-0 m-0 mt-2 mb-3'/>
                                <div className='d-flex align-items-center justify-content-end'>
                                    <Link href="" className='btn btn-primary'>Explore All</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </Tab>
                <Tab eventKey="Community" title={ <span className="d-flex align-items-center gap-2 icons-box"> <Image src={CategoryIcons08} alt="" /> Community </span>}>
                     <div className='tabs-contant-sec box-card p-24'>
                        <div className='header-h'>
                            <h2>Community Categories</h2>
                        </div>
                        <div className='tabs-content-items-box'>
                            <div className='row'>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Charity / Donation</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="button-bottom-box">
                                <hr className='light-grey-border p-0 m-0 mt-2 mb-3'/>
                                <div className='d-flex align-items-center justify-content-end'>
                                    <Link href="" className='btn btn-primary'>Explore All</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </Tab>
                <Tab eventKey="Pets" title={ <span className="d-flex align-items-center gap-2 icons-box"> <Image src={CategoryIcons09} alt="" /> Pets </span>}>
                    <div className='tabs-contant-sec box-card p-24'>
                        <div className='header-h'>
                            <h2>Pets Categories</h2>
                        </div>
                        <div className='tabs-content-items-box'>
                            <div className='row'>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Pets</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Pet Food</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Pet  Shops</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Pet Training</h6>
                                        </div>
                                    </div>
                                </div>
                                <div className='col-md-3 col-4'>
                                    <div className='card-tabs-item'>
                                        <div className='img'>
                                            <Image src={TabsItemPlaceHolder} alt='' />
                                        </div>
                                        <div className='text'>
                                            <h6>Pet Clinics</h6>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="button-bottom-box">
                                <hr className='light-grey-border p-0 m-0 mt-2 mb-3'/>
                                <div className='d-flex align-items-center justify-content-end'>
                                    <Link href="" className='btn btn-primary'>Explore All</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                </Tab>
            </Tabs>
        </div>
    </div>
  )
}

export default VechicleTabs