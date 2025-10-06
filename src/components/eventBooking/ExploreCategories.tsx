"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import EventsCat01 from "../../../public/images/events-cat-01.png"
import EventsCat02 from "../../../public/images/events-cat-02.png"
import EventsCat03 from "../../../public/images/events-cat-03.png"
import EventsCat04 from "../../../public/images/events-cat-04.png"
import EventsCat05 from "../../../public/images/events-cat-05.png"
import EventsCat06 from "../../../public/images/events-cat-06.png"
import EventsCat07 from "../../../public/images/events-cat-07.png"
import EventsCat08 from "../../../public/images/events-cat-08.png"
import EventsCat09 from "../../../public/images/events-cat-09.png"
import EventsCat10 from "../../../public/images/events-cat-10.png"
import EventsCat11 from "../../../public/images/events-cat-11.png"
import EventsCat12 from "../../../public/images/events-cat-12.png"

import 'bootstrap/dist/css/bootstrap.min.css'; 
import Link from "next/link";


const ExploreCategories = () => {
  return (
    <div className='explore-categories-sec'>
        <div className="heading-head">
            <h2>Explore Categories</h2>
        </div>
        <Swiper
          slidesPerView={12}
          spaceBetween={16}
          breakpoints={{
            300: { slidesPerView: 3.5, spaceBetween: 0 },
            767: { slidesPerView: 6 },
            1024: { slidesPerView: 8 },
            1200: { slidesPerView: 12 },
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
                    <span className="txet">Music</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat02} alt=""></Image>
                    </span>
                    <span className="txet">Business</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat03} alt=""></Image>
                    </span>
                    <span className="txet">Comedy</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat04} alt=""></Image>
                    </span>
                    <span className="txet">Theater</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat05} alt=""></Image>
                    </span>
                    <span className="txet">Dance</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat06} alt=""></Image>
                    </span>
                    <span className="txet">Meetup</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat07} alt=""></Image>
                    </span>
                    <span className="txet">Night Owl</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat08} alt=""></Image>
                    </span>
                    <span className="txet">Pets</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat09} alt=""></Image>
                    </span>
                    <span className="txet">Party</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat10} alt=""></Image>
                    </span>
                    <span className="txet">Sports</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat11} alt=""></Image>
                    </span>
                    <span className="txet">Carnival</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat12} alt=""></Image>
                    </span>
                    <span className="txet">Circus & Fest</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat01} alt=""></Image>
                    </span>
                    <span className="txet">Music</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-cat-item" href="">
                    <span className="ex-icons-img">
                        <Image src={EventsCat03} alt=""></Image>
                    </span>
                    <span className="txet">Business</span>
                </Link>
            </div>
          </SwiperSlide>
        </Swiper>
    </div>
  )
}

export default ExploreCategories