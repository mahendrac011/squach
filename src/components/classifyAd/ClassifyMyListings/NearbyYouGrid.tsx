"use client";
import Image from "next/image";
import UpcomingImg01 from "../../../../public/images/classifyCat-01.png";
import UpcomingImg02 from "../../../../public/images/classifyCat-02.png";
import UpcomingImg03 from "../../../../public/images/classifyCat-03.png";
import Link from "next/link";
import EventsHot from "../../../../public/images/Events-Hot.png"
import FeatureIcons from "../../../../public/images/feature-icons.png"

const NearbyYouGrid = () => {
  return (
    <div className='near-grid-classify Recently-viewed'>
      <div className='row'>
        <div className='col-lg-3 col-md-4'>
            <div className='box-card mb-24'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg01} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                            <Link href="" className="left-img">
                                <Image src={FeatureIcons} alt=""></Image>
                            </Link>
                            <Link href="" className="right-img">
                                <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.988281" width="24" height="24" rx="12" fill="#F6F6F6"/><path d="M15.8105 6.79443C17.5088 6.79463 18.8906 8.1787 18.8906 9.89404C18.8906 10.6014 18.7769 11.2536 18.5811 11.8589V11.8618C18.1111 13.3489 17.1457 14.5529 16.0977 15.4536C15.0476 16.356 13.94 16.9313 13.2314 17.1724L13.2266 17.1743C13.1826 17.1898 13.0946 17.2056 12.9844 17.2056C12.8745 17.2055 12.7871 17.1897 12.7432 17.1743L12.7373 17.1724C12.0288 16.9312 10.9218 16.3557 9.87207 15.4536C8.82398 14.5529 7.85859 13.3489 7.38867 11.8618L7.3877 11.8589C7.1919 11.2536 7.07914 10.6013 7.0791 9.89404C7.0791 8.17861 8.46077 6.79449 10.1592 6.79443C11.1599 6.79443 12.0578 7.28085 12.6182 8.02979L12.9844 8.52002L13.3516 8.02979C13.9119 7.28091 14.8099 6.79443 15.8105 6.79443Z" fill="#E03C22" stroke="#E03C22" stroke-width="0.916364"/></svg>

                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2>₦360.00</h2>
                        <h3>Apple iPad Air 128 GB</h3>
                        <ul className="text-para p-0 m-0 list-unstyled d-flex align-items-center justify-content-between gap-3">
                            <li>Lagos, Nigeria</li>
                            <li>0.2 km away</li>
                        </ul>
                        <ul className="d-flex align-items-center justify-content-between text-item-bottom-box list-unstyled">
                            <li>
                                <span className="verified-box d-flex align-items-center gap-1">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A"/><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    Verified
                                </span>
                            </li>
                            <li>
                                <span className="day-to-go text-center d-block">5 Days Ago</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div className='col-lg-3 col-md-4'>
            <div className='box-card mb-24'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg02} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                            <Link href="" className="left-img">
                                <Image src={FeatureIcons} alt=""></Image>
                            </Link>
                            <Link href="" className="right-img">
                                <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.988281" width="24" height="24" rx="12" fill="#F6F6F6"/><path d="M15.8105 6.79443C17.5088 6.79463 18.8906 8.1787 18.8906 9.89404C18.8906 10.6014 18.7769 11.2536 18.5811 11.8589V11.8618C18.1111 13.3489 17.1457 14.5529 16.0977 15.4536C15.0476 16.356 13.94 16.9313 13.2314 17.1724L13.2266 17.1743C13.1826 17.1898 13.0946 17.2056 12.9844 17.2056C12.8745 17.2055 12.7871 17.1897 12.7432 17.1743L12.7373 17.1724C12.0288 16.9312 10.9218 16.3557 9.87207 15.4536C8.82398 14.5529 7.85859 13.3489 7.38867 11.8618L7.3877 11.8589C7.1919 11.2536 7.07914 10.6013 7.0791 9.89404C7.0791 8.17861 8.46077 6.79449 10.1592 6.79443C11.1599 6.79443 12.0578 7.28085 12.6182 8.02979L12.9844 8.52002L13.3516 8.02979C13.9119 7.28091 14.8099 6.79443 15.8105 6.79443Z" fill="#E03C22" stroke="#E03C22" stroke-width="0.916364"/></svg>

                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2>₦360.00</h2>
                        <h3>Toyota Land Cruiser V8 – Powerful & Reliable SUV for Sell</h3>
                        <ul className="text-para p-0 m-0 list-unstyled d-flex align-items-center justify-content-between gap-3">
                            <li>Lagos, Nigeria</li>
                            <li>0.2 km away</li>
                        </ul>
                        <ul className="d-flex align-items-center justify-content-between text-item-bottom-box list-unstyled">
                            <li>
                                <span className="verified-box d-flex align-items-center gap-1">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A"/><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    Verified
                                </span>
                            </li>
                            <li>
                                <span className="day-to-go text-center d-block">5 Days Ago</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div className='col-lg-3 col-md-4'>
            <div className='box-card mb-24'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg01} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-end gap-2">
                            <Link href="" className="right-img">
                                <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.988281" width="24" height="24" rx="12" fill="#F6F6F6"/><path d="M15.8105 6.79443C17.5088 6.79463 18.8906 8.1787 18.8906 9.89404C18.8906 10.6014 18.7769 11.2536 18.5811 11.8589V11.8618C18.1111 13.3489 17.1457 14.5529 16.0977 15.4536C15.0476 16.356 13.94 16.9313 13.2314 17.1724L13.2266 17.1743C13.1826 17.1898 13.0946 17.2056 12.9844 17.2056C12.8745 17.2055 12.7871 17.1897 12.7432 17.1743L12.7373 17.1724C12.0288 16.9312 10.9218 16.3557 9.87207 15.4536C8.82398 14.5529 7.85859 13.3489 7.38867 11.8618L7.3877 11.8589C7.1919 11.2536 7.07914 10.6013 7.0791 9.89404C7.0791 8.17861 8.46077 6.79449 10.1592 6.79443C11.1599 6.79443 12.0578 7.28085 12.6182 8.02979L12.9844 8.52002L13.3516 8.02979C13.9119 7.28091 14.8099 6.79443 15.8105 6.79443Z" fill="#E03C22" stroke="#E03C22" stroke-width="0.916364"/></svg>

                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2>₦360.00</h2>
                        <h3>Apple iPad Air 128 GB</h3>
                        <ul className="text-para p-0 m-0 list-unstyled d-flex align-items-center justify-content-between gap-3">
                            <li>Lagos, Nigeria</li>
                            <li>0.2 km away</li>
                        </ul>
                        <ul className="d-flex align-items-center justify-content-between text-item-bottom-box list-unstyled">
                            <li>
                                <span className="verified-box d-flex align-items-center gap-1">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A"/><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    Verified
                                </span>
                            </li>
                            <li>
                                <span className="day-to-go text-center d-block">5 Days Ago</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div className='col-lg-3 col-md-4'>
            <div className='box-card mb-24'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg02} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-end gap-2">
                            <Link href="" className="right-img">
                                <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.988281" width="24" height="24" rx="12" fill="#F6F6F6"/><path d="M15.8105 6.79443C17.5088 6.79463 18.8906 8.1787 18.8906 9.89404C18.8906 10.6014 18.7769 11.2536 18.5811 11.8589V11.8618C18.1111 13.3489 17.1457 14.5529 16.0977 15.4536C15.0476 16.356 13.94 16.9313 13.2314 17.1724L13.2266 17.1743C13.1826 17.1898 13.0946 17.2056 12.9844 17.2056C12.8745 17.2055 12.7871 17.1897 12.7432 17.1743L12.7373 17.1724C12.0288 16.9312 10.9218 16.3557 9.87207 15.4536C8.82398 14.5529 7.85859 13.3489 7.38867 11.8618L7.3877 11.8589C7.1919 11.2536 7.07914 10.6013 7.0791 9.89404C7.0791 8.17861 8.46077 6.79449 10.1592 6.79443C11.1599 6.79443 12.0578 7.28085 12.6182 8.02979L12.9844 8.52002L13.3516 8.02979C13.9119 7.28091 14.8099 6.79443 15.8105 6.79443Z" fill="#E03C22" stroke="#E03C22" stroke-width="0.916364"/></svg>

                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2>₦360.00</h2>
                        <h3>Toyota Land Cruiser V8 – Powerful & Reliable SUV for Sell</h3>
                        <ul className="text-para p-0 m-0 list-unstyled d-flex align-items-center justify-content-between gap-3">
                            <li>Lagos, Nigeria</li>
                            <li>0.2 km away</li>
                        </ul>
                        <ul className="d-flex align-items-center justify-content-between text-item-bottom-box list-unstyled">
                            <li>
                                <span className="verified-box d-flex align-items-center gap-1">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A"/><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    Verified
                                </span>
                            </li>
                            <li>
                                <span className="day-to-go text-center d-block">5 Days Ago</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div className='col-lg-3 col-md-4'>
            <div className='box-card mb-24'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg01} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-end gap-2">
                            <Link href="" className="right-img">
                                <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.988281" width="24" height="24" rx="12" fill="#F6F6F6"/><path d="M15.8105 6.79443C17.5088 6.79463 18.8906 8.1787 18.8906 9.89404C18.8906 10.6014 18.7769 11.2536 18.5811 11.8589V11.8618C18.1111 13.3489 17.1457 14.5529 16.0977 15.4536C15.0476 16.356 13.94 16.9313 13.2314 17.1724L13.2266 17.1743C13.1826 17.1898 13.0946 17.2056 12.9844 17.2056C12.8745 17.2055 12.7871 17.1897 12.7432 17.1743L12.7373 17.1724C12.0288 16.9312 10.9218 16.3557 9.87207 15.4536C8.82398 14.5529 7.85859 13.3489 7.38867 11.8618L7.3877 11.8589C7.1919 11.2536 7.07914 10.6013 7.0791 9.89404C7.0791 8.17861 8.46077 6.79449 10.1592 6.79443C11.1599 6.79443 12.0578 7.28085 12.6182 8.02979L12.9844 8.52002L13.3516 8.02979C13.9119 7.28091 14.8099 6.79443 15.8105 6.79443Z" fill="#E03C22" stroke="#E03C22" stroke-width="0.916364"/></svg>

                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2>₦360.00</h2>
                        <h3>Apple iPad Air 128 GB</h3>
                        <ul className="text-para p-0 m-0 list-unstyled d-flex align-items-center justify-content-between gap-3">
                            <li>Lagos, Nigeria</li>
                            <li>0.2 km away</li>
                        </ul>
                        <ul className="d-flex align-items-center justify-content-between text-item-bottom-box list-unstyled">
                            <li>
                                <span className="verified-box d-flex align-items-center gap-1">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A"/><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    Verified
                                </span>
                            </li>
                            <li>
                                <span className="day-to-go text-center d-block">5 Days Ago</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div className='col-lg-3 col-md-4'>
            <div className='box-card mb-24'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg02} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-end gap-2">
                            <Link href="" className="right-img">
                                <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.988281" width="24" height="24" rx="12" fill="#F6F6F6"/><path d="M15.8105 6.79443C17.5088 6.79463 18.8906 8.1787 18.8906 9.89404C18.8906 10.6014 18.7769 11.2536 18.5811 11.8589V11.8618C18.1111 13.3489 17.1457 14.5529 16.0977 15.4536C15.0476 16.356 13.94 16.9313 13.2314 17.1724L13.2266 17.1743C13.1826 17.1898 13.0946 17.2056 12.9844 17.2056C12.8745 17.2055 12.7871 17.1897 12.7432 17.1743L12.7373 17.1724C12.0288 16.9312 10.9218 16.3557 9.87207 15.4536C8.82398 14.5529 7.85859 13.3489 7.38867 11.8618L7.3877 11.8589C7.1919 11.2536 7.07914 10.6013 7.0791 9.89404C7.0791 8.17861 8.46077 6.79449 10.1592 6.79443C11.1599 6.79443 12.0578 7.28085 12.6182 8.02979L12.9844 8.52002L13.3516 8.02979C13.9119 7.28091 14.8099 6.79443 15.8105 6.79443Z" fill="#E03C22" stroke="#E03C22" stroke-width="0.916364"/></svg>

                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2>₦360.00</h2>
                        <h3>Toyota Land Cruiser V8 – Powerful & Reliable SUV for Sell</h3>
                        <ul className="text-para p-0 m-0 list-unstyled d-flex align-items-center justify-content-between gap-3">
                            <li>Lagos, Nigeria</li>
                            <li>0.2 km away</li>
                        </ul>
                        <ul className="d-flex align-items-center justify-content-between text-item-bottom-box list-unstyled">
                            <li>
                                <span className="verified-box d-flex align-items-center gap-1">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A"/><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    Verified
                                </span>
                            </li>
                            <li>
                                <span className="day-to-go text-center d-block">5 Days Ago</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div className='col-lg-3 col-md-4'>
            <div className='box-card mb-24'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg01} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-end gap-2">
                            <Link href="" className="right-img">
                                <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.988281" width="24" height="24" rx="12" fill="#F6F6F6"/><path d="M15.8105 6.79443C17.5088 6.79463 18.8906 8.1787 18.8906 9.89404C18.8906 10.6014 18.7769 11.2536 18.5811 11.8589V11.8618C18.1111 13.3489 17.1457 14.5529 16.0977 15.4536C15.0476 16.356 13.94 16.9313 13.2314 17.1724L13.2266 17.1743C13.1826 17.1898 13.0946 17.2056 12.9844 17.2056C12.8745 17.2055 12.7871 17.1897 12.7432 17.1743L12.7373 17.1724C12.0288 16.9312 10.9218 16.3557 9.87207 15.4536C8.82398 14.5529 7.85859 13.3489 7.38867 11.8618L7.3877 11.8589C7.1919 11.2536 7.07914 10.6013 7.0791 9.89404C7.0791 8.17861 8.46077 6.79449 10.1592 6.79443C11.1599 6.79443 12.0578 7.28085 12.6182 8.02979L12.9844 8.52002L13.3516 8.02979C13.9119 7.28091 14.8099 6.79443 15.8105 6.79443Z" fill="#E03C22" stroke="#E03C22" stroke-width="0.916364"/></svg>

                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2>₦360.00</h2>
                        <h3>Apple iPad Air 128 GB</h3>
                        <ul className="text-para p-0 m-0 list-unstyled d-flex align-items-center justify-content-between gap-3">
                            <li>Lagos, Nigeria</li>
                            <li>0.2 km away</li>
                        </ul>
                        <ul className="d-flex align-items-center justify-content-between text-item-bottom-box list-unstyled">
                            <li>
                                <span className="verified-box d-flex align-items-center gap-1">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A"/><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    Verified
                                </span>
                            </li>
                            <li>
                                <span className="day-to-go text-center d-block">5 Days Ago</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div className='col-lg-3 col-md-4'>
            <div className='box-card mb-24'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg02} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-end gap-2">
                            <Link href="" className="right-img">
                                <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.988281" width="24" height="24" rx="12" fill="#F6F6F6"/><path d="M15.8105 6.79443C17.5088 6.79463 18.8906 8.1787 18.8906 9.89404C18.8906 10.6014 18.7769 11.2536 18.5811 11.8589V11.8618C18.1111 13.3489 17.1457 14.5529 16.0977 15.4536C15.0476 16.356 13.94 16.9313 13.2314 17.1724L13.2266 17.1743C13.1826 17.1898 13.0946 17.2056 12.9844 17.2056C12.8745 17.2055 12.7871 17.1897 12.7432 17.1743L12.7373 17.1724C12.0288 16.9312 10.9218 16.3557 9.87207 15.4536C8.82398 14.5529 7.85859 13.3489 7.38867 11.8618L7.3877 11.8589C7.1919 11.2536 7.07914 10.6013 7.0791 9.89404C7.0791 8.17861 8.46077 6.79449 10.1592 6.79443C11.1599 6.79443 12.0578 7.28085 12.6182 8.02979L12.9844 8.52002L13.3516 8.02979C13.9119 7.28091 14.8099 6.79443 15.8105 6.79443Z" fill="#E03C22" stroke="#E03C22" stroke-width="0.916364"/></svg>

                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2>₦360.00</h2>
                        <h3>Toyota Land Cruiser V8 – Powerful & Reliable SUV for Sell</h3>
                        <ul className="text-para p-0 m-0 list-unstyled d-flex align-items-center justify-content-between gap-3">
                            <li>Lagos, Nigeria</li>
                            <li>0.2 km away</li>
                        </ul>
                        <ul className="d-flex align-items-center justify-content-between text-item-bottom-box list-unstyled">
                            <li>
                                <span className="verified-box d-flex align-items-center gap-1">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A"/><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    Verified
                                </span>
                            </li>
                            <li>
                                <span className="day-to-go text-center d-block">5 Days Ago</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div className='col-lg-3 col-md-4'>
            <div className='box-card mb-24'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg01} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-end gap-2">
                            <Link href="" className="right-img">
                                <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.988281" width="24" height="24" rx="12" fill="#F6F6F6"/><path d="M15.8105 6.79443C17.5088 6.79463 18.8906 8.1787 18.8906 9.89404C18.8906 10.6014 18.7769 11.2536 18.5811 11.8589V11.8618C18.1111 13.3489 17.1457 14.5529 16.0977 15.4536C15.0476 16.356 13.94 16.9313 13.2314 17.1724L13.2266 17.1743C13.1826 17.1898 13.0946 17.2056 12.9844 17.2056C12.8745 17.2055 12.7871 17.1897 12.7432 17.1743L12.7373 17.1724C12.0288 16.9312 10.9218 16.3557 9.87207 15.4536C8.82398 14.5529 7.85859 13.3489 7.38867 11.8618L7.3877 11.8589C7.1919 11.2536 7.07914 10.6013 7.0791 9.89404C7.0791 8.17861 8.46077 6.79449 10.1592 6.79443C11.1599 6.79443 12.0578 7.28085 12.6182 8.02979L12.9844 8.52002L13.3516 8.02979C13.9119 7.28091 14.8099 6.79443 15.8105 6.79443Z" fill="#E03C22" stroke="#E03C22" stroke-width="0.916364"/></svg>

                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2>₦360.00</h2>
                        <h3>Apple iPad Air 128 GB</h3>
                        <ul className="text-para p-0 m-0 list-unstyled d-flex align-items-center justify-content-between gap-3">
                            <li>Lagos, Nigeria</li>
                            <li>0.2 km away</li>
                        </ul>
                        <ul className="d-flex align-items-center justify-content-between text-item-bottom-box list-unstyled">
                            <li>
                                <span className="verified-box d-flex align-items-center gap-1">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A"/><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    Verified
                                </span>
                            </li>
                            <li>
                                <span className="day-to-go text-center d-block">5 Days Ago</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div className='col-lg-3 col-md-4'>
            <div className='box-card mb-24'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg02} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-end gap-2">
                            <Link href="" className="right-img">
                                <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.988281" width="24" height="24" rx="12" fill="#F6F6F6"/><path d="M15.8105 6.79443C17.5088 6.79463 18.8906 8.1787 18.8906 9.89404C18.8906 10.6014 18.7769 11.2536 18.5811 11.8589V11.8618C18.1111 13.3489 17.1457 14.5529 16.0977 15.4536C15.0476 16.356 13.94 16.9313 13.2314 17.1724L13.2266 17.1743C13.1826 17.1898 13.0946 17.2056 12.9844 17.2056C12.8745 17.2055 12.7871 17.1897 12.7432 17.1743L12.7373 17.1724C12.0288 16.9312 10.9218 16.3557 9.87207 15.4536C8.82398 14.5529 7.85859 13.3489 7.38867 11.8618L7.3877 11.8589C7.1919 11.2536 7.07914 10.6013 7.0791 9.89404C7.0791 8.17861 8.46077 6.79449 10.1592 6.79443C11.1599 6.79443 12.0578 7.28085 12.6182 8.02979L12.9844 8.52002L13.3516 8.02979C13.9119 7.28091 14.8099 6.79443 15.8105 6.79443Z" fill="#E03C22" stroke="#E03C22" stroke-width="0.916364"/></svg>

                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2>₦360.00</h2>
                        <h3>Toyota Land Cruiser V8 – Powerful & Reliable SUV for Sell</h3>
                        <ul className="text-para p-0 m-0 list-unstyled d-flex align-items-center justify-content-between gap-3">
                            <li>Lagos, Nigeria</li>
                            <li>0.2 km away</li>
                        </ul>
                        <ul className="d-flex align-items-center justify-content-between text-item-bottom-box list-unstyled">
                            <li>
                                <span className="verified-box d-flex align-items-center gap-1">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A"/><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    Verified
                                </span>
                            </li>
                            <li>
                                <span className="day-to-go text-center d-block">5 Days Ago</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div className='col-lg-3 col-md-4'>
            <div className='box-card mb-24'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg01} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-end gap-2">
                            <Link href="" className="right-img">
                                <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.988281" width="24" height="24" rx="12" fill="#F6F6F6"/><path d="M15.8105 6.79443C17.5088 6.79463 18.8906 8.1787 18.8906 9.89404C18.8906 10.6014 18.7769 11.2536 18.5811 11.8589V11.8618C18.1111 13.3489 17.1457 14.5529 16.0977 15.4536C15.0476 16.356 13.94 16.9313 13.2314 17.1724L13.2266 17.1743C13.1826 17.1898 13.0946 17.2056 12.9844 17.2056C12.8745 17.2055 12.7871 17.1897 12.7432 17.1743L12.7373 17.1724C12.0288 16.9312 10.9218 16.3557 9.87207 15.4536C8.82398 14.5529 7.85859 13.3489 7.38867 11.8618L7.3877 11.8589C7.1919 11.2536 7.07914 10.6013 7.0791 9.89404C7.0791 8.17861 8.46077 6.79449 10.1592 6.79443C11.1599 6.79443 12.0578 7.28085 12.6182 8.02979L12.9844 8.52002L13.3516 8.02979C13.9119 7.28091 14.8099 6.79443 15.8105 6.79443Z" fill="#E03C22" stroke="#E03C22" stroke-width="0.916364"/></svg>

                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2>₦360.00</h2>
                        <h3>Apple iPad Air 128 GB</h3>
                        <ul className="text-para p-0 m-0 list-unstyled d-flex align-items-center justify-content-between gap-3">
                            <li>Lagos, Nigeria</li>
                            <li>0.2 km away</li>
                        </ul>
                        <ul className="d-flex align-items-center justify-content-between text-item-bottom-box list-unstyled">
                            <li>
                                <span className="verified-box d-flex align-items-center gap-1">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A"/><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    Verified
                                </span>
                            </li>
                            <li>
                                <span className="day-to-go text-center d-block">5 Days Ago</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
        <div className='col-lg-3 col-md-4'>
            <div className='box-card mb-24'>
                <div className="card-box-items">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg02} alt=""></Image> 
                        </div>
                        <div className="hot-box d-flex align-items-center justify-content-end gap-2">
                            <Link href="" className="right-img">
                                <svg width="25" height="24" viewBox="0 0 25 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.988281" width="24" height="24" rx="12" fill="#F6F6F6"/><path d="M15.8105 6.79443C17.5088 6.79463 18.8906 8.1787 18.8906 9.89404C18.8906 10.6014 18.7769 11.2536 18.5811 11.8589V11.8618C18.1111 13.3489 17.1457 14.5529 16.0977 15.4536C15.0476 16.356 13.94 16.9313 13.2314 17.1724L13.2266 17.1743C13.1826 17.1898 13.0946 17.2056 12.9844 17.2056C12.8745 17.2055 12.7871 17.1897 12.7432 17.1743L12.7373 17.1724C12.0288 16.9312 10.9218 16.3557 9.87207 15.4536C8.82398 14.5529 7.85859 13.3489 7.38867 11.8618L7.3877 11.8589C7.1919 11.2536 7.07914 10.6013 7.0791 9.89404C7.0791 8.17861 8.46077 6.79449 10.1592 6.79443C11.1599 6.79443 12.0578 7.28085 12.6182 8.02979L12.9844 8.52002L13.3516 8.02979C13.9119 7.28091 14.8099 6.79443 15.8105 6.79443Z" fill="#E03C22" stroke="#E03C22" stroke-width="0.916364"/></svg>

                            </Link>
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <h2>₦360.00</h2>
                        <h3>Toyota Land Cruiser V8 – Powerful & Reliable SUV for Sell</h3>
                        <ul className="text-para p-0 m-0 list-unstyled d-flex align-items-center justify-content-between gap-3">
                            <li>Lagos, Nigeria</li>
                            <li>0.2 km away</li>
                        </ul>
                        <ul className="d-flex align-items-center justify-content-between text-item-bottom-box list-unstyled">
                            <li>
                                <span className="verified-box d-flex align-items-center gap-1">
                                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A"/><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    Verified
                                </span>
                            </li>
                            <li>
                                <span className="day-to-go text-center d-block">5 Days Ago</span>
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
      </div>
    </div>
  )
}

export default NearbyYouGrid