"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import Link from "next/link";

const DateSliderComponent = () => {
  return (
    <div className="date-slider-sec">
      <Swiper
        slidesPerView={6}
        spaceBetween={10}
        navigation={{
          prevEl: ".outer-prev-button",
          nextEl: ".outer-next-button",
        }}
        pagination={{
          clickable: false,
        }}
        breakpoints={{
          300: { slidesPerView: 2, spaceBetween: 10 },
          550: { slidesPerView: 3, spaceBetween: 10 },
          767: { slidesPerView: 4 },
          1024: { slidesPerView: 4.3 },
          1200: { slidesPerView: 5 },
        }}
        modules={[Navigation]}
        className="outer-popular-slider"
      >
        <SwiperSlide>
          <div className="position-relative multidates-com-box">
                <Link href="" className="btn-box">
                    <span className="icons">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" ><path d="M11.67 0v1.67h8.66V0h2v1.67h6a2 2 0 0 1 2 1.85v21.81a5 5 0 0 1-4.78 5H6.67a5 5 0 0 1-5-4.78V3.67a2 2 0 0 1 1.85-2h6.15V0zm16.66 11.67H3.67v13.66a3 3 0 0 0 2.82 3h18.84a3 3 0 0 0 3-2.82v-.18zm-18.66-8h-6v6h24.66v-6h-6v1.66h-2V3.67h-8.66v1.66h-2z"></path></svg>
                    </span>
                    <h5>April</h5>
                    <h6>2025</h6>  
                </Link>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="position-relative multislider-com-box">
                <Link href="" className="btn-box">
                    <span className="icons">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" ><path d="M11.67 0v1.67h8.66V0h2v1.67h6a2 2 0 0 1 2 1.85v21.81a5 5 0 0 1-4.78 5H6.67a5 5 0 0 1-5-4.78V3.67a2 2 0 0 1 1.85-2h6.15V0zm16.66 11.67H3.67v13.66a3 3 0 0 0 2.82 3h18.84a3 3 0 0 0 3-2.82v-.18zm-18.66-8h-6v6h24.66v-6h-6v1.66h-2V3.67h-8.66v1.66h-2z"></path></svg>
                    </span>
                    <h5>April</h5>
                    <h6>2025</h6>  
                </Link>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="position-relative multislider-com-box">
                <Link href="" className="btn-box">
                    <span className="icons">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" ><path d="M11.67 0v1.67h8.66V0h2v1.67h6a2 2 0 0 1 2 1.85v21.81a5 5 0 0 1-4.78 5H6.67a5 5 0 0 1-5-4.78V3.67a2 2 0 0 1 1.85-2h6.15V0zm16.66 11.67H3.67v13.66a3 3 0 0 0 2.82 3h18.84a3 3 0 0 0 3-2.82v-.18zm-18.66-8h-6v6h24.66v-6h-6v1.66h-2V3.67h-8.66v1.66h-2z"></path></svg>
                    </span>
                    <h5>April</h5>
                    <h6>2025</h6>  
                </Link>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="position-relative multislider-com-box">
                <Link href="" className="btn-box">
                    <span className="icons">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" ><path d="M11.67 0v1.67h8.66V0h2v1.67h6a2 2 0 0 1 2 1.85v21.81a5 5 0 0 1-4.78 5H6.67a5 5 0 0 1-5-4.78V3.67a2 2 0 0 1 1.85-2h6.15V0zm16.66 11.67H3.67v13.66a3 3 0 0 0 2.82 3h18.84a3 3 0 0 0 3-2.82v-.18zm-18.66-8h-6v6h24.66v-6h-6v1.66h-2V3.67h-8.66v1.66h-2z"></path></svg>
                    </span>
                    <h5>April</h5>
                    <h6>2025</h6>  
                </Link>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="position-relative multislider-com-box">
                <Link href="" className="btn-box">
                    <span className="icons">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" ><path d="M11.67 0v1.67h8.66V0h2v1.67h6a2 2 0 0 1 2 1.85v21.81a5 5 0 0 1-4.78 5H6.67a5 5 0 0 1-5-4.78V3.67a2 2 0 0 1 1.85-2h6.15V0zm16.66 11.67H3.67v13.66a3 3 0 0 0 2.82 3h18.84a3 3 0 0 0 3-2.82v-.18zm-18.66-8h-6v6h24.66v-6h-6v1.66h-2V3.67h-8.66v1.66h-2z"></path></svg>
                    </span>
                    <h5>April</h5>
                    <h6>2025</h6>  
                </Link>
          </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="position-relative multislider-com-box">
                <Link href="" className="btn-box">
                    <span className="icons">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" aria-hidden="true" role="presentation" focusable="false" ><path d="M11.67 0v1.67h8.66V0h2v1.67h6a2 2 0 0 1 2 1.85v21.81a5 5 0 0 1-4.78 5H6.67a5 5 0 0 1-5-4.78V3.67a2 2 0 0 1 1.85-2h6.15V0zm16.66 11.67H3.67v13.66a3 3 0 0 0 2.82 3h18.84a3 3 0 0 0 3-2.82v-.18zm-18.66-8h-6v6h24.66v-6h-6v1.66h-2V3.67h-8.66v1.66h-2z"></path></svg>
                    </span>
                    <h5>April</h5>
                    <h6>2025</h6>  
                </Link>
          </div>
        </SwiperSlide>
      </Swiper>

      <button
              className="outer-prev-button d-flex align-items-center justify-content-center"
              aria-label="Previous"
            >
              <svg
                width="10"
                height="18"
                viewBox="0 0 10 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M8.74023 16.6582L2.22793 10.1459C1.45884 9.37682 1.45884 8.11831 2.22793 7.34922L8.74023 0.836914"
                  stroke="#292D32"
                  strokeWidth="1.45163"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              className="outer-next-button d-flex align-items-center justify-content-center"
              aria-label="Next"
            >
              <svg
                width="10"
                height="18"
                viewBox="0 0 10 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M1.51709 16.6582L8.02939 10.1459C8.79848 9.37682 8.79848 8.11831 8.02939 7.34922L1.51709 0.836914"
                  stroke="#292D32"
                  strokeWidth="1.45163"
                  strokeMiterlimit="10"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

    </div>
  );
};

export default DateSliderComponent;
