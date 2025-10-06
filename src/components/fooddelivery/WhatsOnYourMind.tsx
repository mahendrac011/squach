"use client";
import Image from "next/image";
import Link from "next/link";

import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';

import SimpleBar from "simplebar-react";
import "simplebar-react/dist/simplebar.min.css"

import Dropdown from 'react-bootstrap/Dropdown';

import { Swiper, SwiperSlide } from 'swiper/react';
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/pagination';
import "swiper/css/navigation";
import { Grid, Navigation } from 'swiper/modules';

import ImageFood1 from "../../../public/images/food-img-1.png";
import ImageFood2 from "../../../public/images/food-img-2.png";
import ImageFood3 from "../../../public/images/food-img-3.png";
import ImageFood4 from "../../../public/images/food-img-4.png";
import ImageFood5 from "../../../public/images/food-img-5.png";
import ImageFood6 from "../../../public/images/food-img-6.png";
import ImageFood7 from "../../../public/images/food-img-7.png";
import ImageFood8 from "../../../public/images/food-img-8.png";
import ImageFood9 from "../../../public/images/food-img-9.png";
import ImageFood10 from "../../../public/images/food-img-10.png";
import ImageFood11 from "../../../public/images/food-img-11.png";
import ImageFood12 from "../../../public/images/food-img-12.png";
import ImageFood13 from "../../../public/images/food-img-13.png";
import ImageFood14 from "../../../public/images/food-img-14.png";
import ImageFood15 from "../../../public/images/food-img-15.png";
import ImageFood16 from "../../../public/images/food-img-16.png";

const WhatsOnYourMind = () => {
    return (
        <div className='sec-whats-on-your-mind sec-gap'>
            <div className='block-header'>
                <div className='d-flex align-items-center'>
                    <div className="me-auto">
                        <h2 className='heading02 m-0'>Hi There, what’s on your mind?</h2>
                    </div>
                </div>
            </div>

            <div className="swiper-food-container">
            <Swiper
              slidesPerView={8}
              grid={{
                rows: 2,
                fill: 'row',
              }}
              spaceBetween={30}
              pagination={{
                clickable: true,
              }}
              navigation={{
                prevEl: ".prev-button",
                nextEl: ".next-button",
              }}
              breakpoints={{
                300: {
                  slidesPerView: 3,
                  grid: {
                    rows: 2,
                    fill: 'row',
                  },
                },
                768: {
                  slidesPerView: 4,
                  grid: {
                    rows: 2,
                    fill: 'row',
                  },
                },
                1024: {
                  slidesPerView: 6,
                  grid: {
                    rows: 2,
                    fill: 'row',
                  },
                },
                1280: {
                  slidesPerView: 7,
                  grid: {
                    rows: 2,
                    fill: 'row',
                  },
                },
              }}

              modules={[Grid, Navigation]}
              className="slider-best-food"
            >
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood1} alt="" />
                  </div>
                  <p>Pizza</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood2} alt="" />
                  </div>
                  <p>Shake</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood3} alt="" />
                  </div>
                  <p>Biryani</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood4} alt="" />
                  </div>
                  <p>Rolls</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood5} alt="" />
                  </div>
                  <p>Pasta</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood6} alt="" />
                  </div>
                  <p>Burger</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood7} alt="" />
                  </div>
                  <p>Salad</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood8} alt="" />
                  </div>
                  <p>BBQ</p>
                </Link>
              </SwiperSlide>

              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood9} alt="" />
                  </div>
                  <p>See Food</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood10} alt="" />
                  </div>
                  <p>Lamb</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood11} alt="" />
                  </div>
                  <p>Dessert</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood12} alt="" />
                  </div>
                  <p>Ice-cream</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood13} alt="" />
                  </div>
                  <p>Cake</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood14} alt="" />
                  </div>
                  <p>Pie</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood15} alt="" />
                  </div>
                  <p>Cake</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood16} alt="" />
                  </div>
                  <p>pastry</p>
                </Link>
              </SwiperSlide>

              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood1} alt="" />
                  </div>
                  <p>Pizza</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood2} alt="" />
                  </div>
                  <p>Shake</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood3} alt="" />
                  </div>
                  <p>Biryani</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood4} alt="" />
                  </div>
                  <p>Rolls</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood5} alt="" />
                  </div>
                  <p>Pasta</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood6} alt="" />
                  </div>
                  <p>Burger</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood7} alt="" />
                  </div>
                  <p>Salad</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood8} alt="" />
                  </div>
                  <p>BBQ</p>
                </Link>
              </SwiperSlide>

            </Swiper>
           
          </div>
        </div>
    )
}

export default WhatsOnYourMind
