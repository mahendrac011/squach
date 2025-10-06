"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination } from "swiper/modules";
import UpcomingImg01 from "../../../../public/images/recmonded-box-slide-01.png";
import UpcomingImg02 from "../../../../public/images/recmonded-box-slide-02.png";
import 'bootstrap/dist/css/bootstrap.min.css';
import Link from "next/link";
import EventsHot from "../../../../public/images/Events-Hot.png"
import FeatureIcons from "../../../../public/images/feature-icons.png"

const TopRatedServiceProviders = () => {
  return (
    <div className='upcoming-events-sec'>
        <div className="heading-head d-flex align-items-center gap-2 justify-content-between mb-3 p-16 ps-0 pb-0 pt-0">
            <div className='heading-events-head'>
<h2 className="m-0 p-0">Top Rated Service Providers</h2>
            </div>
            
        </div>
        <div className="pe-0">
        <Swiper
          slidesPerView={2.3}
          spaceBetween={16}
          pagination={{
            clickable: true, 
            el: ".custom-pagination1", 
          }}
          modules={[Pagination]}
          breakpoints={{
            300: { slidesPerView: 1.1, spaceBetween: 8 },
            767: { slidesPerView: 2.6 },
            1024: { slidesPerView: 2.8 },
            1200: { slidesPerView: 4.3 },
          }} 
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
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.8223 2.79443C12.5206 2.79463 13.9023 4.1787 13.9023 5.89404C13.9023 6.60135 13.7886 7.25357 13.5928 7.85889V7.86182C13.1229 9.34891 12.1575 10.5529 11.1094 11.4536C10.0593 12.356 8.9517 12.9313 8.24316 13.1724L8.23828 13.1743C8.19433 13.1898 8.10637 13.2056 7.99609 13.2056C7.88619 13.2055 7.79887 13.1897 7.75488 13.1743L7.74902 13.1724C7.0405 12.9312 5.93352 12.3557 4.88379 11.4536C3.8357 10.5529 2.87031 9.34891 2.40039 7.86182L2.39941 7.85889C2.20361 7.25362 2.09086 6.60128 2.09082 5.89404C2.09082 4.17861 3.47249 2.79449 5.1709 2.79443C6.1716 2.79443 7.06957 3.28085 7.62988 4.02979L7.99609 4.52002L8.36328 4.02979C8.9236 3.28091 9.82161 2.79443 10.8223 2.79443Z" stroke="#262626" stroke-width="0.916364"/></svg>
                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2 className="price-sub">₦360.00/ <sub>Monthly</sub></h2>
                        <h3>Providing Home Repairs Services</h3>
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
                        <div className="hot-box d-flex align-items-center justify-content-end gap-2">
                            <Link href="" className="right-img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.8223 2.79443C12.5206 2.79463 13.9023 4.1787 13.9023 5.89404C13.9023 6.60135 13.7886 7.25357 13.5928 7.85889V7.86182C13.1229 9.34891 12.1575 10.5529 11.1094 11.4536C10.0593 12.356 8.9517 12.9313 8.24316 13.1724L8.23828 13.1743C8.19433 13.1898 8.10637 13.2056 7.99609 13.2056C7.88619 13.2055 7.79887 13.1897 7.75488 13.1743L7.74902 13.1724C7.0405 12.9312 5.93352 12.3557 4.88379 11.4536C3.8357 10.5529 2.87031 9.34891 2.40039 7.86182L2.39941 7.85889C2.20361 7.25362 2.09086 6.60128 2.09082 5.89404C2.09082 4.17861 3.47249 2.79449 5.1709 2.79443C6.1716 2.79443 7.06957 3.28085 7.62988 4.02979L7.99609 4.52002L8.36328 4.02979C8.9236 3.28091 9.82161 2.79443 10.8223 2.79443Z" stroke="#262626" stroke-width="0.916364"/></svg>
                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2 className="price-sub">₦360.00/ <sub>Monthly</sub></h2>
                        <h3>Providing Home Repairs Services</h3>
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
                        <div className="hot-box d-flex align-items-center justify-content-end gap-2">
                            <Link href="" className="right-img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.8223 2.79443C12.5206 2.79463 13.9023 4.1787 13.9023 5.89404C13.9023 6.60135 13.7886 7.25357 13.5928 7.85889V7.86182C13.1229 9.34891 12.1575 10.5529 11.1094 11.4536C10.0593 12.356 8.9517 12.9313 8.24316 13.1724L8.23828 13.1743C8.19433 13.1898 8.10637 13.2056 7.99609 13.2056C7.88619 13.2055 7.79887 13.1897 7.75488 13.1743L7.74902 13.1724C7.0405 12.9312 5.93352 12.3557 4.88379 11.4536C3.8357 10.5529 2.87031 9.34891 2.40039 7.86182L2.39941 7.85889C2.20361 7.25362 2.09086 6.60128 2.09082 5.89404C2.09082 4.17861 3.47249 2.79449 5.1709 2.79443C6.1716 2.79443 7.06957 3.28085 7.62988 4.02979L7.99609 4.52002L8.36328 4.02979C8.9236 3.28091 9.82161 2.79443 10.8223 2.79443Z" stroke="#262626" stroke-width="0.916364"/></svg>
                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2 className="price-sub">₦360.00/ <sub>Monthly</sub></h2>
                        <h3>Providing Home Repairs Services</h3>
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
                        <div className="hot-box d-flex align-items-center justify-content-end gap-2">
                            <Link href="" className="right-img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.8223 2.79443C12.5206 2.79463 13.9023 4.1787 13.9023 5.89404C13.9023 6.60135 13.7886 7.25357 13.5928 7.85889V7.86182C13.1229 9.34891 12.1575 10.5529 11.1094 11.4536C10.0593 12.356 8.9517 12.9313 8.24316 13.1724L8.23828 13.1743C8.19433 13.1898 8.10637 13.2056 7.99609 13.2056C7.88619 13.2055 7.79887 13.1897 7.75488 13.1743L7.74902 13.1724C7.0405 12.9312 5.93352 12.3557 4.88379 11.4536C3.8357 10.5529 2.87031 9.34891 2.40039 7.86182L2.39941 7.85889C2.20361 7.25362 2.09086 6.60128 2.09082 5.89404C2.09082 4.17861 3.47249 2.79449 5.1709 2.79443C6.1716 2.79443 7.06957 3.28085 7.62988 4.02979L7.99609 4.52002L8.36328 4.02979C8.9236 3.28091 9.82161 2.79443 10.8223 2.79443Z" stroke="#262626" stroke-width="0.916364"/></svg>
                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2 className="price-sub">₦360.00/ <sub>Monthly</sub></h2>
                        <h3>Providing Home Repairs Services</h3>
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
                        <div className="hot-box d-flex align-items-center justify-content-end gap-2">
                            <Link href="" className="right-img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.8223 2.79443C12.5206 2.79463 13.9023 4.1787 13.9023 5.89404C13.9023 6.60135 13.7886 7.25357 13.5928 7.85889V7.86182C13.1229 9.34891 12.1575 10.5529 11.1094 11.4536C10.0593 12.356 8.9517 12.9313 8.24316 13.1724L8.23828 13.1743C8.19433 13.1898 8.10637 13.2056 7.99609 13.2056C7.88619 13.2055 7.79887 13.1897 7.75488 13.1743L7.74902 13.1724C7.0405 12.9312 5.93352 12.3557 4.88379 11.4536C3.8357 10.5529 2.87031 9.34891 2.40039 7.86182L2.39941 7.85889C2.20361 7.25362 2.09086 6.60128 2.09082 5.89404C2.09082 4.17861 3.47249 2.79449 5.1709 2.79443C6.1716 2.79443 7.06957 3.28085 7.62988 4.02979L7.99609 4.52002L8.36328 4.02979C8.9236 3.28091 9.82161 2.79443 10.8223 2.79443Z" stroke="#262626" stroke-width="0.916364"/></svg>
                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2 className="price-sub">₦360.00/ <sub>Monthly</sub></h2>
                        <h3>Providing Home Repairs Services</h3>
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
                        <div className="hot-box d-flex align-items-center justify-content-end gap-2">
                            <Link href="" className="right-img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.8223 2.79443C12.5206 2.79463 13.9023 4.1787 13.9023 5.89404C13.9023 6.60135 13.7886 7.25357 13.5928 7.85889V7.86182C13.1229 9.34891 12.1575 10.5529 11.1094 11.4536C10.0593 12.356 8.9517 12.9313 8.24316 13.1724L8.23828 13.1743C8.19433 13.1898 8.10637 13.2056 7.99609 13.2056C7.88619 13.2055 7.79887 13.1897 7.75488 13.1743L7.74902 13.1724C7.0405 12.9312 5.93352 12.3557 4.88379 11.4536C3.8357 10.5529 2.87031 9.34891 2.40039 7.86182L2.39941 7.85889C2.20361 7.25362 2.09086 6.60128 2.09082 5.89404C2.09082 4.17861 3.47249 2.79449 5.1709 2.79443C6.1716 2.79443 7.06957 3.28085 7.62988 4.02979L7.99609 4.52002L8.36328 4.02979C8.9236 3.28091 9.82161 2.79443 10.8223 2.79443Z" stroke="#262626" stroke-width="0.916364"/></svg>
                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2 className="price-sub">₦360.00/ <sub>Monthly</sub></h2>
                        <h3>Providing Home Repairs Services</h3>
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

                <div className="custom-pagination1"></div>
        </Swiper>
        
        </div>
    </div>
  )
}

export default TopRatedServiceProviders