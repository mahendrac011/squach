"use client";
import Image from "next/image";
import Modal from 'react-bootstrap/Modal';

import { Form, Button, Dropdown } from 'react-bootstrap';
import LanguageSwitcherCountryName from '@/app/LanguageSwitcherCountryName';
import LanguageSwitcher  from './LanguageSwitcher';
import '../../../app/flags.css'

import BrowseSpecialOffers from './BrowseSpecialOffers'
import DetailMenu from './DetailMenu'
import TopPicks from './TopPicks'
import RecommendedProduct from './RecommendedProduct'
import ViewCartMenu from './ViewCartMenu'

import Accordion from 'react-bootstrap/Accordion';
import Badge from 'react-bootstrap/Badge';

import React, { useRef, useState } from 'react'
import Link from 'next/link';

import Pancacke from "../../../../public/images/pancacke.png"
import SquchFoodDeliveryOrderItem from "./SquchFoodDeliveryOrderItem";
import SquchFoodDeliveryItemDetails from "./SquchFoodDeliveryItemDetails";



import CloseModal from "../../../../public/images/close-modal.png";



const SquchDineFoodItemSelectionPopup = ({ show, handleClose }: any) => {
    
    
        const [expanded1, setExpanded1] = useState(false);
        const [expanded2, setExpanded2] = useState(false);
        const [expanded3, setExpanded3] = useState(false);
        const [expanded4, setExpanded4] = useState(false);
    
        const contentRef1 = useRef<HTMLDivElement | null>(null);
        const contentRef2 = useRef<HTMLDivElement | null>(null);
        const contentRef3 = useRef<HTMLDivElement | null>(null);
        const contentRef4 = useRef<HTMLDivElement | null>(null);
        

    
        const toggleExpand = (ref: React.RefObject<HTMLDivElement>, setExpanded: React.Dispatch<React.SetStateAction<boolean>>, expanded: boolean) => {
            if (ref.current) {
                ref.current.style.height = expanded ? "22px" : `${ref.current.scrollHeight}px`;
            }
            setExpanded(!expanded);
        };

        const [showRemove, setShowRemove] = useState(false);
        const [showDelivery, setShowDelivery] = useState(false);
 
        const handleRemove = () => {
            handleClose();
            setTimeout(() => {
            setShowRemove(true);
            }, 300);
        };
             const handleDelivery = () => {
            handleClose();
            setTimeout(() => {
            setShowDelivery(true);
            }, 300);
        };
        
        const handleCloseAll = () => {
            setShowRemove(false);
            setShowDelivery(false);
        };


        




    return (
        <>
        <Modal show={show} onHide={handleClose} centered className="text-center modal-filter dine-food-add-modal   pt-4 ">
            <Modal.Header>
                <Button variant="close-btn" onClick={handleClose}>
                    <Image src={CloseModal} alt="" />
                </Button>
            </Modal.Header>
            <Modal.Body className="cancel-modal-body p-0">
                <div className='sec-detail'>
                <div className='detail-white-wrapper py-4 px-40'>
                    <BrowseSpecialOffers/>
                    <DetailMenu/>
                    <TopPicks/>
                    {/* <RecommendedProduct/> */}

                    
                    <div className='recommended-product recommended-product-food-delivery'>
                        <Accordion defaultActiveKey={['0']} alwaysOpen>
                            <Accordion.Item eventKey="0">
                                <Accordion.Header>Recommended (20)</Accordion.Header>
                                <Accordion.Body>
                                    <div className='prod-list-item'>
                                        <div className='d-flex'>
                                            <div className='flex-grow-1'>
                                                <div className='d-flex align-items-center card-badge-box'>
                                                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <rect x="0.619572" y="0.978947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895" />
                                                        <circle cx="7.14001" cy="7.49938" r="3.31579" fill="#20A66A" />
                                                    </svg>
                                                    <Badge className='badge-box bestseller'>Bestseller</Badge>
                                                </div>
                                                <div className='prod-ttl'>Pancake</div>
                                                <p className='prod-price'>₵60.00</p>
                                                <div className='d-flex align-items-center prod-rating'>
                                                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M7.00509 2.25531L7.88509 4.01531C8.00509 4.26031 8.32509 4.49531 8.59509 4.54031L10.1901 4.80531C11.2101 4.97531 11.4501 5.71531 10.7151 6.44531L9.47509 7.68531C9.26509 7.89531 9.15009 8.30031 9.21509 8.59031L9.57009 10.1253C9.85009 11.3403 9.20509 11.8103 8.13009 11.1753L6.63509 10.2903C6.36509 10.1303 5.92009 10.1303 5.64509 10.2903L4.15009 11.1753C3.08009 11.8103 2.43009 11.3353 2.71009 10.1253L3.06509 8.59031C3.13009 8.30031 3.01509 7.89531 2.80509 7.68531L1.56509 6.44531C0.835091 5.71531 1.07009 4.97531 2.09009 4.80531L3.68509 4.54031C3.95009 4.49531 4.27009 4.26031 4.39009 4.01531L5.27009 2.25531C5.75009 1.30031 6.53009 1.30031 7.00509 2.25531Z" fill="#DB8AE8" />
                                                    </svg>
                                                    <span className='text-pink'>4.2</span>
                                                    <span>(186)</span>
                                                </div>
                                                <div className='prod-dis-text' ref={contentRef1} style={{ height: "22px", overflow: "hidden", transition: "height 0.5s ease-in-out", }}>
                                                    <p className='m-0'>Serves 3 | [Five Starters] Chilly Garlic Prawns (6 Pcs) + Chicken Tikka (4 Pcs) + Tandoori Tangdi (2 Pcs) + Chicken Wings (6 Pcs)</p>
                                                </div>
                                                <button onClick={() => toggleExpand(contentRef1, setExpanded1, expanded1)} className="btn show-more-btn">
                                                    {/* <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1.98926 6.50012H11.3468" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                        <path d="M6.66797 11.1794V1.8219" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg> */}
                                                    {expanded1 ? "Show Less" : "Show More"}
                                                </button>
                                            </div>
                                            <div className='ms-auto'>
                                                <div className='card-product-add'>
                                                    <div className="product-thumb">
                                                        <Image src={Pancacke} alt="" />
                                                    </div>
                                                    <div className="product-lower-content">
                                                        <button className="btn add-btn" onClick={handleRemove}>ADD</button>
                                                        
                                                        <p className="m-0"  onClick={handleDelivery}>Customisable</p>
                                                    </div>
                                                    
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='prod-list-item'>
                                        <div className='d-flex'>
                                            <div className='flex-grow-1'>
                                                <div className='d-flex align-items-center card-badge-box'>
                                                    <svg width="15" height="15" viewBox="0 0 15 15" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <rect x="0.619572" y="0.978947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895" />
                                                        <circle cx="7.14001" cy="7.49938" r="3.31579" fill="#20A66A" />
                                                    </svg>
                                                    <Badge className='badge-box bestseller'>Bestseller</Badge>
                                                </div>
                                                <div className='prod-ttl'>Pancake</div>
                                                <p className='prod-price'>₵60.00</p>
                                                <div className='d-flex align-items-center prod-rating'>
                                                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M7.00509 2.25531L7.88509 4.01531C8.00509 4.26031 8.32509 4.49531 8.59509 4.54031L10.1901 4.80531C11.2101 4.97531 11.4501 5.71531 10.7151 6.44531L9.47509 7.68531C9.26509 7.89531 9.15009 8.30031 9.21509 8.59031L9.57009 10.1253C9.85009 11.3403 9.20509 11.8103 8.13009 11.1753L6.63509 10.2903C6.36509 10.1303 5.92009 10.1303 5.64509 10.2903L4.15009 11.1753C3.08009 11.8103 2.43009 11.3353 2.71009 10.1253L3.06509 8.59031C3.13009 8.30031 3.01509 7.89531 2.80509 7.68531L1.56509 6.44531C0.835091 5.71531 1.07009 4.97531 2.09009 4.80531L3.68509 4.54031C3.95009 4.49531 4.27009 4.26031 4.39009 4.01531L5.27009 2.25531C5.75009 1.30031 6.53009 1.30031 7.00509 2.25531Z" fill="#DB8AE8" />
                                                    </svg>
                                                    <span className='text-pink'>4.2</span>
                                                    <span>(186)</span>
                                                </div>
                                                <div className='prod-dis-text' ref={contentRef2} style={{ height: "22px", overflow: "hidden", transition: "height 0.5s ease-in-out", }}>
                                                    <p className='m-0'>Serves 3 | [Five Starters] Chilly Garlic Prawns (6 Pcs) + Chicken Tikka (4 Pcs) + Tandoori Tangdi (2 Pcs) + Chicken Wings (6 Pcs)</p>
                                                </div>
                                                <button onClick={() => toggleExpand(contentRef2, setExpanded2, expanded2)} className="btn show-more-btn">
                                                    {/* <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1.98926 6.50012H11.3468" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                        <path d="M6.66797 11.1794V1.8219" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg> */}
                                                    {expanded2 ? "Show Less" : "Show More"}
                                                </button>
                                            </div>
                                            <div className='ms-auto'>
                                                <div className='card-product-add'>
                                                    <div className="product-thumb">
                                                        <Image src={Pancacke} alt="" />
                                                    </div>
                                                    <div className="product-lower-content">
                                                        {/* <button className="btn add-btn">ADD</button> */}
                                                        <div className="add-remove-btn-box position-relative d-flex align-items-center mb-2">
                                                                <button type="button"  className="remove-btn-box" >
                                                                <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.9134 18.3337C15.4967 18.3337 19.2467 14.5837 19.2467 10.0003C19.2467 5.41699 15.4967 1.66699 10.9134 1.66699C6.33008 1.66699 2.58008 5.41699 2.58008 10.0003C2.58008 14.5837 6.33008 18.3337 10.9134 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round"/><path d="M7.58008 10H14.2467" stroke="#652669" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                                </button>
                                                                <p className='m-0'>1</p>
                                                                <button type="button" className="add-btn-box" >
                                                                <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.3939 18.3337C14.9772 18.3337 18.7272 14.5837 18.7272 10.0003C18.7272 5.41699 14.9772 1.66699 10.3939 1.66699C5.81055 1.66699 2.06055 5.41699 2.06055 10.0003C2.06055 14.5837 5.81055 18.3337 10.3939 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round"/><path d="M7.06055 10H13.7272" stroke="#652669" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.3945 13.3337V6.66699" stroke="#652669" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                                </button>
                                                        </div>
                                                        <p className="m-0">Customisable</p>
                                                    </div>
                                                    
                                                    {/* <div className="add-remove-btn-box position-relative d-flex align-items-center">
                                                                <button type="button"  className="remove-btn-box" >
                                                                <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.9134 18.3337C15.4967 18.3337 19.2467 14.5837 19.2467 10.0003C19.2467 5.41699 15.4967 1.66699 10.9134 1.66699C6.33008 1.66699 2.58008 5.41699 2.58008 10.0003C2.58008 14.5837 6.33008 18.3337 10.9134 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round"/><path d="M7.58008 10H14.2467" stroke="#652669" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                                </button>
                                                                <p className='m-0'>1</p>
                                                                <button type="button" className="add-btn-box" >
                                                                <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.3939 18.3337C14.9772 18.3337 18.7272 14.5837 18.7272 10.0003C18.7272 5.41699 14.9772 1.66699 10.3939 1.66699C5.81055 1.66699 2.06055 5.41699 2.06055 10.0003C2.06055 14.5837 5.81055 18.3337 10.3939 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round"/><path d="M7.06055 10H13.7272" stroke="#652669" strokeLinecap="round" strokeLinejoin="round"/><path d="M10.3945 13.3337V6.66699" stroke="#652669" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                                                </button>
                                                            </div> */}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Accordion.Body>
                            </Accordion.Item>
                            <Accordion.Item eventKey="1">
                                <Accordion.Header>
                                    <span className="mb-1 d-block">Combos (20) <span className="badge-new">New</span></span>
                                    <span className="m-0 d-block para-text">Based on your taste and food preference</span>
                                </Accordion.Header>
                                <Accordion.Body>
                                    <div className='prod-list-item'>
                                        <div className='d-flex'>
                                            <div className='flex-grow-1'>
                                                <div className='prod-ttl'>Pancake</div>
                                                <p className='prod-price'>₵60.00</p>
                                                <div className='d-flex align-items-center prod-rating'>
                                                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M7.00509 2.25531L7.88509 4.01531C8.00509 4.26031 8.32509 4.49531 8.59509 4.54031L10.1901 4.80531C11.2101 4.97531 11.4501 5.71531 10.7151 6.44531L9.47509 7.68531C9.26509 7.89531 9.15009 8.30031 9.21509 8.59031L9.57009 10.1253C9.85009 11.3403 9.20509 11.8103 8.13009 11.1753L6.63509 10.2903C6.36509 10.1303 5.92009 10.1303 5.64509 10.2903L4.15009 11.1753C3.08009 11.8103 2.43009 11.3353 2.71009 10.1253L3.06509 8.59031C3.13009 8.30031 3.01509 7.89531 2.80509 7.68531L1.56509 6.44531C0.835091 5.71531 1.07009 4.97531 2.09009 4.80531L3.68509 4.54031C3.95009 4.49531 4.27009 4.26031 4.39009 4.01531L5.27009 2.25531C5.75009 1.30031 6.53009 1.30031 7.00509 2.25531Z" fill="#DB8AE8" />
                                                    </svg>
                                                    <span className='text-pink'>4.2</span>
                                                    <span>(186)</span>
                                                </div>
                                                <div className='prod-dis-text' ref={contentRef3} style={{ height: "22px", overflow: "hidden", transition: "height 0.5s ease-in-out", }}>
                                                    <p className='m-0'>Serves 3 | [Five Starters] Chilly Garlic Prawns (6 Pcs) + Chicken Tikka (4 Pcs) + Tandoori Tangdi (2 Pcs) + Chicken Wings (6 Pcs)</p>
                                                </div>
                                                <button onClick={() => toggleExpand(contentRef3, setExpanded3, expanded3)} className="btn show-more-btn">
                                                    {/* <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1.98926 6.50012H11.3468" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                        <path d="M6.66797 11.1794V1.8219" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg> */}
                                                    {expanded3 ? "Show Less" : "Show More"}
                                                </button>
                                            </div>
                                            <div className='ms-auto'>
                                                <div className='card-product-add'>
                                                    <div className="product-thumb">
                                                        <Image src={Pancacke} alt="" />
                                                    </div>
                                                    <div className="product-lower-content">
                                                        <button className="btn add-btn">ADD</button>
                                                        <p className="m-0">Customisable</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Accordion.Body>
                            </Accordion.Item>
                            <Accordion.Item eventKey="2">
                                <Accordion.Header>
                                    Sweets (63)
                                </Accordion.Header>
                                <Accordion.Body>
                                    <div className='prod-list-item'>
                                        <div className='d-flex'>
                                            <div className='flex-grow-1'>
                                                <div className='prod-ttl'>Pancake</div>
                                                <p className='prod-price'>₵60.00</p>
                                                <div className='d-flex align-items-center prod-rating'>
                                                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M7.00509 2.25531L7.88509 4.01531C8.00509 4.26031 8.32509 4.49531 8.59509 4.54031L10.1901 4.80531C11.2101 4.97531 11.4501 5.71531 10.7151 6.44531L9.47509 7.68531C9.26509 7.89531 9.15009 8.30031 9.21509 8.59031L9.57009 10.1253C9.85009 11.3403 9.20509 11.8103 8.13009 11.1753L6.63509 10.2903C6.36509 10.1303 5.92009 10.1303 5.64509 10.2903L4.15009 11.1753C3.08009 11.8103 2.43009 11.3353 2.71009 10.1253L3.06509 8.59031C3.13009 8.30031 3.01509 7.89531 2.80509 7.68531L1.56509 6.44531C0.835091 5.71531 1.07009 4.97531 2.09009 4.80531L3.68509 4.54031C3.95009 4.49531 4.27009 4.26031 4.39009 4.01531L5.27009 2.25531C5.75009 1.30031 6.53009 1.30031 7.00509 2.25531Z" fill="#DB8AE8" />
                                                    </svg>
                                                    <span className='text-pink'>4.2</span>
                                                    <span>(186)</span>
                                                </div>
                                                <div className='prod-dis-text' ref={contentRef4} style={{ height: "22px", overflow: "hidden", transition: "height 0.5s ease-in-out", }}>
                                                    <p className='m-0'>Serves 3 | [Five Starters] Chilly Garlic Prawns (6 Pcs) + Chicken Tikka (4 Pcs) + Tandoori Tangdi (2 Pcs) + Chicken Wings (6 Pcs)</p>
                                                </div>
                                                <button onClick={() => toggleExpand(contentRef4, setExpanded4, expanded4)} className="btn show-more-btn">
                                                    {/* <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M1.98926 6.50012H11.3468" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                        <path d="M6.66797 11.1794V1.8219" stroke="#652669" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                                    </svg> */}
                                                    {expanded4 ? "Show Less" : "Show More"}
                                                </button>
                                            </div>
                                            <div className='ms-auto'>
                                                <div className='card-product-add'>
                                                    <div className="product-thumb">
                                                        <Image src={Pancacke} alt="" />
                                                    </div>
                                                    <div className="product-lower-content">
                                                        <button className="btn add-btn">ADD</button>
                                                        <p className="m-0">Customisable</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Accordion.Body>
                            </Accordion.Item>
                            <Accordion.Item eventKey="3">
                                <Accordion.Header>
                                    African Cusine (40)
                                </Accordion.Header>
                                <Accordion.Body>
                                    <div className='prod-list-item'>
                                        <div className='d-flex'>
                                            <div className='flex-grow-1'>
                                                <div className='prod-ttl'>Pancake</div>
                                                <p className='prod-price'>₵60.00</p>
                                                <div className='d-flex align-items-center prod-rating'>
                                                    <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                        <path d="M7.00509 2.25531L7.88509 4.01531C8.00509 4.26031 8.32509 4.49531 8.59509 4.54031L10.1901 4.80531C11.2101 4.97531 11.4501 5.71531 10.7151 6.44531L9.47509 7.68531C9.26509 7.89531 9.15009 8.30031 9.21509 8.59031L9.57009 10.1253C9.85009 11.3403 9.20509 11.8103 8.13009 11.1753L6.63509 10.2903C6.36509 10.1303 5.92009 10.1303 5.64509 10.2903L4.15009 11.1753C3.08009 11.8103 2.43009 11.3353 2.71009 10.1253L3.06509 8.59031C3.13009 8.30031 3.01509 7.89531 2.80509 7.68531L1.56509 6.44531C0.835091 5.71531 1.07009 4.97531 2.09009 4.80531L3.68509 4.54031C3.95009 4.49531 4.27009 4.26031 4.39009 4.01531L5.27009 2.25531C5.75009 1.30031 6.53009 1.30031 7.00509 2.25531Z" fill="#DB8AE8" />
                                                    </svg>
                                                    <span className='text-pink'>4.2</span>
                                                    <span>(186)</span>
                                                </div>
                                                <div className='prod-dis-text'>
                                                    <p className='m-0'>Serves 3 | [Five Starters] Chilly Garlic Prawns (6 Pcs) + Chicken Tikka (4 Pcs) + Tandoori Tangdi (2 Pcs) + Chicken Wings (6 Pcs)</p>
                                                </div>

                                            </div>
                                            <div className='ms-auto'>
                                                <div className='card-product-add'>
                                                    <div className="product-thumb">
                                                        <Image src={Pancacke} alt="" />
                                                    </div>
                                                    <div className="product-lower-content">
                                                        <button className="btn add-btn">ADD</button>
                                                        <p className="m-0">Customisable</p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </Accordion.Body>
                            </Accordion.Item>
                        </Accordion>

                    </div>

                    <ViewCartMenu/>
                </div>
                </div>
            </Modal.Body>
        </Modal>
                
        <SquchFoodDeliveryItemDetails show={showRemove} handleClose={handleCloseAll} />

        <SquchFoodDeliveryOrderItem show={showDelivery} handleClose={handleCloseAll} />
    </>
    );
};

export default SquchDineFoodItemSelectionPopup;
