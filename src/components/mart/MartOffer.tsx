"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import {
  Grid,
  Navigation,
  Pagination,
  Mousewheel,
  Keyboard,
  Thumbs,
  FreeMode,
} from "swiper/modules";
import Link from "next/link";


import martOffer01 from '../../../public/images/mart-offer-01.png'
import martOffer02 from '../../../public/images/mart-offer-02.png'
import martOffer03 from '../../../public/images/mart-offer-03.png'



const MartOffer = () => {
  return (
    
    <div className='mart-offer-sec sec-gap pt-0'>
        <div className='container'>
            <div className="px-40">  
            <div className='inner-mart-offer'>
            <Swiper
                    slidesPerView={3}
                    mousewheel={true}
                    keyboard={true} 
                    pagination={{
                        type: 'fraction',
                        dynamicBullets: true,
                        clickable: true, 
                      }}
                    modules={[Mousewheel, Keyboard, Pagination, Navigation]}
                    navigation={{
                      prevEl: ".prev-button-offer",
                      nextEl: ".next-button-offer",
                    }}
                    // pagination={{
                    //   dynamicBullets: true,
                    //   clickable: true,      
                    // }}
                    spaceBetween={10}
                    breakpoints={{
                        320: {
                        slidesPerView: 1.1,
                        spaceBetween: 10,
                        },
                        768: {
                        slidesPerView: 2.1,
                        spaceBetween: 10,
                        },
                        890: {
                        slidesPerView: 2.3,
                        spaceBetween: 10,
                        },
                        1200: {
                        slidesPerView: 3.1,
                        spaceBetween: 20,
                        },
                    }}
                    className="mart-offer-sec"
                    >
                        <SwiperSlide>
                            <div className="mart-offer-box">
                                <Link href="#" className="mart-offer-item">
                                    <Image alt="" src={martOffer01}></Image>
                                </Link>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="mart-offer-box">
                                <Link href="#" className="mart-offer-item">
                                    <Image alt="" src={martOffer02}></Image>
                                </Link>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="mart-offer-box">
                                <Link href="#" className="mart-offer-item">
                                    <Image alt="" src={martOffer03}></Image>
                                </Link>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="mart-offer-box">
                                <Link href="#" className="mart-offer-item">
                                    <Image alt="" src={martOffer01}></Image>
                                </Link>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="mart-offer-box">
                                <Link href="#" className="mart-offer-item">
                                    <Image alt="" src={martOffer02}></Image>
                                </Link>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="mart-offer-box">
                                <Link href="#" className="mart-offer-item">
                                    <Image alt="" src={martOffer03}></Image>
                                </Link>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                    
                    <button className="prev-button-offer d-flex align-items-center justify-content-center" aria-label="Previous">
                        <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M8.74023 16.6582L2.22793 10.1459C1.45884 9.37682 1.45884 8.11831 2.22793 7.34922L8.74023 0.836914" stroke="#292D32" strokeWidth="1.45163" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </button>
                    <button className="next-button-offer d-flex align-items-center justify-content-center" aria-label="Next">
                        <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg"> <path d="M1.51709 16.6582L8.02939 10.1459C8.79848 9.37682 8.79848 8.11831 8.02939 7.34922L1.51709 0.836914" stroke="#292D32" strokeWidth="1.45163" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/></svg>
                    </button>
                </div>
            </div>
        </div>
    </div>
  )
}

export default MartOffer