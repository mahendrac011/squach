"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import Link from "next/link";


import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS if not already loaded



import ImagesCuisines1 from "../../../public/images/image-cuisines-1.png";
import ImagesCuisines2 from "../../../public/images/image-cuisines-2.png";
import ImagesCuisines3 from "../../../public/images/image-cuisines-3.png";
import ImagesCuisines4 from "../../../public/images/image-cuisines-4.png";
import ImagesCuisines5 from "../../../public/images/image-cuisines-5.png";

const Cuisines = () => {
  return (
      <div className="px-40 bg-dark-gray">
        <div className='block-header'>
          <div className='d-flex align-item-center'>
            <h2 className='heading02 m-0'>Cuisines</h2>
            <div className='ms-auto'>
              <Link href="" className='link'>
                See All
                <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fill-rule="evenodd" clip-rule="evenodd" d="M1.59857 1.34873C1.60045 1.80895 1.97505 2.18053 2.43527 2.17869L8.67295 2.15341L0.699952 10.1913C0.375827 10.518 0.377965 11.0457 0.704726 11.3698C1.03149 11.6939 1.5591 11.6918 1.88323 11.365L9.85623 3.32714L9.88151 9.56482C9.88337 10.025 10.258 10.3966 10.7182 10.3948C11.1784 10.3929 11.55 10.0183 11.5481 9.55807L11.5147 1.30855C11.5138 1.08756 11.4252 0.875932 11.2683 0.720295C11.1114 0.564659 10.899 0.477696 10.678 0.478609L2.42851 0.512037C1.96829 0.51389 1.59669 0.888515 1.59857 1.34873Z" fill="#652669" />
                </svg>
              </Link>
            </div>
          </div>
        </div>
        <div className="sec-mart-product sec-cusines-dine">
        <div className="row gx-2 gx-md-3">
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImagesCuisines1}  alt="" />
                            </div>
                            <p>Italian</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImagesCuisines2}  alt="" />
                            </div>
                            <p>Mexican</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImagesCuisines3}  alt="" />
                            </div>
                            <p>African</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImagesCuisines4}  alt="" />
                            </div>
                            <p>African</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImagesCuisines5}  alt="" />
                            </div>
                            <p>Biryani</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImagesCuisines1}  alt="" />
                            </div>
                            <p>African</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImagesCuisines2}  alt="" />
                            </div>
                            <p>African</p>
                        </Link>
                    </div>
                    <div className="col-xl-2 col-lg-3 col-md-4 col-4">
                        <Link href="" className="card-white">
                            <div className="prod-thumb">
                                <Image src={ImagesCuisines3}  alt="" />
                            </div>
                            <p>African</p>
                        </Link>
                    </div>
                </div>
        </div>
        {/* <Swiper
          slidesPerView={3.3}
          spaceBetween={24}
          navigation={{
            prevEl: ".outer-prev-button",
            nextEl: ".outer-next-button",
          }}
          pagination={{
            clickable: false,
          }}
          breakpoints={{
            300: { slidesPerView: 3.5, spaceBetween: 10 },
            767: { slidesPerView: 4.5 },
            1024: { slidesPerView: 5 },
          }}
          modules={[Navigation]}
          className="outer-popular-slider-Cuisines"
        >
          <SwiperSlide>
            <div className='card-cuisines'>
              <div className='cardImg'>
                <Image src={ImagesCuisines1} alt="" />
              </div>
              <p>Italian</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-cuisines'>
              <div className='cardImg'>
                <Image src={ImagesCuisines2} alt="" />
              </div>
              <p>Mexican</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-cuisines'>
              <div className='cardImg'>
                <Image src={ImagesCuisines3} alt="" />
              </div>
              <p>African</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-cuisines'>
              <div className='cardImg'>
                <Image src={ImagesCuisines4} alt="" />
              </div>
              <p>American</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-cuisines'>
              <div className='cardImg'>
                <Image src={ImagesCuisines5} alt="" />
              </div>
              <p>Briyani</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-cuisines'>
              <div className='cardImg'>
                <Image src={ImagesCuisines1} alt="" />
              </div>
              <p>Italian</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-cuisines'>
              <div className='cardImg'>
                <Image src={ImagesCuisines2} alt="" />
              </div>
              <p>Mexican</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-cuisines'>
              <div className='cardImg'>
                <Image src={ImagesCuisines3} alt="" />
              </div>
              <p>African</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-cuisines'>
              <div className='cardImg'>
                <Image src={ImagesCuisines4} alt="" />
              </div>
              <p>American</p>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='card-cuisines'>
              <div className='cardImg'>
                <Image src={ImagesCuisines5} alt="" />
              </div>
              <p>Briyani</p>
            </div>
          </SwiperSlide>
        </Swiper> */}
      </div>
  )
}

export default Cuisines