"use client";
import React from 'react'
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';

import Col from 'react-bootstrap/Col';
import Nav from 'react-bootstrap/Nav';
import Row from 'react-bootstrap/Row';

import { useState, useEffect } from "react";
import { Tab, Tabs, Accordion } from "react-bootstrap";

import BusIocn1 from "../../../../public/images/bus-icon-1.png";
import BusIocn2 from "../../../../public/images/bus-icon-2.png";
import BusIocn3 from "../../../../public/images/bus-icon-3.png";
import BusIocn4 from "../../../../public/images/bus-icon-4.png";


import BusIocn5 from "../../../../public/images/bus-icon-5.png";
import BusIocn6 from "../../../../public/images/bus-icon-6.png";
import BusIocn7 from "../../../../public/images/bus-icon-7.png";
import BusIocn8 from "../../../../public/images/bus-icon-8.png";
import BusIocn9 from "../../../../public/images/bus-icon-9.png";
import BusIocn10 from "../../../../public/images/bus-icon-10.png";
import BusIocn11 from "../../../../public/images/bus-icon-11.png";
import BusIocn12 from "../../../../public/images/bus-icon-12.png";
import BusIocn13 from "../../../../public/images/bus-icon-13.png";
import BusIocn14 from "../../../../public/images/bus-icon-14.png";
import BusIocn15 from "../../../../public/images/bus-icon-15.png";

import { Range } from "react-range";

