"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import UpcomingImg01 from "../../../public/images/classifyCat-01.png";
import UpcomingImg02 from "../../../public/images/classifyCat-02.png";
import UpcomingImg03 from "../../../public/images/classifyCat-03.png";
import EventsHot from "../../../public/images/Events-Hot.png"
import FeatureIcons from "../../../public/images/feature-icons.png"
import 'bootstrap/dist/css/bootstrap.min.css';
import Link from "next/link";


const RecommendedForYou = () => {
  return (
    <div className='upcoming-events-sec mt-3'>
        <div className="heading-head d-flex align-items-center gap-2 justify-content-between mb-3 px-40">
            <h2 className="m-0 p-0">Recommended For You</h2>
            <Link href="" className="text-see text-btn text-decoration-none link">See All</Link>
        </div>
        <div className="px-40 pe-0">
        <Swiper
          slidesPerView={3.4}
          spaceBetween={16}
          breakpoints={{
            300: { slidesPerView: 1.1, spaceBetween: 8 },
            767: { slidesPerView: 1.6 },
            1024: { slidesPerView: 2.8 },
            1200: { slidesPerView: 3.4 },
          }}
          modules={[Pagination, Navigation]}
          className="Recently-viewed"
        >
          <SwiperSlide>
            <div className='box-card'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg01} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                            <Link href="" className="left-img">
                                <Image src={EventsHot} alt=""></Image>
                            </Link>
                            <Link href="" className="right-img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940"/></svg>
                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2>₦360.00</h2>
                        <h3>Apple iPad Air 128 GB</h3>
                        <ul className="text-para p-0 m-0 list-unstyled d-flex align-items-center justify-content-between gap-3">
                            <li>Lagos, Nigeria</li>
                            <li>0.2 km away</li>
                        </ul>
                        <ul className="d-flex align-items-center justify-content-between text-item-bottom-box list-unstyled">
                            <li>
                                <span className="verified-box d-flex align-items-center gap-1">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A"/><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    Verified
                                </span>
                            </li>
                            <li>
                                <span className="day-to-go text-center d-block">5 Days Ago</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg02} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                            <Link href="" className="left-img">
                                <Image src={EventsHot} alt=""></Image>
                            </Link>
                            <Link href="" className="right-img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940"/></svg>
                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2>₦360.00</h2>
                        <h3>Toyota Land Cruiser V8 – Powerful & Reliable SUV for Sell</h3>
                        <ul className="text-para p-0 m-0 list-unstyled d-flex align-items-center justify-content-between gap-3">
                            <li>Lagos, Nigeria</li>
                            <li>0.2 km away</li>
                        </ul>
                        <ul className="d-flex align-items-center justify-content-between text-item-bottom-box list-unstyled">
                            <li>
                                <span className="verified-box d-flex align-items-center gap-1">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A"/><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    Verified
                                </span>
                            </li>
                            <li>
                                <span className="day-to-go text-center d-block">5 Days Ago</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg03} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                            <Link href="" className="left-img">
                                <Image src={FeatureIcons} alt=""></Image>
                            </Link>
                            <Link href="" className="right-img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940"/></svg>
                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2>₦360.00</h2>
                        <h3>Apple iPad Air 128 GB</h3>
                        <ul className="text-para p-0 m-0 list-unstyled d-flex align-items-center justify-content-between gap-3">
                            <li>Lagos, Nigeria</li>
                            <li>0.2 km away</li>
                        </ul>
                        <ul className="d-flex align-items-center justify-content-between text-item-bottom-box list-unstyled">
                            <li>
                                <span className="verified-box d-flex align-items-center gap-1">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A"/><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    Verified
                                </span>
                            </li>
                            <li>
                                <span className="day-to-go text-center d-block">5 Days Ago</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg01} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                            <Link href="" className="left-img">
                                <Image src={EventsHot} alt=""></Image>
                            </Link>
                            <Link href="" className="right-img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940"/></svg>
                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2>₦360.00</h2>
                        <h3>Apple iPad Air 128 GB</h3>
                        <ul className="text-para p-0 m-0 list-unstyled d-flex align-items-center justify-content-between gap-3">
                            <li>Lagos, Nigeria</li>
                            <li>0.2 km away</li>
                        </ul>
                        <ul className="d-flex align-items-center justify-content-between text-item-bottom-box list-unstyled">
                            <li>
                                <span className="verified-box d-flex align-items-center gap-1">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A"/><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    Verified
                                </span>
                            </li>
                            <li>
                                <span className="day-to-go text-center d-block">5 Days Ago</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
          </SwiperSlide>

        </Swiper>
        </div>
    </div>
  )
}

export default RecommendedForYou