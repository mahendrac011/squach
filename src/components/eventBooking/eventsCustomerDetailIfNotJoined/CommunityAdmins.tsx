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
import { Button } from "react-bootstrap";
import { useState } from "react";
import CelebrityOverviewScreenModal from "./CelebrityOverviewScreenModal";


const CommunityAdmins = () => {
        const [showCelebrity, setShowCelebrity] = useState(false);
        
        const handleCelebrity = () => {
            setShowCelebrity(true);
        };
        
        const handleCloseAll = () => {
            setShowCelebrity(false);
        };

  return (
    <div className='top-organizers-sec admins-community box-card p-24'>
        <div className="heading-head mb-4">
            <h6 className="m-0">On Spotlight</h6>
        </div>
        <Swiper
          slidesPerView={3.4}
          spaceBetween={16}
          breakpoints={{
            300: { slidesPerView: 1.8, spaceBetween: 8 },
            480: { slidesPerView: 2.8 },
            640: { slidesPerView: 4.2 },
            767: { slidesPerView: 1.8 },
            1024: { slidesPerView: 2.6 },
            1200: { slidesPerView: 3.4 },
          }}
          modules={[Pagination, Navigation]}
          className="upcoming-slider"
        >
         
          <SwiperSlide>
            <div className='box-card organizers-card'>
                <div className="card-box-items organizers-box">
                    <div className="imgbox">
                        <Button type="button" className="p-0 m-0 bg-transparent border-0" onClick={handleCelebrity}>
                            <Image src={Orgnaigation03} alt=""></Image>
                        </Button>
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
                        <Button type="button" className="p-0 m-0 bg-transparent border-0" onClick={handleCelebrity}>
                            <Image src={Orgnaigation04} alt=""></Image>
                        </Button>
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
                        <Button type="button" className="p-0 m-0 bg-transparent border-0" onClick={handleCelebrity}>
                            <Image src={Orgnaigation05} alt=""></Image>
                        </Button>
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
                        <Button type="button" className="p-0 m-0 bg-transparent border-0" onClick={handleCelebrity}>
                            <Image src={Orgnaigation06} alt=""></Image>
                        </Button>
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
                        <Button type="button" className="p-0 m-0 bg-transparent border-0" onClick={handleCelebrity}>
                            <Image src={Orgnaigation01} alt=""></Image>
                        </Button>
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
                        <Button type="button" className="p-0 m-0 bg-transparent border-0" onClick={handleCelebrity}>
                            <Image src={Orgnaigation02} alt=""></Image>
                        </Button>
                    </div>
                    <div className="textbox">
                        <h6>Shatta Wale</h6>
                        <p>Admin</p>
                        <Link href="" className="btn btn-follow">Follow</Link>
                    </div>
                </div>
            </div>
          </SwiperSlide>
        </Swiper>
        <CelebrityOverviewScreenModal show={showCelebrity} handleClose={handleCloseAll} />
    </div>
  );
};

export default CommunityAdmins;
