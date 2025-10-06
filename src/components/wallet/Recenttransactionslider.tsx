"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination } from "swiper/modules";
import WuserImage from "../../../public/images/wuserImage.png";
import WuserImage1 from "../../../public/images/wuserImage-01.png";
import WuserImage2 from "../../../public/images/wuserImage-02.png";
import WuserImage3 from "../../../public/images/wuserImage-03.png";
import 'bootstrap/dist/css/bootstrap.min.css';
import Link from "next/link";


const Recenttransactionslider = () => {
    return (
        <div className='Wrecet_Transcations'>

            <div className="pe-0">
                <Swiper
                    slidesPerView={4}
                    spaceBetween={16}
                    pagination={{
                        clickable: true,
                        el: ".custom-pagination1",
                        
                    }}
                    modules={[Pagination]}
                    breakpoints={{
                        300: { slidesPerView: 2, spaceBetween: 8 },
                        767: { slidesPerView: 2 },
                        1024: { slidesPerView: 3 },
                        1200: { slidesPerView: 4 },
                    }}
                    className="Recently-viewed"
                >
                    <SwiperSlide>
                        <div className='wuserBox text-cetner'>
                            <div className="img-box text-center mb-2">
                                <Image src={WuserImage} alt=""></Image>
                            </div>
                            <div className="text-box">
                                <h3>CJ Hammer</h3>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='wuserBox text-cetner'>
                            <div className="img-box text-center mb-2">
                                <Image src={WuserImage1} alt=""></Image>
                            </div>
                            <div className="text-box">
                                <h3>John Miller</h3>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='wuserBox text-cetner'>
                            <div className="img-box text-center mb-2">
                                <Image src={WuserImage3} alt=""></Image>
                            </div>
                            <div className="text-box">
                                <h3>Mark Smith</h3>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='wuserBox text-cetner'>
                            <div className="img-box text-center mb-2">
                                <Image src={WuserImage3} alt=""></Image>
                            </div>
                            <div className="text-box">
                                <h3>Milli Rivers</h3>
                            </div>
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className='wuserBox text-cetner'>
                            <div className="img-box text-center mb-2">
                                <Image src={WuserImage1} alt=""></Image>
                            </div>
                            <div className="text-box">
                                <h3>John Doe</h3>
                            </div>
                        </div>
                    </SwiperSlide>

                    <div className="custom-pagination1"></div>
                </Swiper>

            </div>
        </div>
    )
}

export default Recenttransactionslider