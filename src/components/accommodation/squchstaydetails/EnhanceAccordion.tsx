'use client'
import React, { useState } from 'react'
import Accordion from 'react-bootstrap/Accordion';
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import Link from "next/link";
import ImagesRoomCate1 from "../../../../public/images/car-slider-img1.jpg"
import ImagesRoomCate2 from "../../../../public/images/car-slider-img2.jpg"
import ImagesRoomCate3 from "../../../../public/images/car-slider-img3.jpg"
import ImagesRoomCate4 from "../../../../public/images/car-slider-img4.jpg"
import AddEnhancementModal from './AddEnhancementModal';
import ActivitySessionModal from './ActivitySessionModal';
const EnhanceAccordion = () => {
    const [showEnhancement, setShowEnhancement] = useState(false);
    const [showActivityInfo, setShowActivityInfo] = useState(false);
  return (
    <div>
        <div className='EnhanceStaySec mb-3'>
            <h6 className='mb-3'>Enhance Your Stay</h6>
            <Accordion defaultActiveKey="0">
                <Accordion.Item eventKey="0">
                    <Accordion.Header>Car/Bike Rental (6)</Accordion.Header>
                    <Accordion.Body>
                    <div className="sec-room-categories">
                        <div className="block-header">
                            <div className="d-flex align-item-center">
                            <h2 className="heading02 m-0">Here’s your room categories</h2>
                            <div className='ms-auto'>
                                <Link href="" className='link'>
                                See All
                                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path fill-rule="evenodd" clip-rule="evenodd" d="M1.59857 1.34873C1.60045 1.80895 1.97505 2.18053 2.43527 2.17869L8.67295 2.15341L0.699952 10.1913C0.375827 10.518 0.377965 11.0457 0.704726 11.3698C1.03149 11.6939 1.5591 11.6918 1.88323 11.365L9.85623 3.32714L9.88151 9.56482C9.88337 10.025 10.258 10.3966 10.7182 10.3948C11.1784 10.3929 11.55 10.0183 11.5481 9.55807L11.5147 1.30855C11.5138 1.08756 11.4252 0.875932 11.2683 0.720295C11.1114 0.564659 10.899 0.477696 10.678 0.478609L2.42851 0.512037C1.96829 0.51389 1.59669 0.888515 1.59857 1.34873Z" fill="#652669" />
                                </svg>
                                </Link>
                            </div>
                            </div>
                        </div>

                        <Swiper
                            slidesPerView={3}
                            spaceBetween={14}
                            // modules={[Pagination]}
                            pagination={{
                            clickable: true,
                            // dynamicBullets: true,
                            }}
                            breakpoints={{
                            300: { slidesPerView: 1.2,},
                            767: { slidesPerView: 2.1 },
                            1024: { slidesPerView: 3.2 },
                            }}
                            className="slider-top-picks"
                        >
                            <SwiperSlide>
                            <Link href="" className="card card-room-categories">
                                <div className="img-categories">
                                <Image src={ImagesRoomCate1}  alt="" />
                                <button className='btn badge-btn'>
                                    4 Seats
                                </button>
                                </div> 
                                <div className="card-room-lower-content">
                                    <div className="room-type">
                                        <h3 className="room-name">BMW 2010</h3>
                                        <p> <sup>₵</sup> 12/days.</p>
                                    </div>                            
                                    <div className='addBtn mt-3'>
                                        <button  onClick={() => setShowEnhancement(true)}>ADD</button>                                           
                                    </div>
                                </div>
                                
                            </Link>
                            </SwiperSlide>
                            <SwiperSlide>
                            <Link href="" className="card card-room-categories">
                                <div className="img-categories">
                                <Image src={ImagesRoomCate2}  alt="" />
                                <button className='btn badge-btn'>
                                    4 Seats
                                </button>
                                </div>
                                <div className="card-room-lower-content">
                                    <div className="room-type">
                                        <h3 className="room-name">BMW 2010</h3>
                                        <p> <sup>₵</sup> 12/days.</p>
                                    </div>                            
                                   
                                    <div className='clear-box d-flex justify-content-between align-items-center mt-3'>
                                        <div className="align-items-center">
                                            <h3 className="m-0"><sup>₵</sup>36/3days</h3>
                                            <p className="m-0"> Customise</p>
                                        </div>
                                        <div className='clearBtn'>
                                            <button>Clear</button>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                            </SwiperSlide>
                            <SwiperSlide>
                            <Link href="" className="card card-room-categories">
                                <div className="img-categories">
                                <Image src={ImagesRoomCate3}  alt="" />
                                <button className='btn badge-btn'>
                                    4 Seats
                                </button>
                                </div>
                                <div className="card-room-lower-content">
                                    <div className="room-type">
                                        <h3 className="room-name">BMW 2010</h3>
                                        <p> <sup>₵</sup> 12/days.</p>
                                    </div>                            
                                    <div className='addBtn mt-3'>
                                       <button  onClick={() => setShowEnhancement(true)}>ADD</button>   
                                    </div>
                                </div>
                            </Link>
                            </SwiperSlide>
                            <SwiperSlide>
                            <Link href="" className="card card-room-categories">
                                <div className="img-categories">
                                <Image src={ImagesRoomCate4}  alt="" />
                                <button className='btn badge-btn'>
                                    4 Seats
                                </button>
                                </div>
                                <div className="card-room-lower-content">
                                    <div className="room-type">
                                        <h3 className="room-name">BMW 2010</h3>
                                        <p> <sup>₵</sup> 12/days.</p>
                                    </div>                            
                                   
                                    <div className='clear-box d-flex justify-content-between align-items-center mt-3'>
                                        <div className="align-items-center">
                                            <h3 className="m-0"><sup>₵</sup>36/3days</h3>
                                            <p className="m-0"> Customise</p>
                                        </div>
                                        <div className='clearBtn'>
                                            <button>Clear</button>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                            </SwiperSlide>
                            <SwiperSlide>
                            <Link href="" className="card card-room-categories">
                                <div className="img-categories">
                                <Image src={ImagesRoomCate1}  alt="" />
                                <button className='btn badge-btn'>
                                    4 Seats
                                </button>
                                </div>
                                <div className="card-room-lower-content">
                                    <div className="room-type">
                                        <h3 className="room-name">BMW 2010</h3>
                                        <p> <sup>₵</sup> 12/days.</p>
                                    </div>                            
                                    <div className='addBtn mt-3'>
                                        <button  onClick={() => setShowActivityInfo(true)}>ADD</button>   
                                    </div>
                                </div>
                            </Link>
                            </SwiperSlide>
                            <SwiperSlide>
                            <Link href="" className="card card-room-categories">
                                <div className="img-categories">
                                <Image src={ImagesRoomCate2}  alt="" />
                                <button className='btn badge-btn'>
                                    4 Seats
                                </button>
                                </div>
                                <div className="card-room-lower-content">
                                    <div className="room-type">
                                        <h3 className="room-name">BMW 2010</h3> 
                                        <p> <sup>₵</sup> 12/days.</p>
                                    </div>                            
                                   
                                    <div className='clear-box d-flex justify-content-between align-items-center mt-3'>
                                        <div className="align-items-center">
                                            <h3 className="m-0"><sup>₵</sup>36/3days</h3>
                                            <p className="m-0"> Customise</p>
                                        </div>
                                        <div className='clearBtn'>
                                            <button>Clear</button>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                            </SwiperSlide>
                        </Swiper>
                        </div>
                    </Accordion.Body>
                </Accordion.Item>
                
                <Accordion.Item eventKey="1">
                    <Accordion.Header>Activity Sessions (5)</Accordion.Header>
                    <Accordion.Body>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                    minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                    aliquip ex ea commodo consequat. Duis aute irure dolor in
                    reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                    pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                    culpa qui officia deserunt mollit anim id est laborum.
                    </Accordion.Body>
                </Accordion.Item>

                <Accordion.Item eventKey="2">
                    <Accordion.Header>Services (5)</Accordion.Header>
                    <Accordion.Body>
                    Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do
                    eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad
                    minim veniam, quis nostrud exercitation ullamco laboris nisi ut
                    aliquip ex ea commodo consequat. Duis aute irure dolor in
                    reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
                    pariatur. Excepteur sint occaecat cupidatat non proident, sunt in
                    culpa qui officia deserunt mollit anim id est laborum.
                    </Accordion.Body>
                </Accordion.Item>
            </Accordion>
        </div>
        <AddEnhancementModal show={showEnhancement} handleClose={() => setShowEnhancement(false)} />        
        <ActivitySessionModal show={showActivityInfo} handleClose={() => setShowActivityInfo(false)} />        
    </div>
  )
}

export default EnhanceAccordion
