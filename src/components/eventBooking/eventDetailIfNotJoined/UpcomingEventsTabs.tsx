"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import UpcomingImg from "../../../../public/images/events-upcoming-img.png"
import UpcomingImg1 from "../../../../public/images/events-events-tabs-01.png"
import UpcomingImg2 from "../../../../public/images/events-events-tabs-02.png"
import UpcomingImg3 from "../../../../public/images/events-events-tabs-03.png"
import UpcomingImg4 from "../../../../public/images/events-events-tabs-04.png"
import UpcomingImg5 from "../../../../public/images/events-events-tabs-05.png"
import EventsHot from "../../../../public/images/Events-Hot.png"
import EventsIntersted01 from "../../../../public/images/events-intersted-person-01.png"
import EventsIntersted02 from "../../../../public/images/events-intersted-person-02.png"
import EventsIntersted03 from "../../../../public/images/events-intersted-person-03.png"
import 'bootstrap/dist/css/bootstrap.min.css';
import Link from "next/link";


const UpcomingEventsTabs = () => {
  return (
    <div className='upcoming-events-sec pt-4'>
        <div className="heading-head">
            <h2>Suggested Communities</h2>
        </div>
        <Swiper
          slidesPerView={3.1}
          spaceBetween={16}
          breakpoints={{
            300: { slidesPerView: 1.1, spaceBetween: 8 },
            767: { slidesPerView: 1.6 },
            1024: { slidesPerView: 2.8 },
            1200: { slidesPerView: 3.1 },
          }}
          modules={[Pagination, Navigation]}
          className="upcoming-slider"
        >
          <SwiperSlide>
            <div className='box-card'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                            <Link href="" className="left-img">
                                <Image src={EventsHot} alt=""></Image>
                            </Link>
                            <Link href="" className="right-img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940"/></svg>
                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                            <div className="date-box">
                                <h6>10 June</h6>
                            </div>
                            <ul className="listing-btn d-flex align-items-center gap-2">
                                <li>
                                    <span className="purple-txet-btn">Music</span>
                                </li>
                                <li>
                                    <span className="green-txet-btn">Paid</span>
                                </li>
                            </ul>
                        </div>
                        <div className="txet-box-bottom">
                            <h3>International Band Music</h3>
                            <ul className="d-flex align-items-center gap-1">
                                <li>Ave Accra, Ghana </li>
                                <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                <li><span className="text-purple">678</span> Seats Left</li>
                                <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                <li>From <span className="text-purple">$20</span></li>
                            </ul>
                            <h4>By <span className="text-purple">Clarity Music</span></h4>
                            <div className="intrested-person d-flex align-items-center justify-content-between gap-2">
                                <ul className="d-flex align-items-center position-relative">
                                    <li>
                                        <Image src={EventsIntersted01} alt=""></Image>
                                    </li>
                                    <li>
                                        <Image src={EventsIntersted02} alt=""></Image>
                                    </li>
                                    <li>
                                        <Image src={EventsIntersted03} alt=""></Image>
                                    </li>
                                    <li>
                                        +50 Interested
                                    </li>
                                </ul>
                                <Link href="" className="btn btn-primary d-flex align-items-center gap-2 justify-content-center">
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" stroke-miterlimit="10"/><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    <span>Interested</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg1} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                            <Link href="" className="left-img">
                                <Image src={EventsHot} alt=""></Image>
                            </Link>
                            <Link href="" className="right-img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940"/></svg>
                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                            <div className="date-box">
                                <h6>10 June</h6>
                            </div>
                            <ul className="listing-btn d-flex align-items-center gap-2">
                                <li>
                                    <span className="purple-txet-btn">Music</span>
                                </li>
                                <li>
                                    <span className="green-txet-btn">Paid</span>
                                </li>
                            </ul>
                        </div>
                        <div className="txet-box-bottom">
                            <h3>International Band Music</h3>
                            <ul className="d-flex align-items-center gap-1">
                                <li>Ave Accra, Ghana </li>
                                <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                <li><span className="text-purple">678</span> Seats Left</li>
                                <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                <li>From <span className="text-purple">$20</span></li>
                            </ul>
                            <h4>By <span className="text-purple">Clarity Music</span></h4>
                            <div className="intrested-person d-flex align-items-center justify-content-between gap-2">
                                <ul className="d-flex align-items-center position-relative">
                                    <li>
                                        <Image src={EventsIntersted01} alt=""></Image>
                                    </li>
                                    <li>
                                        <Image src={EventsIntersted02} alt=""></Image>
                                    </li>
                                    <li>
                                        <Image src={EventsIntersted03} alt=""></Image>
                                    </li>
                                    <li>
                                        +50 Interested
                                    </li>
                                </ul>
                                <Link href="" className="btn btn-primary d-flex align-items-center gap-2 justify-content-center">
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" stroke-miterlimit="10"/><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    <span>Interested</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg2} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                            <Link href="" className="left-img">
                                <Image src={EventsHot} alt=""></Image>
                            </Link>
                            <Link href="" className="right-img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940"/></svg>
                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                            <div className="date-box">
                                <h6>10 June</h6>
                            </div>
                            <ul className="listing-btn d-flex align-items-center gap-2">
                                <li>
                                    <span className="purple-txet-btn">Music</span>
                                </li>
                                <li>
                                    <span className="green-txet-btn">Paid</span>
                                </li>
                            </ul>
                        </div>
                        <div className="txet-box-bottom">
                            <h3>International Band Music</h3>
                            <ul className="d-flex align-items-center gap-1">
                                <li>Ave Accra, Ghana </li>
                                <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                <li><span className="text-purple">678</span> Seats Left</li>
                                <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                <li>From <span className="text-purple">$20</span></li>
                            </ul>
                            <h4>By <span className="text-purple">Clarity Music</span></h4>
                            <div className="intrested-person d-flex align-items-center justify-content-between gap-2">
                                <ul className="d-flex align-items-center position-relative">
                                    <li>
                                        <Image src={EventsIntersted01} alt=""></Image>
                                    </li>
                                    <li>
                                        <Image src={EventsIntersted02} alt=""></Image>
                                    </li>
                                    <li>
                                        <Image src={EventsIntersted03} alt=""></Image>
                                    </li>
                                    <li>
                                        +50 Interested
                                    </li>
                                </ul>
                                <Link href="" className="btn btn-primary d-flex align-items-center gap-2 justify-content-center">
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" stroke-miterlimit="10"/><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    <span>Interested</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg3} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                            <Link href="" className="left-img">
                                <Image src={EventsHot} alt=""></Image>
                            </Link>
                            <Link href="" className="right-img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940"/></svg>
                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                            <div className="date-box">
                                <h6>10 June</h6>
                            </div>
                            <ul className="listing-btn d-flex align-items-center gap-2">
                                <li>
                                    <span className="purple-txet-btn">Music</span>
                                </li>
                                <li>
                                    <span className="green-txet-btn">Paid</span>
                                </li>
                            </ul>
                        </div>
                        <div className="txet-box-bottom">
                            <h3>International Band Music</h3>
                            <ul className="d-flex align-items-center gap-1">
                                <li>Ave Accra, Ghana </li>
                                <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                <li><span className="text-purple">678</span> Seats Left</li>
                                <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                <li>From <span className="text-purple">$20</span></li>
                            </ul>
                            <h4>By <span className="text-purple">Clarity Music</span></h4>
                            <div className="intrested-person d-flex align-items-center justify-content-between gap-2">
                                <ul className="d-flex align-items-center position-relative">
                                    <li>
                                        <Image src={EventsIntersted01} alt=""></Image>
                                    </li>
                                    <li>
                                        <Image src={EventsIntersted02} alt=""></Image>
                                    </li>
                                    <li>
                                        <Image src={EventsIntersted03} alt=""></Image>
                                    </li>
                                    <li>
                                        +50 Interested
                                    </li>
                                </ul>
                                <Link href="" className="btn btn-primary d-flex align-items-center gap-2 justify-content-center">
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" stroke-miterlimit="10"/><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    <span>Interested</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg4} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                            <Link href="" className="left-img">
                                <Image src={EventsHot} alt=""></Image>
                            </Link>
                            <Link href="" className="right-img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940"/></svg>
                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                            <div className="date-box">
                                <h6>10 June</h6>
                            </div>
                            <ul className="listing-btn d-flex align-items-center gap-2">
                                <li>
                                    <span className="purple-txet-btn">Music</span>
                                </li>
                                <li>
                                    <span className="green-txet-btn">Paid</span>
                                </li>
                            </ul>
                        </div>
                        <div className="txet-box-bottom">
                            <h3>International Band Music</h3>
                            <ul className="d-flex align-items-center gap-1">
                                <li>Ave Accra, Ghana </li>
                                <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                <li><span className="text-purple">678</span> Seats Left</li>
                                <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                <li>From <span className="text-purple">$20</span></li>
                            </ul>
                            <h4>By <span className="text-purple">Clarity Music</span></h4>
                            <div className="intrested-person d-flex align-items-center justify-content-between gap-2">
                                <ul className="d-flex align-items-center position-relative">
                                    <li>
                                        <Image src={EventsIntersted01} alt=""></Image>
                                    </li>
                                    <li>
                                        <Image src={EventsIntersted02} alt=""></Image>
                                    </li>
                                    <li>
                                        <Image src={EventsIntersted03} alt=""></Image>
                                    </li>
                                    <li>
                                        +50 Interested
                                    </li>
                                </ul>
                                <Link href="" className="btn btn-primary d-flex align-items-center gap-2 justify-content-center">
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" stroke-miterlimit="10"/><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    <span>Interested</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg5} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                            <Link href="" className="left-img">
                                <Image src={EventsHot} alt=""></Image>
                            </Link>
                            <Link href="" className="right-img">
                                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940"/></svg>
                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                            <div className="date-box">
                                <h6>10 June</h6>
                            </div>
                            <ul className="listing-btn d-flex align-items-center gap-2">
                                <li>
                                    <span className="purple-txet-btn">Music</span>
                                </li>
                                <li>
                                    <span className="green-txet-btn">Paid</span>
                                </li>
                            </ul>
                        </div>
                        <div className="txet-box-bottom">
                            <h3>International Band Music</h3>
                            <ul className="d-flex align-items-center gap-1">
                                <li>Ave Accra, Ghana </li>
                                <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                <li><span className="text-purple">678</span> Seats Left</li>
                                <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                <li>From <span className="text-purple">$20</span></li>
                            </ul>
                            <h4>By <span className="text-purple">Clarity Music</span></h4>
                            <div className="intrested-person d-flex align-items-center justify-content-between gap-2">
                                <ul className="d-flex align-items-center position-relative">
                                    <li>
                                        <Image src={EventsIntersted01} alt=""></Image>
                                    </li>
                                    <li>
                                        <Image src={EventsIntersted02} alt=""></Image>
                                    </li>
                                    <li>
                                        <Image src={EventsIntersted03} alt=""></Image>
                                    </li>
                                    <li>
                                        +50 Interested
                                    </li>
                                </ul>
                                <Link href="" className="btn btn-primary d-flex align-items-center gap-2 justify-content-center">
                                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" stroke-miterlimit="10"/><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    <span>Interested</span>
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </SwiperSlide>
        </Swiper>
    </div>
  )
}

export default UpcomingEventsTabs