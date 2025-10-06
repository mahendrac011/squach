"use client";

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import {
  Grid,
  Navigation,
  Pagination,
  Mousewheel,
  Keyboard,
  Thumbs,
  FreeMode,
} from "swiper/modules";
import Link from "next/link";


import WelcomeofferImg1 from '../../../public/images/welcome-offer-img-1.jpg'
import WelcomeofferImg2 from '../../../public/images/welcome-offer-img-2.jpg'
import WelcomeofferImg3 from '../../../public/images/welcome-offer-img-3.jpg'


const TopRatedYou = () => {
  return (
    <div className='topRatedYou mt-0 pt-0'>
        <div className='container'>
            <div className='px-40 innerTopRatedYou'>
                <div className='block-header'>
                  <div className='d-flex align-item-center'>
                    <h2 className='heading02 m-0'>Top rated near you</h2>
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

                <div className='topratedyou-slider'>
                <Swiper
                    slidesPerView={3}
                    mousewheel={true}
                    keyboard={true}
                    // modules={[Mousewheel, Keyboard, Navigation]}
                    navigation={{
                      prevEl: ".prev-button-1",
                      nextEl: ".next-button-1",
                    }}
                    spaceBetween={10}
                    breakpoints={{
                        320: {
                        slidesPerView: 2.2,
                        spaceBetween: 5,
                        },
                        768: {
                        slidesPerView: 2.2,
                        spaceBetween: 10,
                        },
                        890: {
                        slidesPerView: 3.3,
                        spaceBetween: 10,
                        },
                        1200: {
                        slidesPerView: 4.3,
                        spaceBetween: 20,
                        },
                    }}
                    className="topratedyou-sec"
                    >
                        <SwiperSlide>
                            <div className="topratedyou-box">
                                <div className="topratedyou-item" >
                                    <div className="img-box position-relative">
                                        <Image src={WelcomeofferImg1} alt="" />
                                        <div className="icons-img">
                                            <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.3168 18.0826C11.0335 18.1826 10.5668 18.1826 10.2835 18.0826C7.8668 17.2576 2.4668 13.8159 2.4668 7.98255C2.4668 5.40755 4.5418 3.32422 7.10013 3.32422C8.6168 3.32422 9.95846 4.05755 10.8001 5.19089C11.6418 4.05755 12.9918 3.32422 14.5001 3.32422C17.0585 3.32422 19.1335 5.40755 19.1335 7.98255C19.1335 13.8159 13.7335 17.2576 11.3168 18.0826Z" stroke="#454545" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                        </div>
                                        <div className="text-img-box">
                                            <h2>FLAT DEAL <br />50% oFF</h2>
                                            <p>above  ₵249</p>
                                        </div>
                                    </div>
                                
                                    <div className="text-box">
                                        <h6>Buka Restaurant</h6>
                                        <ul>
                                            <li>
                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"/><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"/></svg> 4.2</li>
                                            <li>25-30 mins </li>
                                        </ul>
                                        <p>Burger, Beverages, Cush...</p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="topratedyou-box">
                                <div className="topratedyou-item" >
                                    <div className="img-box position-relative">
                                        <Image src={WelcomeofferImg1} alt="" />
                                        <div className="icons-img">
                                            <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.3168 18.0826C11.0335 18.1826 10.5668 18.1826 10.2835 18.0826C7.8668 17.2576 2.4668 13.8159 2.4668 7.98255C2.4668 5.40755 4.5418 3.32422 7.10013 3.32422C8.6168 3.32422 9.95846 4.05755 10.8001 5.19089C11.6418 4.05755 12.9918 3.32422 14.5001 3.32422C17.0585 3.32422 19.1335 5.40755 19.1335 7.98255C19.1335 13.8159 13.7335 17.2576 11.3168 18.0826Z" stroke="#454545" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                        </div>
                                        <div className="text-img-box">
                                            <h2>FLAT DEAL <br />50% oFF</h2>
                                            <p>above  ₵249</p>
                                        </div>
                                    </div>
                                
                                    <div className="text-box">
                                        <h6>Buka Restaurant</h6>
                                        <ul>
                                            <li>
                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"/><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"/></svg> 4.2</li>
                                            <li>25-30 mins </li>
                                        </ul>
                                        <p>Burger, Beverages, Cush...</p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="topratedyou-box">
                                <div className="topratedyou-item" >
                                    <div className="img-box position-relative">
                                        <Image src={WelcomeofferImg3} alt="" />
                                        <div className="icons-img">
                                            <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.3168 18.0826C11.0335 18.1826 10.5668 18.1826 10.2835 18.0826C7.8668 17.2576 2.4668 13.8159 2.4668 7.98255C2.4668 5.40755 4.5418 3.32422 7.10013 3.32422C8.6168 3.32422 9.95846 4.05755 10.8001 5.19089C11.6418 4.05755 12.9918 3.32422 14.5001 3.32422C17.0585 3.32422 19.1335 5.40755 19.1335 7.98255C19.1335 13.8159 13.7335 17.2576 11.3168 18.0826Z" stroke="#454545" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                        </div>
                                        <div className="text-img-box">
                                            <h2>FLAT DEAL <br />50% oFF</h2>
                                            <p>above  ₵249</p>
                                        </div>
                                    </div>
                                
                                    <div className="text-box">
                                        <h6>Santoku</h6>
                                        <ul>
                                            <li>
                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"/><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"/></svg> 4.2</li>
                                            <li>25-30 mins </li>
                                        </ul>
                                        <p>Japanese, Mughlai Birya...</p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="topratedyou-box">
                                <div className="topratedyou-item" >
                                    <div className="img-box position-relative">
                                        <Image src={WelcomeofferImg2} alt="" />
                                        <div className="icons-img">
                                            <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.3168 18.0826C11.0335 18.1826 10.5668 18.1826 10.2835 18.0826C7.8668 17.2576 2.4668 13.8159 2.4668 7.98255C2.4668 5.40755 4.5418 3.32422 7.10013 3.32422C8.6168 3.32422 9.95846 4.05755 10.8001 5.19089C11.6418 4.05755 12.9918 3.32422 14.5001 3.32422C17.0585 3.32422 19.1335 5.40755 19.1335 7.98255C19.1335 13.8159 13.7335 17.2576 11.3168 18.0826Z" stroke="#454545" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                        </div>
                                        <div className="text-img-box">
                                            <h2>FLAT DEAL <br />50% oFF</h2>
                                            <p>above  ₵249</p>
                                        </div>
                                    </div>
                                
                                    <div className="text-box">
                                        <h6>La Chaumiere</h6>
                                        <ul>
                                            <li>
                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"/><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"/></svg> 4.2</li>
                                            <li>25-30 mins </li>
                                        </ul>
                                        <p>French cuisine</p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="topratedyou-box">
                                <div className="topratedyou-item" >
                                    <div className="img-box position-relative">
                                        <Image src={WelcomeofferImg1} alt="" />
                                        <div className="icons-img">
                                            <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.3168 18.0826C11.0335 18.1826 10.5668 18.1826 10.2835 18.0826C7.8668 17.2576 2.4668 13.8159 2.4668 7.98255C2.4668 5.40755 4.5418 3.32422 7.10013 3.32422C8.6168 3.32422 9.95846 4.05755 10.8001 5.19089C11.6418 4.05755 12.9918 3.32422 14.5001 3.32422C17.0585 3.32422 19.1335 5.40755 19.1335 7.98255C19.1335 13.8159 13.7335 17.2576 11.3168 18.0826Z" stroke="#454545" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                        </div>
                                        <div className="text-img-box">
                                            <h2>FLAT DEAL <br />50% oFF</h2>
                                            <p>above  ₵249</p>
                                        </div>
                                    </div>
                                
                                    <div className="text-box">
                                        <h6>Buka Restaurant</h6>
                                        <ul>
                                            <li>
                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"/><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"/></svg> 4.2</li>
                                            <li>25-30 mins </li>
                                        </ul>
                                        <p>Burger, Beverages, Cush...</p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="topratedyou-box">
                                <div className="topratedyou-item" >
                                    <div className="img-box position-relative">
                                        <Image src={WelcomeofferImg1} alt="" />
                                        <div className="icons-img">
                                            <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.3168 18.0826C11.0335 18.1826 10.5668 18.1826 10.2835 18.0826C7.8668 17.2576 2.4668 13.8159 2.4668 7.98255C2.4668 5.40755 4.5418 3.32422 7.10013 3.32422C8.6168 3.32422 9.95846 4.05755 10.8001 5.19089C11.6418 4.05755 12.9918 3.32422 14.5001 3.32422C17.0585 3.32422 19.1335 5.40755 19.1335 7.98255C19.1335 13.8159 13.7335 17.2576 11.3168 18.0826Z" stroke="#454545" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                        </div>
                                        <div className="text-img-box">
                                            <h2>FLAT DEAL <br />50% oFF</h2>
                                            <p>above  ₵249</p>
                                        </div>
                                    </div>
                                
                                    <div className="text-box">
                                        <h6>Buka Restaurant</h6>
                                        <ul>
                                            <li>
                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"/><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"/></svg> 4.2</li>
                                            <li>25-30 mins </li>
                                        </ul>
                                        <p>Burger, Beverages, Cush...</p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="topratedyou-box">
                                <div className="topratedyou-item" >
                                    <div className="img-box position-relative">
                                        <Image src={WelcomeofferImg3} alt="" />
                                        <div className="icons-img">
                                            <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.3168 18.0826C11.0335 18.1826 10.5668 18.1826 10.2835 18.0826C7.8668 17.2576 2.4668 13.8159 2.4668 7.98255C2.4668 5.40755 4.5418 3.32422 7.10013 3.32422C8.6168 3.32422 9.95846 4.05755 10.8001 5.19089C11.6418 4.05755 12.9918 3.32422 14.5001 3.32422C17.0585 3.32422 19.1335 5.40755 19.1335 7.98255C19.1335 13.8159 13.7335 17.2576 11.3168 18.0826Z" stroke="#454545" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                        </div>
                                        <div className="text-img-box">
                                            <h2>FLAT DEAL <br />50% oFF</h2>
                                            <p>above  ₵249</p>
                                        </div>
                                    </div>
                                
                                    <div className="text-box">
                                        <h6>Santoku</h6>
                                        <ul>
                                            <li>
                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"/><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"/></svg> 4.2</li>
                                            <li>25-30 mins </li>
                                        </ul>
                                        <p>Japanese, Mughlai Birya...</p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                        <SwiperSlide>
                            <div className="topratedyou-box">
                                <div className="topratedyou-item" >
                                    <div className="img-box position-relative">
                                        <Image src={WelcomeofferImg2} alt="" />
                                        <div className="icons-img">
                                            <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.3168 18.0826C11.0335 18.1826 10.5668 18.1826 10.2835 18.0826C7.8668 17.2576 2.4668 13.8159 2.4668 7.98255C2.4668 5.40755 4.5418 3.32422 7.10013 3.32422C8.6168 3.32422 9.95846 4.05755 10.8001 5.19089C11.6418 4.05755 12.9918 3.32422 14.5001 3.32422C17.0585 3.32422 19.1335 5.40755 19.1335 7.98255C19.1335 13.8159 13.7335 17.2576 11.3168 18.0826Z" stroke="#454545" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/></svg>
                                        </div>
                                        <div className="text-img-box">
                                            <h2>FLAT DEAL <br />50% oFF</h2>
                                            <p>above  ₵249</p>
                                        </div>
                                    </div>
                                
                                    <div className="text-box">
                                        <h6>La Chaumiere</h6>
                                        <ul>
                                            <li>
                                                <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="7" cy="7.74219" r="7" fill="#DB8AE8"/><path d="M7.67356 4.4399L8.358 5.80878C8.45133 5.99934 8.70022 6.18212 8.91022 6.21712L10.1508 6.42323C10.9441 6.55545 11.1308 7.13101 10.5591 7.69878L9.59467 8.66323C9.43133 8.82656 9.34189 9.14156 9.39244 9.36712L9.66856 10.561C9.88633 11.506 9.38467 11.8716 8.54856 11.3777L7.38578 10.6893C7.17578 10.5649 6.82967 10.5649 6.61578 10.6893L5.453 11.3777C4.62078 11.8716 4.11522 11.5021 4.333 10.561L4.60911 9.36712C4.65967 9.14156 4.57022 8.82656 4.40689 8.66323L3.44245 7.69878C2.87467 7.13101 3.05745 6.55545 3.85078 6.42323L5.09133 6.21712C5.29745 6.18212 5.54633 5.99934 5.63967 5.80878L6.32411 4.4399C6.69745 3.69712 7.30411 3.69712 7.67356 4.4399Z" fill="white"/></svg> 4.2</li>
                                            <li>25-30 mins </li>
                                        </ul>
                                        <p>French cuisine</p>
                                    </div>
                                </div>
                            </div>
                        </SwiperSlide>
                    </Swiper>
                    
                </div>
            </div>
        </div>
    </div>
  )
}

export default TopRatedYou