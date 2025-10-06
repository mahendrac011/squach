"use client";
import React from 'react'
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import Link from 'next/link';

import Request01 from '../../../../public/images/request-01.png'
import Request02 from '../../../../public/images/request-02.png'
import Request03 from '../../../../public/images/request-03.png'

import UserImg1 from '../../../../public/images/user-pic6.png'
import UserImg2 from '../../../../public/images/user-pic1.png'
import UserImg3 from '../../../../public/images/event-top-orgnaigation02.png'

import AuthImg from '../../../../public/images/event-top-orgnaigation02.png'



import { Button } from 'react-bootstrap';

const MaintenanceRequest = () => {
  return (
    <div className='maintenance-request-sec'>
        <div className="heading-head d-flex justify-content-between  align-items-center gap-2 border-bottom pb-2">
            <h2 className="mb-0">Maintenance Request</h2>
        </div>
        <div className='main-request-slider-sec'>
              <Swiper
                slidesPerView={1.8}
                spaceBetween={10}
                pagination={{
                el: ".custom-pagination", 
                clickable: true,}}
                breakpoints={{
                  300: { slidesPerView: 1.1, spaceBetween: 5 },
                  767: { slidesPerView: 1.5 },
                  992: { slidesPerView: 1.5 },
                  1201: { slidesPerView: 1.5 }
                }}
                modules={[Pagination]}
                className="outer-popular-slider"
              >
                 <SwiperSlide>
                  <div className="position-relative request-com-box">
                        <span className='top-btn-request green-box'>Assigned</span>
                        <div className='request-top'>
                            <h6>House Repair Request</h6>
                            <p className='m-0 p-0 d-inline-block'>Requested on <span className='text-purple'>05-06-2025 @ 11:00 AM</span></p>
                        </div>
                        <div className='attached-images-box'>
                            <h6>Attached Images</h6>
                            {/* <div className='img-gallery-scroll overflow-y-hidden overflow-x-auto'> */}
                            <div className='img-gallery-scroll'>
                                <div className='d-flex gap-2 list-unstyled flex-md-nowrap flex-wrap'>
                                    <div className='img-box'>
                                        <Image src={Request01} alt=''></Image>
                                    </div>
                                    <div className='img-box '>
                                        <Image src={Request02} alt=''></Image>
                                    </div>
                                    <div className='img-box'>
                                        <Image src={Request03} alt=''></Image>
                                    </div>
                                    <div className='img-box'>
                                        <Image src={Request01} alt=''></Image>
                                        <span>+5 More</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='attached-images-box request-bottom border-bottom'>
                            <h6>Description</h6>
                            <p>Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod. Eget lectus nunc id nisl. Aliquam lectus mollis ut sapien nulla eu in semper. Eget molestie eget sit cursus tincidunt molestie sit morbi pharetra. Enim pellentesque aliquam est lectus sit. In nibh volutpat commodo vestibulum purus duis augue. Sodales morbi eget sapien quis porttitor pretium turpis. Aenean vitae faucibus sed nulla. Pulvinar feugiat nec orci vitae pellentesque diam condimentum dignissim convallis.</p>
                        </div>
                        <ul className='btn-box d-flex align-items-center gap-2 list-unstyled p-0 m-0'>
                            <li className='w-100'>
                               <div className='d-flex align-items-center'>
                                   <div className='img-user-auth'>
                                        <Image src={AuthImg} alt=''/>
                                   </div>
                                   <div className='flex-grow-1'>
                                    <h6>Jhon </h6>
                                    <p>Accra, Ghana</p>
                                   </div>
                               </div>
                            </li>
                            <li className='w-100 text-end'>
                               <Button className='bg-transparent border-0 p-0'>
                                <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M0 4.5C0 2.29086 1.79086 0.5 4 0.5H20C22.2091 0.5 24 2.29086 24 4.5V20.5C24 22.7091 22.2091 24.5 20 24.5H4C1.79086 24.5 0 22.7091 0 20.5V4.5Z" fill="#652669"/>
<path d="M9.66732 17.1673H9.33398C6.66732 17.1673 5.33398 16.5007 5.33398 13.1673V9.83398C5.33398 7.16732 6.66732 5.83398 9.33398 5.83398L14.6673 5.83398C17.334 5.83398 18.6673 7.16732 18.6673 9.83398V13.1673C18.6673 15.834 17.334 17.1673 14.6673 17.1673H14.334C14.1273 17.1673 13.9273 17.2673 13.8007 17.434L12.8007 18.7673C12.3607 19.354 11.6407 19.354 11.2007 18.7673L10.2007 17.434C10.094 17.2873 9.84732 17.1673 9.66732 17.1673Z" stroke="white" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8.66602 9.83398L15.3327 9.83398" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
<path d="M8.66602 13.166H12.666" stroke="white" stroke-linecap="round" stroke-linejoin="round"/>
</svg>

                               </Button>
                            </li>
                        </ul>
                  </div>
                </SwiperSlide>

                <SwiperSlide>
                  <div className="position-relative request-com-box">
                        <span className="top-btn-request red-box">High Priority</span>
                        <div className='request-top'>
                            <h6>House Repair Request</h6>
                            <p className='m-0 p-0 d-inline-block'>Requested on <span className='text-purple'>05-06-2025 @ 11:00 AM</span></p>
                        </div>
                        <div className='attached-images-box'>
                            <h6>Attached Images</h6>
                            {/* <div className='img-gallery-scroll overflow-y-hidden overflow-x-auto'> */}
                            <div className='img-gallery-scroll'>
                                <div className='d-flex gap-2 list-unstyled flex-md-nowrap flex-wrap'>
                                    <div className='img-box'>
                                        <Image src={Request01} alt=''></Image>
                                    </div>
                                    <div className='img-box '>
                                        <Image src={Request02} alt=''></Image>
                                    </div>
                                    <div className='img-box'>
                                        <Image src={Request03} alt=''></Image>
                                    </div>
                                    <div className='img-box'>
                                        <Image src={Request01} alt=''></Image>
                                        <span>+5 More</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className='attached-images-box request-bottom border-bottom'>
                            <h6>Description</h6>
                            <p>Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod. Eget lectus nunc id nisl. Aliquam lectus mollis ut sapien nulla eu in semper. Eget molestie eget sit cursus tincidunt molestie sit morbi pharetra. Enim pellentesque aliquam est lectus sit. In nibh volutpat commodo vestibulum purus duis augue. Sodales morbi eget sapien quis porttitor pretium turpis. Aenean vitae faucibus sed nulla. Pulvinar feugiat nec orci vitae pellentesque diam condimentum dignissim convallis.</p>
                        </div>
                        <ul className='btn-box d-flex align-items-center gap-2 list-unstyled p-0 m-0'>
                            <li className='w-100'>
                                <Link href="" className='btn btn-primary btn-red d-flex align-items-center gap-2'>
                                    <svg width="7" height="7" viewBox="0 0 7 7" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0.671875 6.32921L6.32921 0.671875M6.32921 6.32921L0.671875 0.671875" stroke="white" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    <span>Reject</span>
                                </Link>
                            </li>
                            <li className='w-100'>
                                <Link href="" className='btn btn-primary green-btn-btn d-flex align-items-center gap-2'>
                                    <svg width="12" height="9" viewBox="0 0 12 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.334 1.16797L4.66732 7.83464L1.33398 4.5013" stroke="white" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    <span>Accept</span>
                                </Link>
                            </li>
                        </ul>
                  </div>
                </SwiperSlide>
               
                
            <div className="custom-pagination dot-active-purple d-flex justify-content-center w-100 mt-4 gap-0"></div>
            </Swiper>
        </div>
    </div>
  )
}

export default MaintenanceRequest