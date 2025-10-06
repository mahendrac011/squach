"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import EventsCat01 from "../../../../public/images/service-img.png"

import 'bootstrap/dist/css/bootstrap.min.css'; 
import Link from "next/link";
import EventHosts from "./EventHosts";
import { Button } from "react-bootstrap";



const DetailsElectronicsLeft = () => {
  return (
    <div className='details-electronics-left-sec'>
        <div className='explore-categories-sec p-0 classify-cate-sec box-card'>
            <div className="card-slider-cate position-relative mb-4">
                <Swiper
                slidesPerView={1}
                spaceBetween={0} 
                pagination={{
                el: ".custom-pagination", // ✅ Custom Pagination Element
                clickable: true,}}
                breakpoints={{
                    300: { slidesPerView: 1, spaceBetween: 0 },
                }}
                modules={[Pagination, Navigation]}
                className="list-item-slider"
                >
                <SwiperSlide>
                    <div className='card-offer rounded-0'>
                        <Link className="position-relative list-cat-item" href="">
                            <span className="ex-icons-img">
                                <Image src={EventsCat01} alt=""></Image>
                            </span>
                        </Link>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='card-offer  rounded-0'>
                        <Link className="position-relative list-cat-item" href="">
                            <span className="ex-icons-img">
                                <Image src={EventsCat01} alt=""></Image>
                            </span>
                        </Link>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='card-offer rounded-0'>
                        <Link className="position-relative list-cat-item" href="">
                            <span className="ex-icons-img">
                                <Image src={EventsCat01} alt=""></Image>
                            </span>
                        </Link>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='card-offer rounded-0'>
                        <Link className="position-relative list-cat-item" href="">
                            <span className="ex-icons-img">
                                <Image src={EventsCat01} alt=""></Image>
                            </span>
                        </Link>
                    </div>
                </SwiperSlide>
                </Swiper>
                <div className="custom-pagination"></div>
            </div>

            <div className="slider-details-bottom d-flex align-items-center justify-content-between gap-2 p-2 px-3">
                <div className="slider-details-left house-for-rent-sec">
                    <div className="btn-light-purple">House For Rent</div>
                    <div className="price-rent-house">
                        <sup>₦</sup>2,000/<sub>Hourly</sub>
                   </div>
                   
                </div>
                <div className="slider-details-right">
                    <Link href="" className="headt-btn p-0 m-0 border-0 ">
                        <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="48" height="48" rx="24" fill="#F6F6F6"/><path d="M28.0597 16.2354C26.2377 16.2354 24.6424 17.0189 23.648 18.3433C22.6536 17.0189 21.0583 16.2354 19.2362 16.2354C17.7858 16.237 16.3953 16.8139 15.3697 17.8395C14.3441 18.865 13.7673 20.2556 13.7656 21.7059C13.7656 27.8824 22.9236 32.8818 23.3136 33.0883C23.4164 33.1436 23.5313 33.1725 23.648 33.1725C23.7647 33.1725 23.8796 33.1436 23.9824 33.0883C24.3724 32.8818 33.5303 27.8824 33.5303 21.7059C33.5287 20.2556 32.9518 18.865 31.9262 17.8395C30.9006 16.8139 29.5101 16.237 28.0597 16.2354ZM23.648 31.6589C22.0368 30.7201 15.1774 26.4433 15.1774 21.7059C15.1788 20.6299 15.6069 19.5983 16.3677 18.8375C17.1286 18.0766 18.1602 17.6485 19.2362 17.6471C20.9524 17.6471 22.3933 18.5612 22.995 20.0295C23.0482 20.1589 23.1387 20.2697 23.2549 20.3476C23.3712 20.4255 23.508 20.4671 23.648 20.4671C23.7879 20.4671 23.9247 20.4255 24.041 20.3476C24.1573 20.2697 24.2477 20.1589 24.3009 20.0295C24.9027 18.5586 26.3436 17.6471 28.0597 17.6471C29.1358 17.6485 30.1673 18.0766 30.9282 18.8375C31.6891 19.5983 32.1172 20.6299 32.1186 21.7059C32.1186 26.4362 25.2574 30.7192 23.648 31.6589Z" fill="#3D3D3D"/></svg>
                    </Link>
                </div>
            </div>
        </div>
        <div className="ven">
            <EventHosts />
        </div>
    </div>
  )
}

export default DetailsElectronicsLeft