"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";

import Orgnaigation01 from "../../../../public/images/event-top-orgnaigation01.png"
import Orgnaigation02 from "../../../../public/images/event-top-orgnaigation02.png"
import Orgnaigation03 from "../../../../public/images/event-top-orgnaigation03.png"
import Orgnaigation04 from "../../../../public/images/event-top-orgnaigation04.png"
import Orgnaigation05 from "../../../../public/images/event-top-orgnaigation05.png"
import Orgnaigation06 from "../../../../public/images/event-top-orgnaigation06.png"
import Link from "next/link";


const TopOrganizersSlider = () => {
  return (
    <div className='top-organizers-sec'>
        <div className="heading-head">
            <h2>Top Organizers</h2>
        </div>
        <Swiper
          slidesPerView={6.2}
          spaceBetween={16}
          breakpoints={{
            300: { slidesPerView: 2.2, spaceBetween: 8 },
            767: { slidesPerView: 3.6 },
            1024: { slidesPerView: 4.8 },
            1200: { slidesPerView: 6.2 },
          }}
          modules={[Pagination, Navigation]}
          className="upcoming-slider"
        >
          <SwiperSlide>
            <div className='box-card organizers-card'>
                <div className="card-box-items organizers-box">
                    <div className="imgbox">
                        <Image src={Orgnaigation01} alt=""></Image>
                    </div>
                    <div className="textbox">
                        <h6>Yvonne Nelson</h6>
                        <p>Mike, Smith & 15 more mutual followers...</p>
                        <Link href="" className="btn btn-following">Following</Link>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card organizers-card'>
                <div className="card-box-items organizers-box">
                    <div className="imgbox">
                        <Image src={Orgnaigation02} alt=""></Image>
                    </div>
                    <div className="textbox">
                        <h6>Jackie Appiah</h6>
                        <p>Mike, Smith & 15 more mutual followers...</p>
                        <Link href="" className="btn btn-following">Following</Link>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card organizers-card'>
                <div className="card-box-items organizers-box">
                    <div className="imgbox">
                        <Image src={Orgnaigation03} alt=""></Image>
                    </div>
                    <div className="textbox">
                        <h6>Shatta Wale</h6>
                        <p>Mike, Smith & 15 more mutual followers...</p>
                        <Link href="" className="btn btn-follow">Follow</Link>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card organizers-card'>
                <div className="card-box-items organizers-box">
                    <div className="imgbox">
                        <Image src={Orgnaigation04} alt=""></Image>
                    </div>
                    <div className="textbox">
                        <h6>Shatta Wale</h6>
                        <p>Mike, Smith & 15 more mutual followers...</p>
                        <Link href="" className="btn btn-follow">Follow</Link>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card organizers-card'>
                <div className="card-box-items organizers-box">
                    <div className="imgbox">
                        <Image src={Orgnaigation05} alt=""></Image>
                    </div>
                    <div className="textbox">
                        <h6>Shatta Wale</h6>
                        <p>Mike, Smith & 15 more mutual followers...</p>
                        <Link href="" className="btn btn-follow">Follow</Link>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card organizers-card'>
                <div className="card-box-items organizers-box">
                    <div className="imgbox">
                        <Image src={Orgnaigation06} alt=""></Image>
                    </div>
                    <div className="textbox">
                        <h6>Shatta Wale</h6>
                        <p>Mike, Smith & 15 more mutual followers...</p>
                        <Link href="" className="btn btn-follow">Follow</Link>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card organizers-card'>
                <div className="card-box-items organizers-box">
                    <div className="imgbox">
                        <Image src={Orgnaigation01} alt=""></Image>
                    </div>
                    <div className="textbox">
                        <h6>Shatta Wale</h6>
                        <p>Mike, Smith & 15 more mutual followers...</p>
                        <Link href="" className="btn btn-follow">Follow</Link>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card organizers-card'>
                <div className="card-box-items organizers-box">
                    <div className="imgbox">
                        <Image src={Orgnaigation02} alt=""></Image>
                    </div>
                    <div className="textbox">
                        <h6>Shatta Wale</h6>
                        <p>Mike, Smith & 15 more mutual followers...</p>
                        <Link href="" className="btn btn-follow">Follow</Link>
                    </div>
                </div>
            </div>
          </SwiperSlide>
        </Swiper>
    </div>
  )
}

export default TopOrganizersSlider