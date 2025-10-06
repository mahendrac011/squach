"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import Link from "next/link";

import Orgnaigation03 from "../../../../public/images/explore-slider-img.png"


const ExploreNeaighouring = () => {
  return (
    <div className='top-organizers-sec admins-community box-card p-24 mt-4'>
        <div className="heading-head mb-4">
            <h6 className="m-0">Explore Neaighouring</h6>
        </div>
        <Swiper
          slidesPerView={3}
          spaceBetween={16}
          breakpoints={{
            300: { slidesPerView: 1.2, spaceBetween: 8 },
            767: { slidesPerView: 1.8 },
            1200: { slidesPerView: 3 },
          }}
          modules={[Pagination, Navigation]}
          className="upcoming-slider"
        >
         
          <SwiperSlide>
            <div className='box-card Explore-card'>
                <div className="card-box-items">
                    <div className="imgbox">
                        <Image src={Orgnaigation03} alt=""></Image>
                    </div>
                    <div className="textbox">
                        <h6>Arrac Central Resort</h6>
                        <p>A Resort with cozy stay and pool for a perfect stay for summer.</p>
                        <ul className="p-0 m-0 list-unstyled d-flex align-items-center gap-2">
                            <li className="link-align d-flex align-items-center gap-1">
                                <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="6" cy="6.16797" r="6" fill="#DB8AE8"/><path d="M6.57566 3.34078L7.16233 4.51411C7.24233 4.67745 7.45566 4.83411 7.63566 4.86411L8.69899 5.04078C9.37899 5.15411 9.53899 5.64745 9.04899 6.13411L8.22233 6.96078C8.08233 7.10078 8.00566 7.37078 8.04899 7.56411L8.28566 8.58745C8.47233 9.39745 8.04233 9.71078 7.32566 9.28745L6.32899 8.69745C6.14899 8.59078 5.85233 8.59078 5.66899 8.69745L4.67233 9.28745C3.95899 9.71078 3.52566 9.39411 3.71233 8.58745L3.94899 7.56411C3.99233 7.37078 3.91566 7.10078 3.77566 6.96078L2.94899 6.13411C2.46233 5.64745 2.61899 5.15411 3.29899 5.04078L4.36233 4.86411C4.53899 4.83411 4.75233 4.67745 4.83233 4.51411L5.41899 3.34078C5.73899 2.70411 6.25899 2.70411 6.57566 3.34078Z" fill="white"/></svg>
                                <strong>4.2</strong>
                            </li>
                            <li> <span>Open 24/7</span> </li>
                        </ul>
                    </div>
                </div>
            </div>
          </SwiperSlide>
         
          <SwiperSlide>
            <div className='box-card Explore-card'>
                <div className="card-box-items">
                    <div className="imgbox">
                        <Image src={Orgnaigation03} alt=""></Image>
                    </div>
                    <div className="textbox">
                        <h6>Arrac Central Resort</h6>
                        <p>A Resort with cozy stay and pool for a perfect stay for summer.</p>
                        <ul className="p-0 m-0 list-unstyled d-flex align-items-center gap-2">
                            <li className="link-align d-flex align-items-center gap-1">
                                <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="6" cy="6.16797" r="6" fill="#DB8AE8"/><path d="M6.57566 3.34078L7.16233 4.51411C7.24233 4.67745 7.45566 4.83411 7.63566 4.86411L8.69899 5.04078C9.37899 5.15411 9.53899 5.64745 9.04899 6.13411L8.22233 6.96078C8.08233 7.10078 8.00566 7.37078 8.04899 7.56411L8.28566 8.58745C8.47233 9.39745 8.04233 9.71078 7.32566 9.28745L6.32899 8.69745C6.14899 8.59078 5.85233 8.59078 5.66899 8.69745L4.67233 9.28745C3.95899 9.71078 3.52566 9.39411 3.71233 8.58745L3.94899 7.56411C3.99233 7.37078 3.91566 7.10078 3.77566 6.96078L2.94899 6.13411C2.46233 5.64745 2.61899 5.15411 3.29899 5.04078L4.36233 4.86411C4.53899 4.83411 4.75233 4.67745 4.83233 4.51411L5.41899 3.34078C5.73899 2.70411 6.25899 2.70411 6.57566 3.34078Z" fill="white"/></svg>
                                <strong>4.2</strong>
                            </li>
                            <li> <span>Open 24/7</span> </li>
                        </ul>
                    </div>
                </div>
            </div>
          </SwiperSlide>
         
          <SwiperSlide>
            <div className='box-card Explore-card'>
                <div className="card-box-items">
                    <div className="imgbox">
                        <Image src={Orgnaigation03} alt=""></Image>
                    </div>
                    <div className="textbox">
                        <h6>Arrac Central Resort</h6>
                        <p>A Resort with cozy stay and pool for a perfect stay for summer.</p>
                        <ul className="p-0 m-0 list-unstyled d-flex align-items-center gap-2">
                            <li className="link-align d-flex align-items-center gap-1">
                                <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="6" cy="6.16797" r="6" fill="#DB8AE8"/><path d="M6.57566 3.34078L7.16233 4.51411C7.24233 4.67745 7.45566 4.83411 7.63566 4.86411L8.69899 5.04078C9.37899 5.15411 9.53899 5.64745 9.04899 6.13411L8.22233 6.96078C8.08233 7.10078 8.00566 7.37078 8.04899 7.56411L8.28566 8.58745C8.47233 9.39745 8.04233 9.71078 7.32566 9.28745L6.32899 8.69745C6.14899 8.59078 5.85233 8.59078 5.66899 8.69745L4.67233 9.28745C3.95899 9.71078 3.52566 9.39411 3.71233 8.58745L3.94899 7.56411C3.99233 7.37078 3.91566 7.10078 3.77566 6.96078L2.94899 6.13411C2.46233 5.64745 2.61899 5.15411 3.29899 5.04078L4.36233 4.86411C4.53899 4.83411 4.75233 4.67745 4.83233 4.51411L5.41899 3.34078C5.73899 2.70411 6.25899 2.70411 6.57566 3.34078Z" fill="white"/></svg>
                                <strong>4.2</strong>
                            </li>
                            <li> <span>Open 24/7</span> </li>
                        </ul>
                    </div>
                </div>
            </div>
          </SwiperSlide>
         
          <SwiperSlide>
            <div className='box-card Explore-card'>
                <div className="card-box-items">
                    <div className="imgbox">
                        <Image src={Orgnaigation03} alt=""></Image>
                    </div>
                    <div className="textbox">
                        <h6>Arrac Central Resort</h6>
                        <p>A Resort with cozy stay and pool for a perfect stay for summer.</p>
                        <ul className="p-0 m-0 list-unstyled d-flex align-items-center gap-2">
                            <li className="link-align d-flex align-items-center gap-1">
                                <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="6" cy="6.16797" r="6" fill="#DB8AE8"/><path d="M6.57566 3.34078L7.16233 4.51411C7.24233 4.67745 7.45566 4.83411 7.63566 4.86411L8.69899 5.04078C9.37899 5.15411 9.53899 5.64745 9.04899 6.13411L8.22233 6.96078C8.08233 7.10078 8.00566 7.37078 8.04899 7.56411L8.28566 8.58745C8.47233 9.39745 8.04233 9.71078 7.32566 9.28745L6.32899 8.69745C6.14899 8.59078 5.85233 8.59078 5.66899 8.69745L4.67233 9.28745C3.95899 9.71078 3.52566 9.39411 3.71233 8.58745L3.94899 7.56411C3.99233 7.37078 3.91566 7.10078 3.77566 6.96078L2.94899 6.13411C2.46233 5.64745 2.61899 5.15411 3.29899 5.04078L4.36233 4.86411C4.53899 4.83411 4.75233 4.67745 4.83233 4.51411L5.41899 3.34078C5.73899 2.70411 6.25899 2.70411 6.57566 3.34078Z" fill="white"/></svg>
                                <strong>4.2</strong>
                            </li>
                            <li> <span>Open 24/7</span> </li>
                        </ul>
                    </div>
                </div>
            </div>
          </SwiperSlide>

        </Swiper>
    </div>
  )
}

export default ExploreNeaighouring