const MartFiltersModal = ({ show, handleClose }: any) => {

    // const [activeTab, setActiveTab] = useState("tab1");
    // const [isMobile, setIsMobile] = useState(false);

    // useEffect(() => {
    //     const checkMobile = () => setIsMobile(window.innerWidth < 991);
    //     checkMobile();
    //     window.addEventListener("resize", checkMobile);
    //     return () => window.removeEventListener("resize", checkMobile);
    // }, []);
    const [values, setValues] = useState([850, 15000]);
    return (
        <div>
            <Modal show={show} onHide={handleClose} centered className="modal-filter review-modal-sec pt-4 modal-filters-busses search-category-fillters">
                <Modal.Header>
                    <Button variant="close-btn" onClick={handleClose}>
                        <Image src={CloseModal} alt="" />
                    </Button>
                </Modal.Header>
                <Modal.Body className="review-modal-body px-0">
                    <div className="modal-block-header mb-0 border-bottom pb-2">
                        <h2 className="modal-title text-md-center text-capitalize">Filters</h2>
                    </div>
                    <Tab.Container id="left-tabs-example" defaultActiveKey="first">
                    <div className='d-flex filters-busses'>
                        <div className='col-auto'>
                            <div className='appnav-sidebar'>
                            <Nav variant="pills" className="flex-column">
                                <Nav.Item>
                                    <Nav.Link eventKey="first">Sort By</Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                    <Nav.Link eventKey="second">Brand</Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                    <Nav.Link eventKey="third">Quantity / Size</Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                    <Nav.Link eventKey="four">Category</Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                    <Nav.Link eventKey="five">Price Range</Nav.Link>
                                </Nav.Item>
                                <Nav.Item>
                                    <Nav.Link eventKey="six">Rating</Nav.Link>
                                </Nav.Item>
                            </Nav>
                            </div>
                        </div>
                        <div className='flex-grow-1'>
                        <Tab.Content>
                                <Tab.Pane eventKey="first">
                                    <div className="accordion-body p-4">
                                            <div className='bus-sorting-options-list'>
                                                <div className='bus-sorting-options-list-item'>
                                                    <label>
                                                        <input type='radio' name='busradio' checked />
                                                        <b className='d-block'>Relevance</b>
                                                    </label>
                                                </div>
                                                <div className='bus-sorting-options-list-item'>
                                                    <label>
                                                        <input type='radio' name='busradio' />
                                                        <b className='d-block'>Price - Low to High</b>
                                                    </label>
                                                </div>
                                                <div className='bus-sorting-options-list-item'>
                                                    <label>
                                                        <input type='radio' name='busradio' />
                                                        <b className='d-block'>Price - High to Low</b>
                                                    </label>
                                                </div>
                                                <div className='bus-sorting-options-list-item'>
                                                    <label>
                                                        <input type='radio' name='busradio' />
                                                        <b className='d-block'>Best Rated First</b>
                                                    </label>
                                                </div>
                                                
                                            </div>
                                        </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="second">
                                     <div className="accordion-body p-4">
                                            <div className='bus-filter-list'>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Clover</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" checked />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Parmalat</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Eskort</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Simba</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Bakers</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Tastic</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Shield</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Spekko</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="third">
                                    <div className="accordion-body p-4">
                                            <div className='bus-filter-list'>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Kg</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" checked />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>200 ml</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>1 Litter</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>500 gm</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>250 gm</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>5 kg</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                
                                                
                                                
                                            </div>
                                        </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="four">
                                    <div className="accordion-body p-4">
                                            <div className='bus-filter-list'>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Dairy & Beverages</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" checked />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Bakery & Cereals</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Meat & Protein</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Snacks & Packaged Foods</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Household & Personal Care</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Staples & Cooking Essentials</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                
                                                
                                            </div>
                                        </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="five">
                                    <div className="accordion-body p-4">
                                    <div className="top-range-slider">
                        
                                        <div className="top-filter-slider">
                                            <h6>Price range</h6>
                                           
                                            </div>

                                            {/* Range Slider */}
                                            <Range
                                                step={50}
                                                min={850}
                                                max={15000}
                                                values={values}
                                                onChange={(values) => setValues(values)}
                                                renderTrack={({ props, children }) => (
                                                <div
                                                    {...props}
                                                    className="range-box"
                                                    style={{
                                                    position: "relative",
                                                    margin: "1.5rem 0",
                                                    height: "6px",
                                                    background: "#e5e7eb",
                                                    borderRadius: "4px",
                                                    display: "flex",
                                                    alignItems: "center",
                                                    }}
                                                >
                                                    <div
                                                    style={{
                                                        position: "absolute",
                                                        backgroundColor: "#6B21A8",
                                                        height: "100%",
                                                        borderRadius: "4px",
                                                        left: `${((values[0] - 850) / (15000 - 850)) * 100}%`,
                                                        right: `${100 - ((values[1] - 850) / (15000 - 850)) * 100}%`,
                                                    }}
                                                    />
                                                    {children}
                                                </div>
                                                )}
                                                renderThumb={({ props }) => (
                                                <div
                                                    {...props}
                                                    style={{
                                                    height: "20px",
                                                    width: "20px",
                                                    borderRadius: "50%",
                                                    backgroundColor: "#fff",
                                                    // display: "flex",
                                                    // justifyContent: "center",
                                                    // alignItems: "center",
                                                    boxShadow: "0 2px 6px rgba(0, 0, 0, 0.2)",
                                                    position: "relative",
                                                    top: "5px",
                                                    }}
                                                    className="thumb-slide-btn"
                                                />
                                                )}
                                            />

                                            {/* Minimum and Maximum Price Display */}
                                            <div className="d-flex align-items-center justify-content-between range-content-box mt-3">
                                                <div>
                                                <span className="text-top">Minimum</span>
                                                <div className="text-bottom">₡ {values[0]}</div>
                                                </div>
                                                <div>
                                                <span className="text-top">Maximum</span>
                                                <div className="text-bottom">₡ {values[1]}</div>
                                                </div>
                                            </div>
                                            </div>
                                            </div>
                                </Tab.Pane>
                                <Tab.Pane eventKey="six">
                                    <div className="accordion-body p-4">
                                            <div className='bus-filter-list'>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Rating 5 star & more</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Rating 4 star & more</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='bus-filter-list-item'>
                                                    <div className='d-flex align-items-center'>
                                                        <div className='flex-grow-1'>
                                                            <p className='bus-dep-ttl m-0'>Rating 3 star & more</p>
                                                        </div>
                                                        <div className='ms-auto'>
                                                            <div className="form-check">
                                                                <input className="form-check-input" type="checkbox" value="" />
                                                            </div>
                                                        </div>
                                                    </div>
                                                </div>
                                                
                                                
                                                
                                            </div>
                                        </div>
                                </Tab.Pane>
                                
                            </Tab.Content>
                        </div>
                    </div>
                    </Tab.Container>

                </Modal.Body>

                <Modal.Footer className="modal-footer-box">
                    <button className='btn btn-primary btn-light'>Clear All</button>
                    <div className='flex-grow-1'>
                        <button className='btn btn-primary w-100'>Apply</button>
                    </div>
                </Modal.Footer>

            </Modal>
        </div>
    )
}

export default MartFiltersModal

