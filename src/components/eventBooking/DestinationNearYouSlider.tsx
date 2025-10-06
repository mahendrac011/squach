"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import Link from "next/link";
import EventsDestination01 from "../../../public/images/events-destination-01.png"
import EventsDestination02 from "../../../public/images/events-destination-02.png"
import EventsDestination03 from "../../../public/images/events-destination-03.png"
import EventsDestination04 from "../../../public/images/events-destination-04.png"

const DestinationNearYouSlider = () => {
  return (
    <div className='distination-you'>
         <div className="heading-head">
            <h2>Top Destination Near You</h2>
        </div>
        <Swiper
          slidesPerView={4.6}
          spaceBetween={24}
          breakpoints={{
            300: { slidesPerView: 1.6, spaceBetween: 10 },
            767: { slidesPerView: 3.2 },
            1024: { slidesPerView: 4.6 },
          }}
          modules={[Pagination, Navigation]}
          className="list-item-slider"
        >
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-destination-item" href="">
                    <span className="destination-icons-img">
                        <Image src={EventsDestination01} alt=""></Image>
                    </span>
                    <span className="txet">Accra</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-destination-item" href="">
                    <span className="destination-icons-img">
                        <Image src={EventsDestination02} alt=""></Image>
                    </span>
                    <span className="txet">Kumasi</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-destination-item" href="">
                    <span className="destination-icons-img">
                        <Image src={EventsDestination03} alt=""></Image>
                    </span>
                    <span className="txet">Cape Coast</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-destination-item" href="">
                    <span className="destination-icons-img">
                        <Image src={EventsDestination04} alt=""></Image>
                    </span>
                    <span className="txet">Ada Foah / Ada</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-destination-item" href="">
                    <span className="destination-icons-img">
                        <Image src={EventsDestination02} alt=""></Image>
                    </span>
                    <span className="txet">Aburi</span>
                </Link>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer'>
                <Link className="position-relative list-destination-item" href="">
                    <span className="destination-icons-img">
                        <Image src={EventsDestination01} alt=""></Image>
                    </span>
                    <span className="txet">Accra</span>
                </Link>
            </div>
          </SwiperSlide>
        </Swiper>
    </div>
  )
}

export default DestinationNearYouSlider