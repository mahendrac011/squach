"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";

import Orgnaigation03 from "../../../../public/images/event-top-orgnaigation03.png"
import Orgnaigation04 from "../../../../public/images/event-top-orgnaigation04.png"
import Link from "next/link";
import { Button } from "react-bootstrap";
import { useState } from "react";
import CreatePeopleOnSpotlight from "./CreatePeopleOnSpotlight";


const CommunityAdmins = () => {
  const [showCreatePeopleOnSpotlight, setShowCreatePeopleOnSpotlight] = useState(false);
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
            400: { slidesPerView: 2.0 },
            500: { slidesPerView: 2.8 },
            650: { slidesPerView: 3.8 },
            767: { slidesPerView: 1.8 },
            850: { slidesPerView: 2.5 },
            1024: { slidesPerView: 2.9 },
            1200: { slidesPerView: 3.4 },
          }}
          modules={[Pagination, Navigation]}
          className="upcoming-slider"
        >
         
          <SwiperSlide>
            <div className='box-card organizers-card position-relative'>
                <Link href="" className="btn-delete-box d-block ms-auto me-0 text-end position-absolute end-0">
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="31" height="31" rx="15.5" fill="white"/><rect x="0.5" y="0.5" width="31" height="31" rx="15.5" stroke="#F3E7FF"/><path d="M21.5 11H19V10.5C19 10.1022 18.842 9.72064 18.5607 9.43934C18.2794 9.15804 17.8978 9 17.5 9H14.5C14.1022 9 13.7206 9.15804 13.4393 9.43934C13.158 9.72064 13 10.1022 13 10.5V11H10.5C10.3674 11 10.2402 11.0527 10.1464 11.1464C10.0527 11.2402 10 11.3674 10 11.5C10 11.6326 10.0527 11.7598 10.1464 11.8536C10.2402 11.9473 10.3674 12 10.5 12H11V21C11 21.2652 11.1054 21.5196 11.2929 21.7071C11.4804 21.8946 11.7348 22 12 22H20C20.2652 22 20.5196 21.8946 20.7071 21.7071C20.8946 21.5196 21 21.2652 21 21V12H21.5C21.6326 12 21.7598 11.9473 21.8536 11.8536C21.9473 11.7598 22 11.6326 22 11.5C22 11.3674 21.9473 11.2402 21.8536 11.1464C21.7598 11.0527 21.6326 11 21.5 11ZM14 10.5C14 10.3674 14.0527 10.2402 14.1464 10.1464C14.2402 10.0527 14.3674 10 14.5 10H17.5C17.6326 10 17.7598 10.0527 17.8536 10.1464C17.9473 10.2402 18 10.3674 18 10.5V11H14V10.5ZM20 21H12V12H20V21ZM15 14.5V18.5C15 18.6326 14.9473 18.7598 14.8536 18.8536C14.7598 18.9473 14.6326 19 14.5 19C14.3674 19 14.2402 18.9473 14.1464 18.8536C14.0527 18.7598 14 18.6326 14 18.5V14.5C14 14.3674 14.0527 14.2402 14.1464 14.1464C14.2402 14.0527 14.3674 14 14.5 14C14.6326 14 14.7598 14.0527 14.8536 14.1464C14.9473 14.2402 15 14.3674 15 14.5ZM18 14.5V18.5C18 18.6326 17.9473 18.7598 17.8536 18.8536C17.7598 18.9473 17.6326 19 17.5 19C17.3674 19 17.2402 18.9473 17.1464 18.8536C17.0527 18.7598 17 18.6326 17 18.5V14.5C17 14.3674 17.0527 14.2402 17.1464 14.1464C17.2402 14.0527 17.3674 14 17.5 14C17.6326 14 17.7598 14.0527 17.8536 14.1464C17.9473 14.2402 18 14.3674 18 14.5Z" fill="#E03C22"/></svg>
                </Link>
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
            <div className='box-card organizers-card position-relative'>
                <Link href="" className="btn-delete-box d-block ms-auto me-0 text-end position-absolute end-0">
                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="31" height="31" rx="15.5" fill="white"/><rect x="0.5" y="0.5" width="31" height="31" rx="15.5" stroke="#F3E7FF"/><path d="M21.5 11H19V10.5C19 10.1022 18.842 9.72064 18.5607 9.43934C18.2794 9.15804 17.8978 9 17.5 9H14.5C14.1022 9 13.7206 9.15804 13.4393 9.43934C13.158 9.72064 13 10.1022 13 10.5V11H10.5C10.3674 11 10.2402 11.0527 10.1464 11.1464C10.0527 11.2402 10 11.3674 10 11.5C10 11.6326 10.0527 11.7598 10.1464 11.8536C10.2402 11.9473 10.3674 12 10.5 12H11V21C11 21.2652 11.1054 21.5196 11.2929 21.7071C11.4804 21.8946 11.7348 22 12 22H20C20.2652 22 20.5196 21.8946 20.7071 21.7071C20.8946 21.5196 21 21.2652 21 21V12H21.5C21.6326 12 21.7598 11.9473 21.8536 11.8536C21.9473 11.7598 22 11.6326 22 11.5C22 11.3674 21.9473 11.2402 21.8536 11.1464C21.7598 11.0527 21.6326 11 21.5 11ZM14 10.5C14 10.3674 14.0527 10.2402 14.1464 10.1464C14.2402 10.0527 14.3674 10 14.5 10H17.5C17.6326 10 17.7598 10.0527 17.8536 10.1464C17.9473 10.2402 18 10.3674 18 10.5V11H14V10.5ZM20 21H12V12H20V21ZM15 14.5V18.5C15 18.6326 14.9473 18.7598 14.8536 18.8536C14.7598 18.9473 14.6326 19 14.5 19C14.3674 19 14.2402 18.9473 14.1464 18.8536C14.0527 18.7598 14 18.6326 14 18.5V14.5C14 14.3674 14.0527 14.2402 14.1464 14.1464C14.2402 14.0527 14.3674 14 14.5 14C14.6326 14 14.7598 14.0527 14.8536 14.1464C14.9473 14.2402 15 14.3674 15 14.5ZM18 14.5V18.5C18 18.6326 17.9473 18.7598 17.8536 18.8536C17.7598 18.9473 17.6326 19 17.5 19C17.3674 19 17.2402 18.9473 17.1464 18.8536C17.0527 18.7598 17 18.6326 17 18.5V14.5C17 14.3674 17.0527 14.2402 17.1464 14.1464C17.2402 14.0527 17.3674 14 17.5 14C17.6326 14 17.7598 14.0527 17.8536 14.1464C17.9473 14.2402 18 14.3674 18 14.5Z" fill="#E03C22"/></svg>
                </Link>
                <div className="card-box-items organizers-box">
                    <div className="imgbox">
                        <Image src={Orgnaigation04} alt=""></Image>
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
            <div className='box-card organizers-card add-img-box bg-transparent'>
                <div className="card-box-items organizers-box h-100">
                    <Button type="button" className="btn-add-box bg-transparent text-center d-flex align-items-center justify-content-center gap-2 m-auto h-100 border-0 flex-column"  onClick={() => setShowCreatePeopleOnSpotlight(true)}>
                        <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M14.0024 2.78125C11.7839 2.78125 9.61512 3.43913 7.77045 4.6717C5.92578 5.90427 4.48803 7.65617 3.63903 9.70586C2.79002 11.7555 2.56788 14.011 3.0007 16.1869C3.43352 18.3628 4.50186 20.3616 6.07062 21.9303C7.63939 23.4991 9.63811 24.5674 11.814 25.0003C13.99 25.4331 16.2454 25.2109 18.2951 24.3619C20.3448 23.5129 22.0967 22.0752 23.3292 20.2305C24.5618 18.3858 25.2197 16.2171 25.2197 13.9985C25.2164 11.0245 24.0335 8.17329 21.9306 6.07036C19.8277 3.96742 16.9764 2.78455 14.0024 2.78125ZM14.0024 22.7231C12.2769 22.7231 10.5901 22.2114 9.15533 21.2527C7.72059 20.294 6.60234 18.9315 5.942 17.3373C5.28166 15.7431 5.10889 13.9888 5.44553 12.2964C5.78217 10.604 6.6131 9.04948 7.83325 7.82934C9.0534 6.60919 10.608 5.77825 12.3004 5.44162C13.9928 5.10498 15.747 5.27775 17.3412 5.93809C18.9354 6.59843 20.298 7.71668 21.2566 9.15142C22.2153 10.5862 22.727 12.273 22.727 13.9985C22.7245 16.3117 21.8045 18.5293 20.1689 20.165C18.5332 21.8006 16.3156 22.7206 14.0024 22.7231ZM19.4033 13.9985C19.4033 14.3291 19.272 14.6461 19.0383 14.8798C18.8045 15.1136 18.4875 15.2449 18.157 15.2449H15.2488V18.1531C15.2488 18.4836 15.1175 18.8006 14.8837 19.0344C14.65 19.2681 14.333 19.3994 14.0024 19.3994C13.6719 19.3994 13.3549 19.2681 13.1211 19.0344C12.8874 18.8006 12.7561 18.4836 12.7561 18.1531V15.2449H9.84789C9.51733 15.2449 9.20031 15.1136 8.96657 14.8798C8.73284 14.6461 8.60152 14.3291 8.60152 13.9985C8.60152 13.668 8.73284 13.3509 8.96657 13.1172C9.20031 12.8835 9.51733 12.7522 9.84789 12.7522H12.7561V9.84398C12.7561 9.51342 12.8874 9.1964 13.1211 8.96266C13.3549 8.72892 13.6719 8.59761 14.0024 8.59761C14.333 8.59761 14.65 8.72892 14.8837 8.96266C15.1175 9.1964 15.2488 9.51342 15.2488 9.84398V12.7522H18.157C18.4875 12.7522 18.8045 12.8835 19.0383 13.1172C19.272 13.3509 19.4033 13.668 19.4033 13.9985Z" fill="#838383"/></svg>
                        <span>Create new person on spotlight</span>
                    </Button>
                </div>
            </div>
          </SwiperSlide>
        </Swiper>
         <CreatePeopleOnSpotlight show={showCreatePeopleOnSpotlight} handleClose={() => setShowCreatePeopleOnSpotlight(false)} />
    </div>
  );
};

export default CommunityAdmins;
