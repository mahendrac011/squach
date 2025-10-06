"use client";
import Image from "next/image";
import Link from "next/link";
import React, { useRef, useState } from 'react'
import Accordion from 'react-bootstrap/Accordion';
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import ResImg1 from '../../../../public/images/select-res-img-1.png'
import ResImg2 from '../../../../public/images/select-res-img-2.png'
import ImageStar from "../../../../public/images/icon-star-rating.svg";

const RestaurantAccordion = () => {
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
                ref.current.style.height = expanded ? "18px" : `${ref.current.scrollHeight}px`;
            }
            setExpanded(!expanded);
        };
    return (
        <div className="sec-restaurant-accordion">
            <Accordion defaultActiveKey={["0", "1", "2"]} alwaysOpen>
                <Accordion.Item eventKey="0">
                    <Accordion.Header>Restaurant Dining Table Options</Accordion.Header>
                    <Accordion.Body>
                        <div className='card-explore card-dine-table'>
                            <div className='d-flex'>
                                
                                <div className='flex-grow-1 pt-0  pb-0'>
                                    <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" checked />
                                    <div className="d-sm-flex mb-2 justify-content-between">
                                        <div className="left">
                                            <h5 className="m-0">₵60.00</h5>
                                            <p>Booking Amount</p>
                                        </div>
                                        <div className="right">
                                            <div className='restaurant-rating'>
                                                <span className="rating-value d-flex align-items-center">
                                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.86447 1.75531L7.74447 3.51531C7.86447 3.76031 8.18447 3.99531 8.45447 4.04031L10.0495 4.30531C11.0695 4.47531 11.3095 5.21531 10.5745 5.94531L9.33447 7.18531C9.12447 7.39531 9.00947 7.80031 9.07447 8.09031L9.42947 9.62531C9.70947 10.8403 9.06447 11.3103 7.98947 10.6753L6.49447 9.79031C6.22447 9.63031 5.77947 9.63031 5.50447 9.79031L4.00947 10.6753C2.93947 11.3103 2.28947 10.8353 2.56947 9.62531L2.92447 8.09031C2.98947 7.80031 2.87447 7.39531 2.66447 7.18531L1.42447 5.94531C0.694466 5.21531 0.929466 4.47531 1.94947 4.30531L3.54447 4.04031C3.80947 3.99531 4.12947 3.76031 4.24947 3.51531L5.12947 1.75531C5.60947 0.800313 6.38947 0.800313 6.86447 1.75531Z" fill="#652669"/>
</svg>

                                                </span>
                                                <span>4.2</span>
                                                <p className="delivery-time ms-2">(186)</p>
                                            </div>
                                        </div>
                                        
                                        
                                    </div>
                                    <h5 className="m-0">Lawn Table</h5>
                                    <p >Max Allocation <strong>04</strong></p>                               
                                    <div className='prod-dis-text' ref={contentRef1} style={{ height: "15px", overflow: "hidden", transition: "height 0.5s ease-in-out", }}>
                                        <p className='m-0'>Active bacterial cultures (Lactobacillus bulgaricus and Streptococcus thermophilus), and may contain stabilisers for textur... Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro, hic recusandae consequatur adipisci at commodi quia earum doloribus fugit rerum. Dolor quos laborum architecto culpa in magni laboriosam doloremque blanditiis.</p>
                                    </div>
                                    <button onClick={() => toggleExpand(contentRef1, setExpanded1, expanded1)} className="btn show-more-btn pt-1">
                                        {expanded1 ? "Show Less" : "Show More"}
                                    </button>
                                </div>

                                <div className='imgthumb'>
                                    <div className='imgthumb-inner'>
                                        <Image src={ResImg1} alt="" />
                                        <div className='overlay'></div>
                                    </div>
                                </div>
                            </div>
                            <hr />
                        </div>
                        <div className='card-explore card-dine-table'>
                            <div className='d-flex'>
                                
                                <div className='flex-grow-1 pt-0  pb-0'>
                                    <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" checked />
                                    <div className="d-sm-flex mb-2 justify-content-between">
                                        <div className="left">
                                            <h5 className="m-0">₵60.00</h5>
                                            <p>Booking Amount</p>
                                        </div>
                                        <div className="right">
                                            <div className='restaurant-rating'>
                                                <span className="rating-value d-flex align-items-center">
                                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.86447 1.75531L7.74447 3.51531C7.86447 3.76031 8.18447 3.99531 8.45447 4.04031L10.0495 4.30531C11.0695 4.47531 11.3095 5.21531 10.5745 5.94531L9.33447 7.18531C9.12447 7.39531 9.00947 7.80031 9.07447 8.09031L9.42947 9.62531C9.70947 10.8403 9.06447 11.3103 7.98947 10.6753L6.49447 9.79031C6.22447 9.63031 5.77947 9.63031 5.50447 9.79031L4.00947 10.6753C2.93947 11.3103 2.28947 10.8353 2.56947 9.62531L2.92447 8.09031C2.98947 7.80031 2.87447 7.39531 2.66447 7.18531L1.42447 5.94531C0.694466 5.21531 0.929466 4.47531 1.94947 4.30531L3.54447 4.04031C3.80947 3.99531 4.12947 3.76031 4.24947 3.51531L5.12947 1.75531C5.60947 0.800313 6.38947 0.800313 6.86447 1.75531Z" fill="#652669"/>
</svg>

                                                </span>
                                                <span>4.2</span>
                                                <p className="delivery-time ms-2">(186)</p>
                                            </div>
                                        </div>
                                        
                                        
                                    </div>
                                    <h5 className="m-0">Lawn Table</h5>
                                    <p >Max Allocation <strong>04</strong></p>                               
                                    <div className='prod-dis-text' ref={contentRef2} style={{ height: "15px", overflow: "hidden", transition: "height 0.5s ease-in-out", }}>
                                        <p className='m-0'>Active bacterial cultures (Lactobacillus bulgaricus and Streptococcus thermophilus), and may contain stabilisers for textur... Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro, hic recusandae consequatur adipisci at commodi quia earum doloribus fugit rerum. Dolor quos laborum architecto culpa in magni laboriosam doloremque blanditiis.</p>
                                    </div>
                                    <button onClick={() => toggleExpand(contentRef2, setExpanded2, expanded2)} className="btn show-more-btn pt-1">
                                        {expanded1 ? "Show Less" : "Show More"}
                                    </button>
                                </div>

                                <div className='imgthumb'>
                                    <div className='imgthumb-inner'>
                                        <Image src={ResImg1} alt="" />
                                        <div className='overlay'></div>
                                    </div>
                                </div>
                            </div>
                            <hr />
                        </div>
                        <div className='card-explore card-dine-table'>
                            <div className='d-flex'>
                                
                                <div className='flex-grow-1 pt-0  pb-0'>
                                    <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" checked />
                                    <div className="d-sm-flex mb-2 justify-content-between">
                                        <div className="left">
                                            <h5 className="m-0">₵60.00</h5>
                                            <p>Booking Amount</p>
                                        </div>
                                        <div className="right">
                                            <div className='restaurant-rating'>
                                                <span className="rating-value d-flex align-items-center">
                                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.86447 1.75531L7.74447 3.51531C7.86447 3.76031 8.18447 3.99531 8.45447 4.04031L10.0495 4.30531C11.0695 4.47531 11.3095 5.21531 10.5745 5.94531L9.33447 7.18531C9.12447 7.39531 9.00947 7.80031 9.07447 8.09031L9.42947 9.62531C9.70947 10.8403 9.06447 11.3103 7.98947 10.6753L6.49447 9.79031C6.22447 9.63031 5.77947 9.63031 5.50447 9.79031L4.00947 10.6753C2.93947 11.3103 2.28947 10.8353 2.56947 9.62531L2.92447 8.09031C2.98947 7.80031 2.87447 7.39531 2.66447 7.18531L1.42447 5.94531C0.694466 5.21531 0.929466 4.47531 1.94947 4.30531L3.54447 4.04031C3.80947 3.99531 4.12947 3.76031 4.24947 3.51531L5.12947 1.75531C5.60947 0.800313 6.38947 0.800313 6.86447 1.75531Z" fill="#652669"/>
</svg>

                                                </span>
                                                <span>4.2</span>
                                                <p className="delivery-time ms-2">(186)</p>
                                            </div>
                                        </div>
                                        
                                        
                                    </div>
                                    <h5 className="m-0">Lawn Table</h5>
                                    <p >Max Allocation <strong>04</strong></p>                               
                                    <div className='prod-dis-text' ref={contentRef3} style={{ height: "15px", overflow: "hidden", transition: "height 0.5s ease-in-out", }}>
                                        <p className='m-0'>Active bacterial cultures (Lactobacillus bulgaricus and Streptococcus thermophilus), and may contain stabilisers for textur... Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro, hic recusandae consequatur adipisci at commodi quia earum doloribus fugit rerum. Dolor quos laborum architecto culpa in magni laboriosam doloremque blanditiis.</p>
                                    </div>
                                    <button onClick={() => toggleExpand(contentRef3, setExpanded3, expanded3)} className="btn show-more-btn pt-1">
                                        {expanded1 ? "Show Less" : "Show More"}
                                    </button>
                                </div>

                                <div className='imgthumb'>
                                    <div className='imgthumb-inner'>
                                        <Image src={ResImg1} alt="" />
                                        <div className='overlay'></div>
                                    </div>
                                </div>
                            </div>
                            <hr />
                        </div>
                        
                    </Accordion.Body>
                </Accordion.Item>
                <Accordion.Item eventKey="1">
                    <Accordion.Header>Recommended options in casual dining</Accordion.Header>
                    <Accordion.Body>
                        <Swiper
                        slidesPerView={2.3}
                        spaceBetween={24}
                        navigation={{
                            prevEl: ".outer-prev-button",
                            nextEl: ".outer-next-button",
                        }}
                        pagination={{
                            dynamicBullets: true,
                            clickable: true,      
                        }}
                        breakpoints={{
                            300: { slidesPerView: 1, spaceBetween: 0 },
                            767: { slidesPerView: 1.5 },
                            1024: { slidesPerView: 2.3 },
                        }}
                        modules={[Pagination, Navigation]}
                        className="recommended-slider"
                        >
                        <SwiperSlide>
                        <div className="card-box-offer card-accordion">
                                                            <div className="cardthumbimg">
                                                                <div className="position-relative">
                                                                    <button className="favorite-button"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.71953 13.0297C8.50703 13.1047 8.15703 13.1047 7.94453 13.0297C6.13203 12.4109 2.08203 9.82969 2.08203 5.45469C2.08203 3.52344 3.63828 1.96094 5.55703 1.96094C6.69453 1.96094 7.70078 2.51094 8.33203 3.36094C8.96328 2.51094 9.97578 1.96094 11.107 1.96094C13.0258 1.96094 14.582 3.52344 14.582 5.45469C14.582 9.82969 10.532 12.4109 8.71953 13.0297Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                                                                    </button>
                                                                    <Image src={ResImg1} alt="" />
                                                                    <div className="position-absolute">
                                                                        <div className="deal-title">FLAT 50% oFF</div>
                                                                    </div>
                                                                </div>

                                                            </div>
                                                            <div className="cardlower-box">
                                                                <div className="offer-name">Buka Restaurant</div>
                                                                <p className="mb-0">₵24.00 for two</p>
                                                                <ul className="d-flex align-items-center list-unstyled m-0">
                                                                    <li>
                                                                        <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                                    </li>
                                                                    <li>4.2</li>
                                                                    <li className="separator">•</li>
                                                                    <li>25-30 mins de...</li>
                                                                </ul>
                                                                <Link href=""><p className="m-0">Mexican , Italian , Afri...</p></Link>
                                                            </div>
                                                        </div>
                        </SwiperSlide>

                        <SwiperSlide>
                <div className="card-box-offer card-accordion">
                                                    <div className="cardthumbimg">
                                                        <div className="position-relative">
                                                            <button className="favorite-button"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.71953 13.0297C8.50703 13.1047 8.15703 13.1047 7.94453 13.0297C6.13203 12.4109 2.08203 9.82969 2.08203 5.45469C2.08203 3.52344 3.63828 1.96094 5.55703 1.96094C6.69453 1.96094 7.70078 2.51094 8.33203 3.36094C8.96328 2.51094 9.97578 1.96094 11.107 1.96094C13.0258 1.96094 14.582 3.52344 14.582 5.45469C14.582 9.82969 10.532 12.4109 8.71953 13.0297Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                                                            </button>
                                                            <Image src={ResImg2} alt="" />
                                                            <div className="position-absolute">
                                                                <div className="deal-title">FLAT 50% oFF</div>
                                                            </div>
                                                        </div>

                                                    </div>
                                                    <div className="cardlower-box">
                                                        <div className="offer-name">Buka Restaurant</div>
                                                        <p className="mb-0">₵24.00 for two</p>
                                                        <ul className="d-flex align-items-center list-unstyled m-0">
                                                            <li>
                                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                            </li>
                                                            <li>4.2</li>
                                                            <li className="separator">•</li>
                                                            <li>25-30 mins de...</li>
                                                        </ul>
                                                        <Link href=""><p className="m-0">Mexican , Italian , Afri...</p></Link>
                                                    </div>
                                                </div>
                        </SwiperSlide>
                        <SwiperSlide>
                        <div className="card-box-offer card-accordion">
                                                            <div className="cardthumbimg">
                                                                <div className="position-relative">
                                                                    <button className="favorite-button"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.71953 13.0297C8.50703 13.1047 8.15703 13.1047 7.94453 13.0297C6.13203 12.4109 2.08203 9.82969 2.08203 5.45469C2.08203 3.52344 3.63828 1.96094 5.55703 1.96094C6.69453 1.96094 7.70078 2.51094 8.33203 3.36094C8.96328 2.51094 9.97578 1.96094 11.107 1.96094C13.0258 1.96094 14.582 3.52344 14.582 5.45469C14.582 9.82969 10.532 12.4109 8.71953 13.0297Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                                                                    </button>
                                                                    <Image src={ResImg1} alt="" />
                                                                    <div className="position-absolute">
                                                                        <div className="deal-title">FLAT 50% oFF</div>
                                                                    </div>
                                                                </div>

                                                            </div>
                                                            <div className="cardlower-box">
                                                                <div className="offer-name">Buka Restaurant</div>
                                                                <p className="mb-0">₵24.00 for two</p>
                                                                <ul className="d-flex align-items-center list-unstyled m-0">
                                                                    <li>
                                                                        <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                                    </li>
                                                                    <li>4.2</li>
                                                                    <li className="separator">•</li>
                                                                    <li>25-30 mins de...</li>
                                                                </ul>
                                                                <Link href=""><p className="m-0">Mexican , Italian , Afri...</p></Link>
                                                            </div>
                                                        </div>
                        </SwiperSlide>

                        <SwiperSlide>
                <div className="card-box-offer card-accordion">
                                                    <div className="cardthumbimg">
                                                        <div className="position-relative">
                                                            <button className="favorite-button"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.71953 13.0297C8.50703 13.1047 8.15703 13.1047 7.94453 13.0297C6.13203 12.4109 2.08203 9.82969 2.08203 5.45469C2.08203 3.52344 3.63828 1.96094 5.55703 1.96094C6.69453 1.96094 7.70078 2.51094 8.33203 3.36094C8.96328 2.51094 9.97578 1.96094 11.107 1.96094C13.0258 1.96094 14.582 3.52344 14.582 5.45469C14.582 9.82969 10.532 12.4109 8.71953 13.0297Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                                                            </button>
                                                            <Image src={ResImg2} alt="" />
                                                            <div className="position-absolute">
                                                                <div className="deal-title">FLAT 50% oFF</div>
                                                            </div>
                                                        </div>

                                                    </div>
                                                    <div className="cardlower-box">
                                                        <div className="offer-name">Buka Restaurant</div>
                                                        <p className="mb-0">₵24.00 for two</p>
                                                        <ul className="d-flex align-items-center list-unstyled m-0">
                                                            <li>
                                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                            </li>
                                                            <li>4.2</li>
                                                            <li className="separator">•</li>
                                                            <li>25-30 mins de...</li>
                                                        </ul>
                                                        <Link href=""><p className="m-0">Mexican , Italian , Afri...</p></Link>
                                                    </div>
                                                </div>
                        </SwiperSlide>
          
                        </Swiper>
                        {/* <div className="row">
                            <div className="col-md-6">
                                <div className="card-box-offer card-accordion">
                                    <div className="cardthumbimg">
                                        <div className="position-relative">
                                            <button className="favorite-button"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.71953 13.0297C8.50703 13.1047 8.15703 13.1047 7.94453 13.0297C6.13203 12.4109 2.08203 9.82969 2.08203 5.45469C2.08203 3.52344 3.63828 1.96094 5.55703 1.96094C6.69453 1.96094 7.70078 2.51094 8.33203 3.36094C8.96328 2.51094 9.97578 1.96094 11.107 1.96094C13.0258 1.96094 14.582 3.52344 14.582 5.45469C14.582 9.82969 10.532 12.4109 8.71953 13.0297Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                                            </button>
                                            <Image src={ResImg1} alt="" />
                                            <div className="position-absolute">
                                                <div className="deal-title">FLAT 50% oFF</div>
                                            </div>
                                        </div>

                                    </div>
                                    <div className="cardlower-box">
                                        <div className="offer-name">Buka Restaurant</div>
                                        <p className="mb-0">₵24.00 for two</p>
                                        <ul className="d-flex align-items-center list-unstyled m-0">
                                            <li>
                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                            </li>
                                            <li>4.2</li>
                                            <li className="separator">•</li>
                                            <li>25-30 mins de...</li>
                                        </ul>
                                        <Link href=""><p className="m-0">Mexican , Italian , Afri...</p></Link>
                                    </div>
                                </div>
                            </div>
                            <div className="col-md-6">
                                <div className="card-box-offer card-accordion">
                                    <div className="cardthumbimg">
                                        <div className="position-relative">
                                            <button className="favorite-button"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.71953 13.0297C8.50703 13.1047 8.15703 13.1047 7.94453 13.0297C6.13203 12.4109 2.08203 9.82969 2.08203 5.45469C2.08203 3.52344 3.63828 1.96094 5.55703 1.96094C6.69453 1.96094 7.70078 2.51094 8.33203 3.36094C8.96328 2.51094 9.97578 1.96094 11.107 1.96094C13.0258 1.96094 14.582 3.52344 14.582 5.45469C14.582 9.82969 10.532 12.4109 8.71953 13.0297Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                                            </button>
                                            <Image src={ResImg2} alt="" />
                                            <div className="position-absolute">
                                                <div className="deal-title">FLAT 50% oFF</div>
                                            </div>
                                        </div>

                                    </div>
                                    <div className="cardlower-box">
                                        <div className="offer-name">Buka Restaurant</div>
                                        <p className="mb-0">₵24.00 for two</p>
                                        <ul className="d-flex align-items-center list-unstyled m-0">
                                            <li>
                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                            </li>
                                            <li>4.2</li>
                                            <li className="separator">•</li>
                                            <li>25-30 mins de...</li>
                                        </ul>
                                        <Link href=""><p className="m-0">Mexican , Italian , Afri...</p></Link>
                                    </div>
                                </div>
                            </div>
                        </div> */}
                    </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item eventKey="2">
                    <Accordion.Header>More Italian Food Restaurant</Accordion.Header>
                    <Accordion.Body>
                    <Swiper
                        slidesPerView={2.3}
                        spaceBetween={24}
                        navigation={{
                            prevEl: ".outer-prev-button",
                            nextEl: ".outer-next-button",
                        }}
                        pagination={{
                            dynamicBullets: true,
                            clickable: true,      
                        }}
                        breakpoints={{
                            300: { slidesPerView: 1, spaceBetween: 0 },
                            767: { slidesPerView: 1.5 },
                            1024: { slidesPerView: 2.3 },
                        }}
                        modules={[Pagination, Navigation]}
                        className="recommended-slider"
                        >
                        <SwiperSlide>
                        <div className="card-box-offer card-accordion">
                                                            <div className="cardthumbimg">
                                                                <div className="position-relative">
                                                                    <button className="favorite-button"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.71953 13.0297C8.50703 13.1047 8.15703 13.1047 7.94453 13.0297C6.13203 12.4109 2.08203 9.82969 2.08203 5.45469C2.08203 3.52344 3.63828 1.96094 5.55703 1.96094C6.69453 1.96094 7.70078 2.51094 8.33203 3.36094C8.96328 2.51094 9.97578 1.96094 11.107 1.96094C13.0258 1.96094 14.582 3.52344 14.582 5.45469C14.582 9.82969 10.532 12.4109 8.71953 13.0297Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                                                                    </button>
                                                                    <Image src={ResImg1} alt="" />
                                                                    <div className="position-absolute">
                                                                        <div className="deal-title">FLAT 50% oFF</div>
                                                                    </div>
                                                                </div>

                                                            </div>
                                                            <div className="cardlower-box">
                                                                <div className="offer-name">Buka Restaurant</div>
                                                                <p className="mb-0">₵24.00 for two</p>
                                                                <ul className="d-flex align-items-center list-unstyled m-0">
                                                                    <li>
                                                                        <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                                    </li>
                                                                    <li>4.2</li>
                                                                    <li className="separator">•</li>
                                                                    <li>25-30 mins de...</li>
                                                                </ul>
                                                                <Link href=""><p className="m-0">Mexican , Italian , Afri...</p></Link>
                                                            </div>
                                                        </div>
                        </SwiperSlide>

                        <SwiperSlide>
                <div className="card-box-offer card-accordion">
                                                    <div className="cardthumbimg">
                                                        <div className="position-relative">
                                                            <button className="favorite-button"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.71953 13.0297C8.50703 13.1047 8.15703 13.1047 7.94453 13.0297C6.13203 12.4109 2.08203 9.82969 2.08203 5.45469C2.08203 3.52344 3.63828 1.96094 5.55703 1.96094C6.69453 1.96094 7.70078 2.51094 8.33203 3.36094C8.96328 2.51094 9.97578 1.96094 11.107 1.96094C13.0258 1.96094 14.582 3.52344 14.582 5.45469C14.582 9.82969 10.532 12.4109 8.71953 13.0297Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                                                            </button>
                                                            <Image src={ResImg2} alt="" />
                                                            <div className="position-absolute">
                                                                <div className="deal-title">FLAT 50% oFF</div>
                                                            </div>
                                                        </div>

                                                    </div>
                                                    <div className="cardlower-box">
                                                        <div className="offer-name">Buka Restaurant</div>
                                                        <p className="mb-0">₵24.00 for two</p>
                                                        <ul className="d-flex align-items-center list-unstyled m-0">
                                                            <li>
                                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                            </li>
                                                            <li>4.2</li>
                                                            <li className="separator">•</li>
                                                            <li>25-30 mins de...</li>
                                                        </ul>
                                                        <Link href=""><p className="m-0">Mexican , Italian , Afri...</p></Link>
                                                    </div>
                                                </div>
                        </SwiperSlide>
                        <SwiperSlide>
                        <div className="card-box-offer card-accordion">
                                                            <div className="cardthumbimg">
                                                                <div className="position-relative">
                                                                    <button className="favorite-button"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.71953 13.0297C8.50703 13.1047 8.15703 13.1047 7.94453 13.0297C6.13203 12.4109 2.08203 9.82969 2.08203 5.45469C2.08203 3.52344 3.63828 1.96094 5.55703 1.96094C6.69453 1.96094 7.70078 2.51094 8.33203 3.36094C8.96328 2.51094 9.97578 1.96094 11.107 1.96094C13.0258 1.96094 14.582 3.52344 14.582 5.45469C14.582 9.82969 10.532 12.4109 8.71953 13.0297Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                                                                    </button>
                                                                    <Image src={ResImg1} alt="" />
                                                                    <div className="position-absolute">
                                                                        <div className="deal-title">FLAT 50% oFF</div>
                                                                    </div>
                                                                </div>

                                                            </div>
                                                            <div className="cardlower-box">
                                                                <div className="offer-name">Buka Restaurant</div>
                                                                <p className="mb-0">₵24.00 for two</p>
                                                                <ul className="d-flex align-items-center list-unstyled m-0">
                                                                    <li>
                                                                        <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                                    </li>
                                                                    <li>4.2</li>
                                                                    <li className="separator">•</li>
                                                                    <li>25-30 mins de...</li>
                                                                </ul>
                                                                <Link href=""><p className="m-0">Mexican , Italian , Afri...</p></Link>
                                                            </div>
                                                        </div>
                        </SwiperSlide>

                        <SwiperSlide>
                <div className="card-box-offer card-accordion">
                                                    <div className="cardthumbimg">
                                                        <div className="position-relative">
                                                            <button className="favorite-button"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.71953 13.0297C8.50703 13.1047 8.15703 13.1047 7.94453 13.0297C6.13203 12.4109 2.08203 9.82969 2.08203 5.45469C2.08203 3.52344 3.63828 1.96094 5.55703 1.96094C6.69453 1.96094 7.70078 2.51094 8.33203 3.36094C8.96328 2.51094 9.97578 1.96094 11.107 1.96094C13.0258 1.96094 14.582 3.52344 14.582 5.45469C14.582 9.82969 10.532 12.4109 8.71953 13.0297Z" stroke="#454545" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round"></path></svg>
                                                            </button>
                                                            <Image src={ResImg2} alt="" />
                                                            <div className="position-absolute">
                                                                <div className="deal-title">FLAT 50% oFF</div>
                                                            </div>
                                                        </div>

                                                    </div>
                                                    <div className="cardlower-box">
                                                        <div className="offer-name">Buka Restaurant</div>
                                                        <p className="mb-0">₵24.00 for two</p>
                                                        <ul className="d-flex align-items-center list-unstyled m-0">
                                                            <li>
                                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"></circle><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"></path></svg>
                                                            </li>
                                                            <li>4.2</li>
                                                            <li className="separator">•</li>
                                                            <li>25-30 mins de...</li>
                                                        </ul>
                                                        <Link href=""><p className="m-0">Mexican , Italian , Afri...</p></Link>
                                                    </div>
                                                </div>
                        </SwiperSlide>
          
                        </Swiper>
                    </Accordion.Body>
                </Accordion.Item>
            </Accordion>
        </div>
    )
}

export default RestaurantAccordion
