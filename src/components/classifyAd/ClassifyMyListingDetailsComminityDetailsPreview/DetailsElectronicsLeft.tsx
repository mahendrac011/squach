"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import EventsCat01 from "../../../../public/images/community-image.png"

import 'bootstrap/dist/css/bootstrap.min.css'; 
import Link from "next/link";
import EventHosts from "./EventHosts";
import { Button } from "react-bootstrap";



const DetailsElectronicsLeft = () => {
  return (
    <div className='details-electronics-left-sec'>
        <div className='explore-categories-sec p-0 classify-cate-sec box-card'>
            <div className="card-slider-cate position-relative mb-4">
                <Swiper
                slidesPerView={1}
                spaceBetween={0} 
                pagination={{
                el: ".custom-pagination", // ✅ Custom Pagination Element
                clickable: true,}}
                breakpoints={{
                    300: { slidesPerView: 1, spaceBetween: 0 },
                }}
                modules={[Pagination, Navigation]}
                className="list-item-slider"
                >
                <SwiperSlide>
                    <div className='card-offer rounded-0'>
                        <Link className="position-relative list-cat-item" href="">
                            <span className="ex-icons-img">
                                <Image src={EventsCat01} alt=""></Image>
                            </span>
                        </Link>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='card-offer  rounded-0'>
                        <Link className="position-relative list-cat-item" href="">
                            <span className="ex-icons-img">
                                <Image src={EventsCat01} alt=""></Image>
                            </span>
                        </Link>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='card-offer rounded-0'>
                        <Link className="position-relative list-cat-item" href="">
                            <span className="ex-icons-img">
                                <Image src={EventsCat01} alt=""></Image>
                            </span>
                        </Link>
                    </div>
                </SwiperSlide>
                <SwiperSlide>
                    <div className='card-offer rounded-0'>
                        <Link className="position-relative list-cat-item" href="">
                            <span className="ex-icons-img">
                                <Image src={EventsCat01} alt=""></Image>
                            </span>
                        </Link>
                    </div>
                </SwiperSlide>
                </Swiper>
                <div className="custom-pagination"></div>
            </div>

            <div className="slider-details-bottom d-flex align-items-center justify-content-between gap-2 p-2 px-3">
                <div className="slider-details-left house-for-rent-sec">
                    <div className="btn-light-purple">Price</div>
                    <div className="price-rent-house">
                        <sup>₦</sup>29,000.00
                   </div>
                   
                </div>
                <div className="slider-details-right">
                    <ul className="rent-details-sec p-0 m-0 d-flex align-items-center gap-1 list-unstyled flex-wrap">
                        <li className="d-flex align-items-center gap-1">
                            <span className="img d-flex">
                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M15.4569 8.2975C15.435 8.24813 14.9056 7.07375 13.7287 5.89687C12.1606 4.32875 10.18 3.5 7.99999 3.5C5.81999 3.5 3.83937 4.32875 2.27124 5.89687C1.09437 7.07375 0.562494 8.25 0.543119 8.2975C0.51469 8.36144 0.5 8.43064 0.5 8.50062C0.5 8.5706 0.51469 8.6398 0.543119 8.70375C0.564994 8.75312 1.09437 9.92688 2.27124 11.1038C3.83937 12.6713 5.81999 13.5 7.99999 13.5C10.18 13.5 12.1606 12.6713 13.7287 11.1038C14.9056 9.92688 15.435 8.75312 15.4569 8.70375C15.4853 8.6398 15.5 8.5706 15.5 8.50062C15.5 8.43064 15.4853 8.36144 15.4569 8.2975ZM7.99999 12.5C6.07624 12.5 4.39562 11.8006 3.00437 10.4219C2.43352 9.85418 1.94786 9.20685 1.56249 8.5C1.94776 7.79309 2.43343 7.14574 3.00437 6.57812C4.39562 5.19938 6.07624 4.5 7.99999 4.5C9.92374 4.5 11.6044 5.19938 12.9956 6.57812C13.5676 7.1456 14.0543 7.79295 14.4406 8.5C13.99 9.34125 12.0269 12.5 7.99999 12.5ZM7.99999 5.5C7.40665 5.5 6.82663 5.67595 6.33328 6.00559C5.83994 6.33524 5.45542 6.80377 5.22836 7.35195C5.00129 7.90013 4.94188 8.50333 5.05764 9.08527C5.17339 9.66721 5.45912 10.2018 5.87867 10.6213C6.29823 11.0409 6.83278 11.3266 7.41472 11.4424C7.99667 11.5581 8.59987 11.4987 9.14804 11.2716C9.69622 11.0446 10.1648 10.6601 10.4944 10.1667C10.824 9.67336 11 9.09334 11 8.5C10.9992 7.7046 10.6828 6.94202 10.1204 6.37959C9.55797 5.81716 8.79539 5.50083 7.99999 5.5ZM7.99999 10.5C7.60443 10.5 7.21775 10.3827 6.88885 10.1629C6.55996 9.94318 6.30361 9.63082 6.15224 9.26537C6.00086 8.89991 5.96125 8.49778 6.03842 8.10982C6.11559 7.72186 6.30608 7.36549 6.58578 7.08579C6.86549 6.80608 7.22185 6.6156 7.60981 6.53843C7.99778 6.46126 8.39991 6.50087 8.76536 6.65224C9.13081 6.80362 9.44317 7.05996 9.66293 7.38886C9.8827 7.71776 9.99999 8.10444 9.99999 8.5C9.99999 9.03043 9.78928 9.53914 9.41421 9.91421C9.03913 10.2893 8.53043 10.5 7.99999 10.5Z" fill="#3D3D3D"/>
                                </svg>
                            </span>
                            <span className="text">32</span>
                        </li>
                        <li className="d-flex align-items-center gap-1">
                            <span className="img d-flex">
                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M11.125 3C9.83438 3 8.70438 3.555 8 4.49312C7.29562 3.555 6.16563 3 4.875 3C3.84764 3.00116 2.86269 3.40979 2.13624 4.13624C1.40979 4.86269 1.00116 5.84764 1 6.875C1 11.25 7.48688 14.7913 7.76312 14.9375C7.83594 14.9767 7.91732 14.9972 8 14.9972C8.08268 14.9972 8.16406 14.9767 8.23687 14.9375C8.51312 14.7913 15 11.25 15 6.875C14.9988 5.84764 14.5902 4.86269 13.8638 4.13624C13.1373 3.40979 12.1524 3.00116 11.125 3ZM8 13.925C6.85875 13.26 2 10.2306 2 6.875C2.00099 6.11281 2.30421 5.38212 2.84316 4.84316C3.38212 4.30421 4.11281 4.00099 4.875 4C6.09062 4 7.11125 4.6475 7.5375 5.6875C7.57517 5.77921 7.63925 5.85764 7.7216 5.91284C7.80396 5.96804 7.90086 5.99752 8 5.99752C8.09914 5.99752 8.19604 5.96804 8.2784 5.91284C8.36075 5.85764 8.42483 5.77921 8.4625 5.6875C8.88875 4.64562 9.90938 4 11.125 4C11.8872 4.00099 12.6179 4.30421 13.1568 4.84316C13.6958 5.38212 13.999 6.11281 14 6.875C14 10.2256 9.14 13.2594 8 13.925Z" fill="#3D3D3D"/>
                                </svg>
                            </span>
                            <span className="text">25</span>
                        </li>
                   </ul>
                </div>
            </div>
        </div>
        <div className="ven">
            <EventHosts />
        </div>
    </div>
  )
}

export default DetailsElectronicsLeft