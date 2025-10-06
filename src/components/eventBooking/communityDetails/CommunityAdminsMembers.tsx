"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";

import Orgnaigation01 from "../../../../public/images/event-top-orgnaigation01.png"
import Orgnaigation03 from "../../../../public/images/event-top-orgnaigation03.png"
import Orgnaigation04 from "../../../../public/images/event-top-orgnaigation04.png"
import Orgnaigation05 from "../../../../public/images/event-top-orgnaigation05.png"
import Orgnaigation06 from "../../../../public/images/event-top-orgnaigation06.png"
import Link from "next/link";


const CommunityAdminsMembers = () => {
  return (
    <div className='top-organizers-sec admins-community p-24 mb-4'>
        <div className="heading-head mb-4">
            <h6 className="m-0">Community Admins</h6>
        </div>
        <Swiper
          slidesPerView={6.4}
          spaceBetween={16}
          breakpoints={{
            300: { slidesPerView: 1.6, spaceBetween: 8 },
            767: { slidesPerView: 3.6 },
            1024: { slidesPerView: 4.6 },
            1200: { slidesPerView: 6.4 },
          }}
          modules={[Pagination, Navigation]}
          className="upcoming-slider"
        >
         
          <SwiperSlide>
            <div className='box-card organizers-card'>
                <div className="card-box-items organizers-box">
                    <div className="imgbox">
                        <Image src={Orgnaigation03} alt=""></Image>
                    </div>
                    <div className="textbox">
                        <h6>Shatta Wale</h6>
                        <p>Admin</p>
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
                        <p>Co-Ordinator</p>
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
                        <p>Co-Ordinator</p>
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
                        <p>Co-Ordinator</p>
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
                        <p>Co-Ordinator</p>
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
                        <p>Co-Ordinator</p>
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
                        <p>Co-Ordinator</p>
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
                        <p>Co-Ordinator</p>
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
                        <p>Co-Ordinator</p>
                        <Link href="" className="btn btn-follow">Follow</Link>
                    </div>
                </div>
            </div>
          </SwiperSlide>
        </Swiper>
    </div>
  );
};

export default CommunityAdminsMembers;
