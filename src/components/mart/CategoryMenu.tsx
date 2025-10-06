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


import Category01 from '../../../public/images/category-01.png'
import Category02 from '../../../public/images/category-02.png'
import Category03 from '../../../public/images/category-03.png'
import Category04 from '../../../public/images/category-04.png'
import Category05 from '../../../public/images/category-05.png'
import Category06 from '../../../public/images/category-06.png'
import Category07 from '../../../public/images/category-07.png'
import Category08 from '../../../public/images/category-08.png'
import Link from "next/link";



const CategoryMenu = () => {
  return (
    <div className='categoryMenuSec'>
      <div className='container'>
        <div className='inner-categoryMenu px-40'>
        <Swiper
              slidesPerView={4.5}
              mousewheel={true}
              keyboard={true}
              modules={[Mousewheel, Keyboard, Navigation]}
              navigation={{
                prevEl: ".prev-button-1",
                nextEl: ".next-button-1",
              }}
              spaceBetween={10}
              breakpoints={{
                320: {
                  slidesPerView: 3.5,
                  spaceBetween: 5,
                },
                768: {
                  slidesPerView: 5,
                  spaceBetween: 10,
                },
                890: {
                  slidesPerView: 6,
                  spaceBetween: 10,
                },
                1200: {
                  slidesPerView: 8,
                  spaceBetween: 10,
                },
              }}
              className="slider-filter-sec"
            >
              <SwiperSlide>
                <button className="category-box active-btn">
                  <Link className="category-item" href="" >
                    <div className="img-box">
                      <Image src={Category01} alt="" />
                    </div>
                    <div className="text-box">
                      All
                    </div>
                  </Link>
                </button>
              </SwiperSlide>
              <SwiperSlide>
                <button className="category-box">
                  <Link className="category-item" href="" >
                    <div className="img-box">
                      <Image src={Category02} alt="" />
                    </div>
                    <div className="text-box">
                      Gifting
                    </div>
                  </Link>
                </button>
              </SwiperSlide>
              <SwiperSlide>
                <button className="category-box">
                  <Link className="category-item" href="" >
                    <div className="img-box">
                      <Image src={Category03} alt="" />
                    </div>
                    <div className="text-box">
                      Fresh
                    </div>
                  </Link>
                </button>
              </SwiperSlide>
              <SwiperSlide>
                <button className="category-box">
                  <Link className="category-item" href="" >
                    <div className="img-box">
                      <Image src={Category04} alt="" />
                    </div>
                    <div className="text-box">
                      Grocery
                    </div>
                  </Link>
                </button>
              </SwiperSlide>
              <SwiperSlide>
                <button className="category-box">
                  <Link className="category-item" href="" >
                    <div className="img-box">
                      <Image src={Category05} alt="" />
                    </div>
                    <div className="text-box">
                      Electronics
                    </div>
                  </Link>
                </button>
              </SwiperSlide>
              <SwiperSlide>
                <button className="category-box">
                  <Link className="category-item" href="" >
                    <div className="img-box">
                      <Image src={Category06} alt="" />
                    </div>
                    <div className="text-box">
                      Beauty
                    </div>
                  </Link>
                </button>
              </SwiperSlide>
              <SwiperSlide>
                <button className="category-box">
                  <Link className="category-item" href="" >
                    <div className="img-box">
                      <Image src={Category07} alt="" />
                    </div>
                    <div className="text-box">
                      Home
                    </div>
                  </Link>
                </button>
              </SwiperSlide>
              <SwiperSlide>
                <button className="category-box">
                  <Link className="category-item" href="" >
                    <div className="img-box">
                      <Image src={Category08} alt="" />
                    </div>
                    <div className="text-box">
                      Kids
                    </div>
                  </Link>
                </button>
              </SwiperSlide>
            </Swiper>
        </div>
      </div>
    </div>
  )
}

export default CategoryMenu