"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import ToppngMobile from "../../../public/images/toppngMobile.png"

import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS if not already loaded
import Link from "next/link";


const BannerSlider = () => {
  return (
    <div className="events-home-banner-sec navigation-needed mt-4">
        <Swiper
          slidesPerView={1.9}
          spaceBetween={16}
          navigation={{
            prevEl: ".outer-prev-button",
            nextEl: ".outer-next-button",
          }}
          pagination={{
            dynamicBullets: true,
            clickable: true,     
          }}
          breakpoints={{
            300: { slidesPerView: 1, spaceBetween: 10 },
            500: { slidesPerView: 1.4 },
            767: { slidesPerView: 1.3 },
            1024: { slidesPerView: 2.0 },
          }}
          modules={[Pagination, Navigation]}
          className="banner-slider"
        >
          <SwiperSlide>
            <div className='card-offer classify-banner-card card-purple'>
              <div className="card-banner d-flex flex-md-nowrap flex-wrap align-items-center">
                <div className="text-box">
                  <div className="text-h position-relative">
                    At almost half price 
                    <span className="arrow-icons">
                      <svg width="17" height="19" viewBox="0 0 17 19" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16410_37303)"><path d="M0.390348 4.92167C0.804238 4.32703 1.41268 4.21974 1.98636 4.19412C2.78487 4.16916 3.59513 4.2299 4.37064 4.37232C7.92646 5.12246 10.6778 7.12034 12.6904 10.1364C13.1993 10.905 13.6076 11.7591 14.1052 12.6679C14.701 11.9102 14.7576 10.8706 15.3301 10.0544C15.5826 10.4056 15.49 10.7364 15.4207 11.0127C15.1316 12.1451 14.8232 13.2852 14.4877 14.4136C14.3218 14.9544 14.0855 15.0939 13.5968 14.8822C12.5728 14.4548 11.777 13.7555 11.2368 12.7959C11.2212 12.7569 11.256 12.6752 11.2946 12.5468C12.2131 12.4288 12.4474 13.5782 13.3198 13.682C13.0927 12.2132 12.3467 11.0194 11.4999 9.911C10.6105 8.75185 9.62819 7.69757 8.40979 6.89574C7.21854 6.10567 5.91918 5.60737 4.54632 5.20621C3.18505 4.77782 1.81269 4.71546 0.390348 4.92167Z" fill="#FEFEFE"/></g><defs><clipPath id="clip0_16410_37303"><rect width="12" height="14.6667" fill="white" transform="translate(0.292969 4.67773) rotate(-21.7622)"/></clipPath></defs></svg>
                    </span>
                  </div>
                  <h2>Buy an iPhone</h2>
                  <p className="d-md-block d-none">Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod.</p>
                  <Link href="" className="btn btn-pink-btn">Buy Now</Link>
                </div>
                <div className="img-box">
                  <span className="top-icons-img">
                    <svg width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.91955 10.0478L9.32237 11.3195C8.29329 11.6309 4.27204 11.6444 2.39006 11.6122L2.91955 10.0478Z" fill="white" stroke="white" stroke-width="0.5"/><path d="M4.83953 5.39119L10.5592 8.53748C9.48407 8.52355 5.64658 7.32177 3.86222 6.72262L4.83953 5.39119Z" fill="white" stroke="white" stroke-width="0.5"/><path d="M9.43192 1.69206L11.9395 7.71909C11.108 7.03755 8.85837 3.7044 7.83752 2.12301L9.43192 1.69206Z" fill="white" stroke="white" stroke-width="0.5"/></svg>
                  </span>
                  <Image src={ToppngMobile} alt=""></Image>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer classify-banner-card card-purple'>
              <div className="card-banner d-flex flex-md-nowrap flex-wrap align-items-center">
                <div className="text-box">
                  <div className="text-h position-relative">
                    At almost half price 
                    <span className="arrow-icons">
                      <svg width="17" height="19" viewBox="0 0 17 19" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16410_37303)"><path d="M0.390348 4.92167C0.804238 4.32703 1.41268 4.21974 1.98636 4.19412C2.78487 4.16916 3.59513 4.2299 4.37064 4.37232C7.92646 5.12246 10.6778 7.12034 12.6904 10.1364C13.1993 10.905 13.6076 11.7591 14.1052 12.6679C14.701 11.9102 14.7576 10.8706 15.3301 10.0544C15.5826 10.4056 15.49 10.7364 15.4207 11.0127C15.1316 12.1451 14.8232 13.2852 14.4877 14.4136C14.3218 14.9544 14.0855 15.0939 13.5968 14.8822C12.5728 14.4548 11.777 13.7555 11.2368 12.7959C11.2212 12.7569 11.256 12.6752 11.2946 12.5468C12.2131 12.4288 12.4474 13.5782 13.3198 13.682C13.0927 12.2132 12.3467 11.0194 11.4999 9.911C10.6105 8.75185 9.62819 7.69757 8.40979 6.89574C7.21854 6.10567 5.91918 5.60737 4.54632 5.20621C3.18505 4.77782 1.81269 4.71546 0.390348 4.92167Z" fill="#FEFEFE"/></g><defs><clipPath id="clip0_16410_37303"><rect width="12" height="14.6667" fill="white" transform="translate(0.292969 4.67773) rotate(-21.7622)"/></clipPath></defs></svg>
                    </span>
                  </div>
                  <h2>Buy an iPhone</h2>
                  <p className="d-md-block d-none">Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod.</p>
                  <Link href="" className="btn btn-pink-btn">Buy Now</Link>
                </div>
                <div className="img-box">
                  <span className="top-icons-img">
                    <svg width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.91955 10.0478L9.32237 11.3195C8.29329 11.6309 4.27204 11.6444 2.39006 11.6122L2.91955 10.0478Z" fill="white" stroke="white" stroke-width="0.5"/><path d="M4.83953 5.39119L10.5592 8.53748C9.48407 8.52355 5.64658 7.32177 3.86222 6.72262L4.83953 5.39119Z" fill="white" stroke="white" stroke-width="0.5"/><path d="M9.43192 1.69206L11.9395 7.71909C11.108 7.03755 8.85837 3.7044 7.83752 2.12301L9.43192 1.69206Z" fill="white" stroke="white" stroke-width="0.5"/></svg>
                  </span>
                  <Image src={ToppngMobile} alt=""></Image>
                </div>
              </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-offer classify-banner-card card-purple'>
              <div className="card-banner d-flex flex-md-nowrap flex-wrap align-items-center">
                <div className="text-box">
                  <div className="text-h position-relative">
                    At almost half price 
                    <span className="arrow-icons">
                      <svg width="17" height="19" viewBox="0 0 17 19" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16410_37303)"><path d="M0.390348 4.92167C0.804238 4.32703 1.41268 4.21974 1.98636 4.19412C2.78487 4.16916 3.59513 4.2299 4.37064 4.37232C7.92646 5.12246 10.6778 7.12034 12.6904 10.1364C13.1993 10.905 13.6076 11.7591 14.1052 12.6679C14.701 11.9102 14.7576 10.8706 15.3301 10.0544C15.5826 10.4056 15.49 10.7364 15.4207 11.0127C15.1316 12.1451 14.8232 13.2852 14.4877 14.4136C14.3218 14.9544 14.0855 15.0939 13.5968 14.8822C12.5728 14.4548 11.777 13.7555 11.2368 12.7959C11.2212 12.7569 11.256 12.6752 11.2946 12.5468C12.2131 12.4288 12.4474 13.5782 13.3198 13.682C13.0927 12.2132 12.3467 11.0194 11.4999 9.911C10.6105 8.75185 9.62819 7.69757 8.40979 6.89574C7.21854 6.10567 5.91918 5.60737 4.54632 5.20621C3.18505 4.77782 1.81269 4.71546 0.390348 4.92167Z" fill="#FEFEFE"/></g><defs><clipPath id="clip0_16410_37303"><rect width="12" height="14.6667" fill="white" transform="translate(0.292969 4.67773) rotate(-21.7622)"/></clipPath></defs></svg>
                    </span>
                  </div>
                  <h2>Buy an iPhone</h2>
                  <p className="d-md-block d-none">Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod.</p>
                  <Link href="" className="btn btn-pink-btn">Buy Now</Link>
                </div>
                <div className="img-box">
                  <span className="top-icons-img">
                    <svg width="16" height="14" viewBox="0 0 16 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.91955 10.0478L9.32237 11.3195C8.29329 11.6309 4.27204 11.6444 2.39006 11.6122L2.91955 10.0478Z" fill="white" stroke="white" stroke-width="0.5"/><path d="M4.83953 5.39119L10.5592 8.53748C9.48407 8.52355 5.64658 7.32177 3.86222 6.72262L4.83953 5.39119Z" fill="white" stroke="white" stroke-width="0.5"/><path d="M9.43192 1.69206L11.9395 7.71909C11.108 7.03755 8.85837 3.7044 7.83752 2.12301L9.43192 1.69206Z" fill="white" stroke="white" stroke-width="0.5"/></svg>
                  </span>
                  <Image src={ToppngMobile} alt=""></Image>
                </div>
              </div>
            </div>
          </SwiperSlide>
        </Swiper>
    </div>
  )
}

export default BannerSlider