"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import EventsCat01 from "../../../public/images/classify-cat-01.png"
import EventsCat02 from "../../../public/images/classify-cat-02.png"
import EventsCat03 from "../../../public/images/classify-cat-03.png"
import EventsCat04 from "../../../public/images/classify-cat-04.png"
import EventsCat05 from "../../../public/images/classify-cat-05.png"
import EventsCat06 from "../../../public/images/classify-cat-06.png"
import EventsCat07 from "../../../public/images/classify-cat-07.png"
import EventsCat08 from "../../../public/images/classify-cat-08.png"
import EventsCat09 from "../../../public/images/classify-cat-09.png"

import 'bootstrap/dist/css/bootstrap.min.css'; 
import Link from "next/link";


const ExploreCategories = () => {
  return (
    <div className='explore-categories-sec classify-cate-sec'>
        <div className="heading-head d-flex align-items-center gap-2 justify-content-between mb-4">
            <h2 className="m-0 p-0">Categories</h2>
            <Link href="" className="text-see text-btn text-decoration-none link">See All</Link>
        </div>
        <Swiper
          slidesPerView={9}
          spaceBetween={8}
          breakpoints={{
            300: { slidesPerView: 3.5, spaceBetween: 0 },
            767: { slidesPerView: 6 },
            1024: { slidesPerView: 7 },
            1200: { slidesPerView: 9 },
          }}
          modules={[Pagination, Navigation]}
          className="list-item-slider"
        >
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat01} alt=""></Image>
                    </span>
                    <span className="txet">Vehicles</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat02} alt=""></Image>
                    </span>
                    <span className="txet">Job</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat03} alt=""></Image>
                    </span>
                    <span className="txet">Electronic</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat04} alt=""></Image>
                    </span>
                    <span className="txet">Home & Garden</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat05} alt=""></Image>
                    </span>
                    <span className="txet">Community</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat06} alt=""></Image>
                    </span>
                    <span className="txet">Real Estate</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat07} alt=""></Image>
                    </span>
                    <span className="txet">Services</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat08} alt=""></Image>
                    </span>
                    <span className="txet">Fashion</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat09} alt=""></Image>
                    </span>
                    <span className="txet">Pets</span>
                </Link>
            </div>
          </SwiperSlide>
        </Swiper>
    </div>
  )
}

export default ExploreCategories