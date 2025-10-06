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

import ImageOffer from '../../../public/images/big-offer-image.jpg'


const BigOffer = () => {
  return (
    <div className='big-offer-sec sec-gap'>
        <div className='container'>
            <div className='inner-big-offer-sec  px-40'>
            <Swiper
              slidesPerView={3}
              mousewheel={true}
              keyboard={true}
              modules={[Mousewheel, Keyboard, Pagination]}
              pagination={{
                dynamicBullets: true,
                clickable: true,      
              }}
            //   navigation={{
            //     prevEl: ".prev-button-1",
            //     nextEl: ".next-button-1",
            //   }}
              spaceBetween={10}
              breakpoints={{
                320: {
                  slidesPerView: 1,
                  spaceBetween: 5,
                },
                768: {
                  slidesPerView: 2,
                  spaceBetween: 10,
                },
                890: {
                  slidesPerView: 2,
                  spaceBetween: 10,
                },
                1200: {
                  slidesPerView: 3,
                  spaceBetween: 20,
                },
              }}
              className="big-offer-sec"
            >
              <SwiperSlide>
                <div className="big-offer-box">
                  <Image src={ImageOffer} className="w-100"   alt=""></Image>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="big-offer-box">
                  <Image src={ImageOffer} className="w-100"   alt=""></Image>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="big-offer-box">
                  <Image src={ImageOffer} className="w-100"   alt=""></Image>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="big-offer-box">
                  <Image src={ImageOffer} className="w-100"   alt=""></Image>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="big-offer-box">
                  <Image src={ImageOffer} className="w-100"   alt=""></Image>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="big-offer-box">
                  <Image src={ImageOffer} className="w-100"   alt=""></Image>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="big-offer-box">
                  <Image src={ImageOffer} className="w-100"   alt=""></Image>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="big-offer-box">
                  <Image src={ImageOffer} className="w-100"   alt=""></Image>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="big-offer-box">
                  <Image src={ImageOffer} className="w-100"   alt=""></Image>
                </div>
              </SwiperSlide>
              <SwiperSlide>
                <div className="big-offer-box">
                  <Image src={ImageOffer} className="w-100"   alt=""></Image>
                </div>
              </SwiperSlide>
              
              </Swiper>
            </div>
        </div>
    </div>
  )
}

export default BigOffer