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

import Imagebanner1 from "../../../../public/images/banner-slider-item-details.jpg"


const SliderBannerItemDetails = () => {
    return (
        <div className="card card-simple">
            <div className="banner-slider-item">
                <div className="ribbon-down">
                    <span className="d-block text-percentage">25%</span>
                    <span className="d-block text-percentage">OFF</span>
                </div>
                <Swiper
                    slidesPerView={1}
                    spaceBetween={0}
                    modules={[Pagination]}
                    pagination={{
                        clickable: true,
                        // dynamicBullets: true,
                    }}
                    className="Slider-item-detail"
                >
                    <SwiperSlide>
                        <div className="item-banner">
                            <Image src={Imagebanner1}  alt="" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="item-banner">
                            <Image src={Imagebanner1}  alt="" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="item-banner">
                            <Image src={Imagebanner1}  alt="" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="item-banner">
                            <Image src={Imagebanner1}  alt="" />
                        </div>
                    </SwiperSlide>

                </Swiper>
            </div>

            <div className="card-product">
                <div className="d-flex align-items-center">
                    <div className="flex-grow-1">
                        
                        <div className="svg-icon-veg-nonveg mb-2">
                            <svg width="15" height="14" viewBox="0 0 15 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect x="1.14692" y="0.478947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" stroke-width="0.957895"/>
                                <circle cx="7.66833" cy="6.99963" r="3.31579" fill="#20A66A"/>
                            </svg>
                        </div>
                        <h4><strong>Hybrid Tomato</strong></h4>
                        <div className="product-price d-flex align-items-center">
                            {/* <span className="discounted-price">₵2.00</span>
                            <span className="original-price">₵1.00</span> */}
                            <span><strong>₵60.00</strong></span>
                            <span>
                                <svg className="d-block" width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M13.8877 10.7L10.8677 13.72C9.62771 14.96 7.61438 14.96 6.36771 13.72L3.44105 10.7934C2.20105 9.55337 2.20105 7.54003 3.44105 6.29337L6.46771 3.28003C7.10105 2.6467 7.97438 2.3067 8.86771 2.35337L12.201 2.51337C13.5344 2.57337 14.5944 3.63337 14.661 4.96003L14.821 8.29337C14.861 9.19337 14.521 10.0667 13.8877 10.7Z" fill="#652669"/>
                                <path opacity="0.4" d="M10.3343 8.50008C9.41384 8.50008 8.66764 7.75389 8.66764 6.83341C8.66764 5.91294 9.41384 5.16675 10.3343 5.16675C11.2548 5.16675 12.001 5.91294 12.001 6.83341C12.001 7.75389 11.2548 8.50008 10.3343 8.50008Z" fill="white" stroke="white" stroke-width="1.5" stroke-linecap="round"/>
                                </svg>
                            </span>
                            <span><strong>50% oFF</strong> above  ₵249</span>
                        </div>
                        <p className="product-weight m-0">1 kg</p>
                    </div>
                    <div className="ms-auto">
                        <Link href="" className="btn btn-add">ADD</Link>
                    </div>
                </div>
            </div>
        </div>

    )
}

export default SliderBannerItemDetails
