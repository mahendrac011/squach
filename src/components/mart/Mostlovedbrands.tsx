"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import Link from "next/link";

import ImageBrandLogo1 from "../../../public/images/brand-img-1.png"
import ImageBrandLogo2 from "../../../public/images/brand-img-2.png"
import ImageBrandLogo3 from "../../../public/images/brand-img-3.png"
import ImageBrandLogo4 from "../../../public/images/brand-img-4.png"
import ImageBrandLogo5 from "../../../public/images/brand-img-5.png"
import ImageBrandLogo6 from "../../../public/images/brand-img-6.png"
import ImageBrandLogo7 from "../../../public/images/brand-img-7.png"

const Mostlovedbrands = () => {
    return (
        <div className='sec-most-loved-brands sec-gap'>
            <div className='container'>
                <div className="px-40">
                <div className="section-heading">
                    <h2 className="heading-title m-0">Most loved brands</h2>
                </div>
                <Swiper
                    slidesPerView={8}
                    spaceBetween={12}
                    navigation={{
                        prevEl: ".outer-prev-button",
                        nextEl: ".outer-next-button",
                    }}
                    pagination={{
                        clickable: true,
                        // dynamicBullets: true,
                    }}
                    breakpoints={{
                        300: { slidesPerView: 3.5,},
                        767: { slidesPerView: 4 },
                        1024: { slidesPerView: 8 },
                    }}
                    // modules={[Pagination, Navigation]}
                    className="brand-slider"
                >
                    <SwiperSlide>
                        <div className="card-brand-logo">
                            <Image src={ImageBrandLogo1} alt="" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="card-brand-logo">
                            <Image src={ImageBrandLogo2} alt="" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="card-brand-logo">
                            <Image src={ImageBrandLogo3} alt="" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="card-brand-logo">
                            <Image src={ImageBrandLogo4} alt="" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="card-brand-logo">
                            <Image src={ImageBrandLogo5} alt="" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="card-brand-logo">
                            <Image src={ImageBrandLogo6} alt="" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="card-brand-logo">
                            <Image src={ImageBrandLogo7} alt="" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="card-brand-logo">
                            <Image src={ImageBrandLogo1} alt="" />
                        </div>
                    </SwiperSlide>
                    <SwiperSlide>
                        <div className="card-brand-logo">
                            <Image src={ImageBrandLogo4} alt="" />
                        </div>
                    </SwiperSlide>
                </Swiper>
                </div>
            </div>
        </div>
    )
}

export default Mostlovedbrands
