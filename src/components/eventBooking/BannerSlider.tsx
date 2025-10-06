"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import EventsImg from "../../../public/images/events-img-banner-01.png"

import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS if not already loaded


const BannerSlider = () => {
  return (
    <div className="events-home-banner-sec navigation-needed mt-4">
        <Swiper
          slidesPerView={1.9}
          spaceBetween={16}
          navigation={{
            prevEl: ".outer-prev-button",
            nextEl: ".outer-next-button",
          }}
          pagination={{
            dynamicBullets: true,
            clickable: true,     
          }}
          breakpoints={{
            300: { slidesPerView: 1.1, spaceBetween: 10 },
            767: { slidesPerView: 1.3 },
            1024: { slidesPerView: 1.9 },
          }}
          modules={[Pagination, Navigation]}
          className="banner-slider"
        >
          <SwiperSlide>
            <div className='card-offer'>
                <Image src={EventsImg} alt=""></Image>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Image src={EventsImg} alt=""></Image>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Image src={EventsImg} alt=""></Image>
            </div>
          </SwiperSlide>
        </Swiper>
    </div>
  )
}

export default BannerSlider