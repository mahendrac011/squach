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
                    <div className="btn-light-purple">Price</div>
                    <div className="price-rent-house">
                        <sup>₦</sup>2,000/<sub>Hourly</sub>
                   </div>
                   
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