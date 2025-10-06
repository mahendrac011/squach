"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import Link from "next/link";
import React from 'react'
import { Dropdown } from 'react-bootstrap'
import EventsBookingBanner from '../../../../public/images/events-booking-banner.png'
import BannerBottom from "./BannerBottom";

const BannerSlider = () => {
  return (
    <div className="position-relative banner-top-box-icons">
        <div className='top-back-box px-40 pt-4 top-bg-img-box d-flex flex-md-nowrap flex-wrap align-items-center justify-content-between mb-4 gap-2 position-absolute'>
            <div className='left-btn'>
                <Link href="" className='btn btn-back-btn p-0 m-0 d-flex align-items-center gap-2'>
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="10" fill="white"/><path d="M17.57 13.9302L11.5 20.0002L17.57 26.0702" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M28.5019 20H11.6719" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </Link>
            </div>
            <div className="right-btn">
                <ul className='m-0 p-0 d-flex align-items-center gap-2 list-unstyled'>
                    <li>
                        <Link href="" className='btn-right-box'>
                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="20" fill="white"/><path d="M24.3525 12.0244C26.9445 12.0246 29.0527 14.1363 29.0527 16.7549C29.0527 17.8397 28.8804 18.8402 28.5801 19.7686L28.5781 19.7734C27.8574 22.0544 26.377 23.9021 24.7666 25.2861C23.1528 26.673 21.4513 27.5572 20.3652 27.9268L20.3574 27.9297C20.296 27.9514 20.166 27.9756 19.999 27.9756C19.8322 27.9756 19.702 27.9514 19.6406 27.9297L19.6328 27.9268C18.5468 27.5572 16.846 26.6729 15.2324 25.2861C13.622 23.9021 12.1407 22.0545 11.4199 19.7734L11.4189 19.7686L11.3125 19.417C11.0782 18.5887 10.9453 17.7042 10.9453 16.7549C10.9453 14.1362 13.0544 12.0244 15.6465 12.0244C17.1736 12.0245 18.5432 12.767 19.3984 13.9102L19.999 14.7129L20.5996 13.9102C21.4549 12.7669 22.8254 12.0244 24.3525 12.0244Z" stroke="black" stroke-width="1.5"/></svg>
                        </Link>
                    </li>
                    <li>
                        <Link href="" className='btn-right-box'>
                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="20" fill="white"/><path d="M25.148 22.4448C24.1309 22.4448 23.2346 22.9139 22.6717 23.6272L17.8045 21.2907C17.8853 21.0325 17.9421 20.7649 17.9421 20.4825C17.9421 20.0995 17.8583 19.7354 17.7136 19.4004L22.8073 16.5268C23.3742 17.1505 24.2074 17.5551 25.148 17.5551C26.8509 17.5551 28.2362 16.2564 28.2362 14.6599C28.2362 13.0633 26.8509 11.7646 25.148 11.7646C23.445 11.7646 22.0597 13.0633 22.0597 14.6599C22.0597 15.0278 22.1406 15.3768 22.2746 15.7008L17.1657 18.5828C16.5994 17.9777 15.7782 17.5873 14.8539 17.5873C13.1509 17.5873 11.7656 18.886 11.7656 20.4825C11.7656 22.079 13.1509 23.3777 14.8539 23.3777C15.8877 23.3777 16.7991 22.8949 17.36 22.1615L22.2111 24.4904C22.1217 24.7608 22.0597 25.0425 22.0597 25.34C22.0597 26.9365 23.445 28.2352 25.148 28.2352C26.8509 28.2352 28.2362 26.9365 28.2362 25.34C28.2362 23.7435 26.8509 22.4448 25.148 22.4448Z" fill="black"/></svg>
                        </Link>
                    </li>
                    <li>
                        <div className="right-box">
                            <Dropdown className="cust-dropdown-box">
                                <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="20" fill="white"/><path d="M22.625 20C22.625 20.5192 22.471 21.0267 22.1826 21.4584C21.8942 21.8901 21.4842 22.2265 21.0045 22.4252C20.5249 22.6239 19.9971 22.6758 19.4879 22.5746C18.9787 22.4733 18.511 22.2233 18.1438 21.8562C17.7767 21.489 17.5267 21.0213 17.4254 20.5121C17.3242 20.0029 17.3761 19.4751 17.5748 18.9955C17.7735 18.5158 18.11 18.1058 18.5416 17.8174C18.9733 17.529 19.4808 17.375 20 17.375C20.6962 17.375 21.3639 17.6516 21.8562 18.1438C22.3484 18.6361 22.625 19.3038 22.625 20ZM20 15.125C20.5192 15.125 21.0267 14.971 21.4584 14.6826C21.8901 14.3942 22.2265 13.9842 22.4252 13.5045C22.6239 13.0249 22.6758 12.4971 22.5746 11.9879C22.4733 11.4787 22.2233 11.011 21.8562 10.6438C21.489 10.2767 21.0213 10.0267 20.5121 9.92544C20.0029 9.82415 19.4751 9.87614 18.9955 10.0748C18.5158 10.2735 18.1058 10.61 17.8174 11.0416C17.529 11.4733 17.375 11.9808 17.375 12.5C17.375 13.1962 17.6516 13.8639 18.1438 14.3562C18.6361 14.8484 19.3038 15.125 20 15.125ZM20 24.875C19.4808 24.875 18.9733 25.029 18.5416 25.3174C18.11 25.6058 17.7735 26.0158 17.5748 26.4955C17.3761 26.9751 17.3242 27.5029 17.4254 28.0121C17.5267 28.5213 17.7767 28.989 18.1438 29.3562C18.511 29.7233 18.9787 29.9733 19.4879 30.0746C19.9971 30.1758 20.5249 30.1239 21.0045 29.9252C21.4842 29.7265 21.8942 29.3901 22.1826 28.9584C22.471 28.5267 22.625 28.0192 22.625 27.5C22.625 26.8038 22.3484 26.1361 21.8562 25.6438C21.3639 25.1516 20.6962 24.875 20 24.875Z" fill="black"/></svg>
                                </Dropdown.Toggle>

                                <Dropdown.Menu align="end">
                                    <Dropdown.Item href="#/action-1">Report Event</Dropdown.Item>
                                    <Dropdown.Item href="#/action-2">View Community</Dropdown.Item>
                                    <Dropdown.Item href="#/action-3">Share</Dropdown.Item>
                                    <Dropdown.Item href="#/action-4">Add Reminder</Dropdown.Item>
                                    <Dropdown.Item href="#/action-5" className='red-color'>Report Event</Dropdown.Item>
                                    <Dropdown.Item href="#/action-6" className='red-color'>Leave Community</Dropdown.Item>
                                    <Dropdown.Item href="#/action-7" className='red-color'>Delete Community</Dropdown.Item>
                                </Dropdown.Menu>
                            </Dropdown>
                        </div>
                    </li>
                </ul>
            </div>
        </div> 
     <Swiper
          slidesPerView={1}
          spaceBetween={0}
          breakpoints={{
            300: { slidesPerView: 1, spaceBetween: 0},
            767: { slidesPerView: 1 },
          }}
            pagination={{ clickable: true }}
          modules={[Pagination]}
          className="list-banner-items-slider"
        >
          <SwiperSlide>
            <div className='banner-bg-box events-banner-bg-box position-relative'>
                <div className="banner-bg-img-box">
                    <Image src={EventsBookingBanner} alt=""></Image>
                </div>
                
                <div className='bottom-banner-icons-sec position-absolute w-100'>
                    <BannerBottom />
                </div>
            </div>

          </SwiperSlide>
          
          <SwiperSlide>
            <div className='banner-bg-box events-banner-bg-box position-relative'>
                <div className="banner-bg-img-box">
                    <Image src={EventsBookingBanner} alt=""></Image>
                </div>
                <div className='bottom-banner-icons-sec position-absolute w-100'>
                    <BannerBottom />
                </div>
            </div>

          </SwiperSlide>
          
          <SwiperSlide>
            <div className='banner-bg-box events-banner-bg-box position-relative'>
                <div className="banner-bg-img-box">
                    <Image src={EventsBookingBanner} alt=""></Image>
                </div>
                <div className='bottom-banner-icons-sec position-absolute w-100'>
                    <BannerBottom />
                </div>
            </div>

          </SwiperSlide>
          
          <SwiperSlide>
            <div className='banner-bg-box events-banner-bg-box position-relative'>
                <div className="banner-bg-img-box">
                    <Image src={EventsBookingBanner} alt=""></Image>
                </div>
                <div className='bottom-banner-icons-sec position-absolute w-100'>
                    <BannerBottom />
                </div>
            </div>

          </SwiperSlide>
        </Swiper>
    </div>
    
  )
}

export default BannerSlider