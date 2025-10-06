"use client";
import Image from "next/image";
import Link from "next/link";


import Button from 'react-bootstrap/Button';
import Offcanvas from 'react-bootstrap/Offcanvas';

import SimpleBar from "simplebar-react";
import "simplebar-react/dist/simplebar.min.css"

import Dropdown from 'react-bootstrap/Dropdown';

import CloseModal from "../../../../public/images/close-modal.png";


import { Swiper, SwiperSlide } from 'swiper/react';
import { Pagination } from "swiper/modules";
import 'swiper/css';
import 'swiper/css/grid';
import 'swiper/css/pagination';
import "swiper/css/navigation";
import { Grid, Navigation } from 'swiper/modules';

import './Home.css';

import Logo from '../../public/images/LogoMainPage.png'
import Travel from '../../public/images/travel.png'
import Food from '../../public/images/food.png'
import Stay from '../../public/images/stay.png'
import Grocery from '../../public/images/Grocery.png'
import Dining from '../../public/images/Dining.png'

import SquchLogo from '../../public/images/squch-logo.svg'
import QRCODE from '../../public/images/app-qr-code.png'
import GetappLogo from '../../public/images/logo-get-app.svg'

import CardImg1 from '../../public/images/home-card-img-1.png'
import CardImg2 from '../../public/images/home-card-img-2.png'
import CardImg3 from '../../public/images/home-card-img-3.png'
import CardImg4 from '../../public/images/home-card-img-4.png'
import CardImg5 from '../../public/images/home-card-img-5.png'


import ImageFood1 from "../../public/images/food-img-1.png";
import ImageFood2 from "../../public/images/food-img-2.png";
import ImageFood3 from "../../public/images/food-img-3.png";
import ImageFood4 from "../../public/images/food-img-4.png";
import ImageFood5 from "../../public/images/food-img-5.png";
import ImageFood6 from "../../public/images/food-img-6.png";
import ImageFood7 from "../../public/images/food-img-7.png";
import ImageFood8 from "../../public/images/food-img-8.png";
import ImageFood9 from "../../public/images/food-img-9.png";
import ImageFood10 from "../../public/images/food-img-10.png";
import ImageFood11 from "../../public/images/food-img-11.png";
import ImageFood12 from "../../public/images/food-img-12.png";
import ImageFood13 from "../../public/images/food-img-13.png";
import ImageFood14 from "../../public/images/food-img-14.png";
import ImageFood15 from "../../public/images/food-img-15.png";
import ImageFood16 from "../../public/images/food-img-16.png";

import RideShare from "../../public/images/Ride_Share.png";
import BusTickets from "../../public/images/Bus_Tickets.png";
import SquchStay from "../../public/images/stay.png";
import SquchMart from "../../public/images/Mart.png";
import SquchAds from "../../public/images/Squch_Ads.png";
import SquchEvents from "../../public/images/Events.png";
import FoodDelivery from "../../public/images/Food_Delivery.png";
import SquchDineout from "../../public/images/Dineout.png";
import popularH1 from "../../public/images/PopularH01.png";
import popularH2 from "../../public/images/PopularH02.png";
import popularH3 from "../../public/images/PopularH03.png";
import popularH4 from "../../public/images/PopularH04.png";
import Chips from "../../public/images/Chips.png";
import IceCream from "../../public/images/Ice_Cream.png";
import Chocolate from "../../public/images/Chocolates.png";
import NoodlesPasta from "../../public/images/Noodles_Pasta.png";
import FrozenFood from "../../public/images/Frozen_Food.png";
import Cereal from "../../public/images/Cereals.png";
import BiscuitsCakes from "../../public/images/Biscuits_Cakes.png";
import Ricedals from "../../public/images/Rice_Dals.png";
import MeatSeafood from "../../public/images/Meat_Seafood.png";
import Teacoffee from "../../public/images/Tea_Coffee.png";
import Bathbody from "../../public/images/Bath_Body.png";
import Femininehygiene from "../../public/images/Feminine_Hygiene.png";
import Bread from "../../public/images/Bakery.png"
import HairCare from "../../public/images/Hair_Care.png"
import UpcomingImg from "../../public/images/events-upcoming-img.png"
import EventsHot from "../../public/images/Events-Hot.png"
import EventsIntersted01 from "../../public/images/events-intersted-person-01.png"
import EventsIntersted02 from "../../public/images/events-intersted-person-02.png"
import EventsIntersted03 from "../../public/images/events-intersted-person-03.png"
import ImagesDestination1 from "../../public/images/top-destinations-img-1.jpg";
import ImagesDestination2 from "../../public/images/top-destinations-img-2.jpg";
import ImagesDestination3 from "../../public/images/top-destinations-img-3.jpg";
import UpcomingImg01 from "../../public/images/classifyCat-01.png";
import UpcomingImg02 from "../../public/images/classifyCat-02.png";
import UpcomingImg03 from "../../public/images/classifyCat-03.png";
import FeatureIcons from "../../public/images/feature-icons.png"
import GalleryAmbience from "../../public/images/gallery-ambience-img-1.jpg";
import GalleryAmbience1 from "../../public/images/gallery-ambience-img-2.jpg";
import GalleryAmbience2 from "../../public/images/gallery-ambience-img-3.jpg";
import GalleryAmbience3 from "../../public/images/gallery-ambience-img-4.jpg";





import { useState, useEffect } from "react";
import ModalLogin from "./ModalLogin";
import ModalOtpVerification from "./ModalOtpVerification";
import ModalSignupByEmail from "./ModalSignupByEmail";



export default function Home() {
  const [showModalLogin, setModalLogin] = useState(false);
  const [showOtpVerification, setOtpVerification] = useState(false);

  const [showModalSignin, setModalSignin] = useState(false);

  const [isActive, setIsActive] = useState(false);

  useEffect(() => {
    if (isActive) {
      document.body.classList.add("open-menu");
    } else {
      document.body.classList.remove("open-menu");
    }
  }, [isActive]);



  return (
    <>
      <header className="header">
        <div className="container-fluid">
          <div className="d-flex align-items-center">
            <div className="logo me-auto">
              <Link href="">
                <Image alt="" src={SquchLogo}></Image>
              </Link>
            </div>
            <div className="header-right">
              <div className="offcanvas-header d-md-none justify-content-between border-bottom" onClick={() => setIsActive(!isActive)}>
                <div className="header-close ms-auto">
                  <i className="bi bi-x-lg"></i>
                </div>
              </div>
              <nav className="flex-grow-1">
                <ul className="menu-navbar-nav m-0 list-unstyled d-flex align-items-center">
                  <li className="nav-item">
                    <Link href="" onClick={() => setModalSignin(true)}>Partner with us</Link>
                  </li>
                  <li className="nav-item">
                    <Link href="">Squch Corporate</Link>
                  </li>
                </ul>
              </nav>
            </div>
            <div className="user-auth">
              <ul className="list-unstyled m-0 d-flex align-items-center">
                <li className="nav-item">
                  <Link href="" onClick={() => setOtpVerification(true)} className="btn btn-primary btn-get-app">Get the App
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" clipRule="evenodd" d="M1.5971 1.07224C1.59898 1.53247 1.97358 1.90404 2.43381 1.9022L8.67149 1.87692L0.698487 9.9148C0.374362 10.2416 0.3765 10.7692 0.703262 11.0933C1.03002 11.4174 1.55764 11.4153 1.88176 11.0885L9.85476 3.05065L9.88004 9.28833C9.88191 9.74854 10.2565 10.1201 10.7167 10.1183C11.1769 10.1164 11.5485 9.74178 11.5467 9.28158L11.5133 1.03206C11.5124 0.811075 11.4237 0.599442 11.2668 0.443806C11.1099 0.28817 10.8976 0.201207 10.6766 0.20212L2.42704 0.235547C1.96683 0.2374 1.59522 0.612026 1.5971 1.07224Z" fill="#262626" />
                    </svg>
                  </Link>
                </li>
                <li className="nav-item">
                  <Link href="" className="btn btn-primary" onClick={() => setModalLogin(true)} >Sign in</Link>
                </li>
              </ul>
            </div>
            <button className="btn mobile-nav mobile-toggle d-md-none" onClick={() => setIsActive(!isActive)}>
              <span className="bar1"></span>
              <span className="bar2"></span>
              <span className="bar3"></span>
            </button>
          </div>
        </div>
      </header>
      <div className="block-overlay"></div>
      <div className="banner-main">
        <div className="card-top">
          <div className="container">
            <div className="home-banner-text">
              <h1 className="banner-title w-800">Everything You Need, <br />
                Seamlessly Connected in One App</h1>
            </div>
            <div className="search-container">
              <div className="location">
                <Dropdown align={'start'}>
                  <Dropdown.Toggle variant="light">
                    <span className="d-flex align-items-center">
                      <span className="icon-map">
                        <svg width="24" height="25" viewBox="0 0 24 25" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path d="M12 14.9386C9.87 14.9386 8.13 13.2086 8.13 11.0686C8.13 8.92855 9.87 7.20855 12 7.20855C14.13 7.20855 15.87 8.93855 15.87 11.0786C15.87 13.2186 14.13 14.9386 12 14.9386ZM12 8.70855C10.7 8.70855 9.63 9.76855 9.63 11.0786C9.63 12.3886 10.69 13.4486 12 13.4486C13.31 13.4486 14.37 12.3886 14.37 11.0786C14.37 9.76855 13.3 8.70855 12 8.70855Z" fill="#652669" />
                          <path d="M12 23.5286C10.52 23.5286 9.02999 22.9686 7.86999 21.8586C4.91999 19.0186 1.65999 14.4886 2.88999 9.09855C3.99999 4.20855 8.26999 2.01855 12 2.01855C12 2.01855 12 2.01855 12.01 2.01855C15.74 2.01855 20.01 4.20855 21.12 9.10855C22.34 14.4986 19.08 19.0186 16.13 21.8586C14.97 22.9686 13.48 23.5286 12 23.5286ZM12 3.51855C9.08999 3.51855 5.34999 5.06855 4.35999 9.42855C3.27999 14.1386 6.23999 18.1986 8.91999 20.7686C10.65 22.4386 13.36 22.4386 15.09 20.7686C17.76 18.1986 20.72 14.1386 19.66 9.42855C18.66 5.06855 14.91 3.51855 12 3.51855Z" fill="#652669" />
                        </svg>
                      </span>
                      <span className="m-0">Location, City & Street</span>
                    </span>
                  </Dropdown.Toggle>
                  <Dropdown.Menu>
                    <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                    <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                    <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                  </Dropdown.Menu>
                </Dropdown>
              </div>

              <div className="search-area">
                <div className="icon-search">
                  <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.2562 17.6289C14.6285 17.6289 18.1729 14.0845 18.1729 9.71224C18.1729 5.33999 14.6285 1.79557 10.2562 1.79557C5.88395 1.79557 2.33954 5.33999 2.33954 9.71224C2.33954 14.0845 5.88395 17.6289 10.2562 17.6289Z" stroke="#171717" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M19.0062 18.4622L17.3395 16.7956" stroke="#171717" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <input type="text" className="form-control" placeholder="Search anything..." />
                <button className="icon-mike btn">
                  <svg width="21" height="21" viewBox="0 0 21 21" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M10.6729 13.0456C12.5145 13.0456 14.0062 11.5539 14.0062 9.71224V5.12891C14.0062 3.28724 12.5145 1.79557 10.6729 1.79557C8.83121 1.79557 7.33954 3.28724 7.33954 5.12891V9.71224C7.33954 11.5539 8.83121 13.0456 10.6729 13.0456Z" stroke="#FB7E6A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M4.29785 8.17057V9.58724C4.29785 13.1039 7.15619 15.9622 10.6729 15.9622C14.1895 15.9622 17.0479 13.1039 17.0479 9.58724V8.17057" stroke="#FB7E6A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9.51453 5.48724C10.2645 5.21224 11.0812 5.21224 11.8312 5.48724" stroke="#FB7E6A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M10.0062 7.2539C10.4478 7.13724 10.9062 7.13724 11.3478 7.2539" stroke="#FB7E6A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M10.6729 15.9622V18.4622" stroke="#FB7E6A" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
        <div className="card-bottom">
          {/* <SimpleBar style={{ maxWidth: "100%", overflowX: "auto" }}>
            <ul className="d-flex list-unstyled home-card-list">
              <li><Link href="" className="card-home">
                <div className="card-text">
                  <h3 className="card-text-ttl">Cab</h3>
                  <p>Book your ride</p>
                </div>
                <div className="home-cardImg">
                  <Image src={CardImg1} alt="" />
                </div>
              </Link>
              </li>
              <li>
                <Link href="/squchHome/busbooking" className="card-home">
                  <div className="card-text">
                    <h3 className="card-text-ttl">Travel</h3>
                    <p>Book your Tickets</p>
                  </div>
                  <div className="home-cardImg">
                    <Image src={CardImg2} alt="" />
                  </div>
                </Link>
              </li>
              <li>
                <Link href="/squchHome/Accommdation" className="card-home">
                  <div className="card-text">
                    <h3 className="card-text-ttl">STAY</h3>
                    <p>Book your accomodation</p>
                  </div>
                  <div className="home-cardImg">
                    <Image src={CardImg3} alt="" />
                  </div>
                </Link>
              </li>
              <li>
                <Link href="/squchHome/mart" className="card-home">
                  <div className="card-text">
                    <h3 className="card-text-ttl">mart</h3>
                    <p>Order your grocery</p>
                  </div>
                  <div className="home-cardImg">
                    <Image src={CardImg4} alt="" />
                  </div>
                </Link>
              </li>
              <li>
                <Link href="" className="card-home">
                  <div className="card-text">
                    <h3 className="card-text-ttl">events</h3>
                    <p>get your entertainment </p>
                  </div>
                  <div className="home-cardImg">
                    <Image src={CardImg5} alt="" />
                  </div>
                </Link>
              </li>
              <li>
                <Link href="" className="card-home">
                  <div className="card-text">
                    <h3 className="card-text-ttl">Squch ADS</h3>
                    <p>Feature services in a sale</p>
                  </div>
                  <div className="home-cardImg">
                    <Image src={CardImg5} alt="" />
                  </div>
                </Link>
              </li>
            </ul>
          </SimpleBar> */}
          <div className="container-fluid">
            <div className="row">
              <div className="col-lg-3 col-md-4 col-6 mb-4">
                <Link href="" className="squchCard d-block w-100"> <Image src={RideShare} alt="Rideshare" className="w-100 h-auto" /> </Link>
              </div>
              <div className="col-lg-3 col-md-4 col-6 mb-4">
                <Link href="" className="squchCard d-block w-100"> <Image src={BusTickets} alt="BusTickets" className="w-100 h-auto" /> </Link>
              </div>
              <div className="col-lg-3 col-md-4 col-6 mb-4">
                <Link href="" className="squchCard d-block w-100"> <Image src={SquchStay} alt="SquchStay" className="w-100 h-auto" /> </Link>
              </div>
              <div className="col-lg-3 col-md-4 col-6 mb-4">
                <Link href="" className="squchCard d-block w-100"> <Image src={SquchMart} alt="SquchMart" className="w-100 h-auto" /> </Link>
              </div>
              <div className="col-lg-3 col-md-4 col-6 mb-4">
                <Link href="" className="squchCard d-block w-100"> <Image src={SquchAds} alt="SquchAds" className="w-100 h-auto" /> </Link>
              </div>
              <div className="col-lg-3 col-md-4 col-6 mb-4">
                <Link href="" className="squchCard d-block w-100"> <Image src={SquchEvents} alt="SquchEvents" className="w-100 h-auto" /> </Link>
              </div>
              <div className="col-lg-3 col-md-4 col-6 mb-4">
                <Link href="" className="squchCard d-block w-100"> <Image src={FoodDelivery} alt="FoodDelivery" className="w-100 h-auto" /> </Link>
              </div>
              <div className="col-lg-3 col-md-4 col-6 mb-4">
                <Link href="" className="squchCard d-block w-100"> <Image src={SquchDineout} alt="SquchDineout" className="w-100 h-auto" /> </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
      {/* Food Delivery Items details */}
      <section className="SquchHome_Food sec-our-best-food slider-arrow">
        <div className="container-fluid">
          <div className='block-header'>
            <div className='d-flex align-item-center'>
              <h2 className='heading02 text-capitalize m-0'>Your Favorite Meal Is Just a Click Away</h2>
              <div className='ms-auto'>
                <Link href="" className='link'>
                  View All
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M1.59857 1.34873C1.60045 1.80895 1.97505 2.18053 2.43527 2.17869L8.67295 2.15341L0.699952 10.1913C0.375827 10.518 0.377965 11.0457 0.704726 11.3698C1.03149 11.6939 1.5591 11.6918 1.88323 11.365L9.85623 3.32714L9.88151 9.56482C9.88337 10.025 10.258 10.3966 10.7182 10.3948C11.1784 10.3929 11.55 10.0183 11.5481 9.55807L11.5147 1.30855C11.5138 1.08756 11.4252 0.875932 11.2683 0.720295C11.1114 0.564659 10.899 0.477696 10.678 0.478609L2.42851 0.512037C1.96829 0.51389 1.59669 0.888515 1.59857 1.34873Z" fill="#652669" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
          <div className="swiper-food-container">
            <Swiper
              slidesPerView={8}
              grid={{
                rows: 2,
                fill: 'row',
              }}
              spaceBetween={30}
              pagination={{
                clickable: true,
              }}
              navigation={{
                prevEl: ".prev-button",
                nextEl: ".next-button",
              }}
              breakpoints={{
                300: {
                  slidesPerView: 3,
                  grid: {
                    rows: 2,
                    fill: 'row',
                  },
                },
                768: {
                  slidesPerView: 4,
                  grid: {
                    rows: 2,
                    fill: 'row',
                  },
                },
                1024: {
                  slidesPerView: 6,
                  grid: {
                    rows: 2,
                    fill: 'row',
                  },
                },
                1280: {
                  slidesPerView: 8,
                  grid: {
                    rows: 2,
                    fill: 'row',
                  },
                },
              }}

              modules={[Grid, Navigation]}
              className="slider-best-food"
            >
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood1} alt="" />
                  </div>
                  <p>Pizza</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood2} alt="" />
                  </div>
                  <p>Shake</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood3} alt="" />
                  </div>
                  <p>Biryani</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood4} alt="" />
                  </div>
                  <p>Rolls</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood5} alt="" />
                  </div>
                  <p>Pasta</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood6} alt="" />
                  </div>
                  <p>Burger</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood7} alt="" />
                  </div>
                  <p>Salad</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood8} alt="" />
                  </div>
                  <p>BBQ</p>
                </Link>
              </SwiperSlide>

              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood9} alt="" />
                  </div>
                  <p>See Food</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood10} alt="" />
                  </div>
                  <p>Lamb</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood11} alt="" />
                  </div>
                  <p>Dessert</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood12} alt="" />
                  </div>
                  <p>Ice-cream</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood13} alt="" />
                  </div>
                  <p>Cake</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood14} alt="" />
                  </div>
                  <p>Pie</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood15} alt="" />
                  </div>
                  <p>Cake</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood16} alt="" />
                  </div>
                  <p>pastry</p>
                </Link>
              </SwiperSlide>

              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood1} alt="" />
                  </div>
                  <p>Pizza</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood2} alt="" />
                  </div>
                  <p>Shake</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood3} alt="" />
                  </div>
                  <p>Biryani</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood4} alt="" />
                  </div>
                  <p>Rolls</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood5} alt="" />
                  </div>
                  <p>Pasta</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood6} alt="" />
                  </div>
                  <p>Burger</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood7} alt="" />
                  </div>
                  <p>Salad</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={ImageFood8} alt="" />
                  </div>
                  <p>BBQ</p>
                </Link>
              </SwiperSlide>

            </Swiper>
            <button className="prev-button" aria-label="Previous">
              <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.74023 16.6582L2.22793 10.1459C1.45884 9.37682 1.45884 8.11831 2.22793 7.34922L8.74023 0.836914" stroke="#292D32" strokeWidth="1.45163" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <button className="next-button" aria-label="Next">
              <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.51709 16.6582L8.02939 10.1459C8.79848 9.37682 8.79848 8.11831 8.02939 7.34922L1.51709 0.836914" stroke="#292D32" strokeWidth="1.45163" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </section>
      {/* Stay slider details start */}
      <section className="SquchHome_Stay">
        <div className="container-fluid">
          <div className="multislider-sec">
            <div className="">
              <div className="inner-multislider md:px-3">
                <div className='block-header'>
                  <div className='d-flex align-item-center'>
                    <h2 className='heading02 text-capitalize m-0'>Discover Top-Rated Places to Stay</h2>
                    <div className='ms-auto'>
                      <Link href="" className='link'>
                        View All
                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                          <path fillRule="evenodd" clipRule="evenodd" d="M1.59857 1.34873C1.60045 1.80895 1.97505 2.18053 2.43527 2.17869L8.67295 2.15341L0.699952 10.1913C0.375827 10.518 0.377965 11.0457 0.704726 11.3698C1.03149 11.6939 1.5591 11.6918 1.88323 11.365L9.85623 3.32714L9.88151 9.56482C9.88337 10.025 10.258 10.3966 10.7182 10.3948C11.1784 10.3929 11.55 10.0183 11.5481 9.55807L11.5147 1.30855C11.5138 1.08756 11.4252 0.875932 11.2683 0.720295C11.1114 0.564659 10.899 0.477696 10.678 0.478609L2.42851 0.512037C1.96829 0.51389 1.59669 0.888515 1.59857 1.34873Z" fill="#652669" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </div>
                <Swiper
                  slidesPerView={4.8}
                  spaceBetween={24}
                  navigation={{
                    prevEl: ".outer-prev-button",
                    nextEl: ".outer-next-button",
                  }}
                  pagination={{
                    clickable: false,
                  }}
                  breakpoints={{
                    300: { slidesPerView: 1.2, spaceBetween: 10 },
                    550: { slidesPerView: 1.8, spaceBetween: 10 },
                    767: { slidesPerView: 2.8 },
                    1024: { slidesPerView: 3.8 },
                    1200: { slidesPerView: 4.8 },
                  }}
                  modules={[Navigation]}
                  className="outer-popular-slider"
                >
                  <SwiperSlide>
                    <div className="position-relative multislider-com-box">
                      <div className="top-slider position-relative">
                        <Swiper
                          slidesPerView={1}
                          spaceBetween={16}
                          navigation={{
                            prevEl: ".inner-prev-button",
                            nextEl: ".inner-next-button",
                          }}
                          pagination={{
                            clickable: true,
                          }}
                          breakpoints={{
                            300: { slidesPerView: 1 },
                          }}
                          modules={[Pagination, Navigation]}
                          className="inner-popular-slider-first"
                        >
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH1}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2  card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH2}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2 card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH3}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2 card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH4}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2  card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                        </Swiper>
                      </div>
                      <div className="text-box px-3 py-3">
                        <h3 className="">
                          Accra Marriott Hotel, Ghana
                        </h3>
                        <p className="mb-3">
                          640 m drive to Accra Airport (ACC-Kotoka Intl.)
                        </p>
                        <div className="d-flex align-items-center mb-1">
                          <h6 className="d-flex align-items-center align-items-center">
                            ₵12.00
                            <span className="d-block  ">
                              ₵30.00
                            </span>
                          </h6>

                        </div>
                        <div className="d-flex align-items-center justify-content-between mb-1">
                          <p className="">
                            + ₵12 taxes & fees
                          </p>
                          <button className="d-block green-btn">
                            71% off
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="position-relative multislider-com-box">
                      <div className="top-slider position-relative">
                        <Swiper
                          slidesPerView={1}
                          spaceBetween={16}
                          navigation={{
                            prevEl: ".inner-prev-button",
                            nextEl: ".inner-next-button",
                          }}
                          pagination={{
                            clickable: true,
                          }}
                          breakpoints={{
                            300: { slidesPerView: 1 },
                          }}
                          modules={[Pagination, Navigation]}
                          className="inner-popular-slider-second"
                        >
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH2}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2  card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH1}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2 card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH3}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2 card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH4}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2 card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                        </Swiper>
                      </div>
                      <div className="text-box px-3 py-3">
                        <h3 className="">
                          Accra Marriott Hotel, Ghana
                        </h3>
                        <p className="mb-3">
                          640 m drive to Accra Airport (ACC-Kotoka Intl.)
                        </p>
                        <div className="d-flex align-items-center align-items-center mb-1">
                          <h6 className="d-flex align-items-center align-items-center">
                            ₵12.00<span className="d-block">
                              ₵30.00
                            </span>
                          </h6>

                        </div>
                        <div className="d-flex align-items-center justify-content-between mb-1">
                          <p className="">
                            + ₵12 taxes & fees
                          </p>
                          <button className="d-block green-btn">
                            71% off
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="position-relative multislider-com-box">
                      <div className="top-slider position-relative">
                        <Swiper
                          slidesPerView={1}
                          spaceBetween={16}
                          navigation={{
                            prevEl: ".inner-prev-button",
                            nextEl: ".inner-next-button",
                          }}
                          pagination={{
                            clickable: true,
                          }}
                          breakpoints={{
                            300: { slidesPerView: 1 },
                          }}
                          modules={[Pagination, Navigation]}
                          className="inner-popular-slider-third"
                        >
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH3}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2 card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH2}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2  card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH1}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2 card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH4}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2  card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                        </Swiper>
                      </div>
                      <div className="text-box px-3 py-3">
                        <h3 className="">
                          Accra Marriott Hotel, Ghana
                        </h3>
                        <p className="mb-3">
                          640 m drive to Accra Airport (ACC-Kotoka Intl.)
                        </p>
                        <div className="d-flex align-items-center mb-1">
                          <h6 className="d-flex align-items-center align-items-center">
                            ₵12.00
                            <span className="d-block  ">
                              ₵30.00
                            </span>
                          </h6>

                        </div>
                        <div className="d-flex align-items-center justify-content-between mb-1">
                          <p className="">
                            + ₵12 taxes & fees
                          </p>
                          <button className="d-block green-btn">
                            71% off
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="position-relative multislider-com-box">
                      <div className="top-slider position-relative">
                        <Swiper
                          slidesPerView={1}
                          spaceBetween={16}
                          navigation={{
                            prevEl: ".inner-prev-button",
                            nextEl: ".inner-next-button",
                          }}
                          pagination={{
                            clickable: true,
                          }}
                          breakpoints={{
                            300: { slidesPerView: 1 },
                          }}
                          modules={[Pagination, Navigation]}
                          className="inner-popular-slider-fourth"
                        >
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH4}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2  card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH2}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2 card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH3}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2  card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH1}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2  card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                        </Swiper>
                      </div>
                      <div className="text-box px-3 py-3">
                        <h3 className="">
                          Accra Marriott Hotel, Ghana
                        </h3>
                        <p className="mb-3">
                          640 m drive to Accra Airport (ACC-Kotoka Intl.)
                        </p>
                        <div className="d-flex align-items-center mb-1">
                          <h6 className="d-flex align-items-center align-items-center">
                            ₵12.00
                            <span className="d-block  ">
                              ₵30.00
                            </span>
                          </h6>
                        </div>
                        <div className="d-flex align-items-center justify-content-between mb-1">
                          <p className="">
                            + ₵12 taxes & fees
                          </p>
                          <button className="d-block green-btn">
                            71% off
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                  <SwiperSlide>
                    <div className="position-relative multislider-com-box">
                      <div className="top-slider position-relative">
                        <Swiper
                          slidesPerView={1}
                          spaceBetween={16}
                          navigation={{
                            prevEl: ".inner-prev-button",
                            nextEl: ".inner-next-button",
                          }}
                          pagination={{
                            clickable: true,
                          }}
                          breakpoints={{
                            300: { slidesPerView: 1 },
                          }}
                          modules={[Pagination, Navigation]}
                          className="inner-popular-slider-fourth"
                        >
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH4}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2  card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH2}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2 card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH3}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2  card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                          <SwiperSlide>
                            <div className="multislider-box">
                              <div className="">
                                <div className="position-relative">
                                  <div className="img-box">
                                    <Image
                                      src={popularH1}
                                      alt=""
                                      className="w-100 object-cover d-d-block"
                                    />
                                  </div>
                                  <div className="position-absolute z-2  card-heart-box">
                                    <ul className="d-flex align-items-center gap-1 ">
                                      <li>
                                        <svg
                                          width="19"
                                          height="18"
                                          viewBox="0 0 19 18"
                                          fill="none"
                                          xmlns="http://www.w3.org/2000/svg"
                                        >
                                          <circle
                                            cx="9.39453"
                                            cy="9"
                                            r="9"
                                            fill="#DB8AE8"
                                          />
                                          <path
                                            d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                            fill="white"
                                          />
                                        </svg>
                                      </li>
                                      <li className="text-slider">
                                        4.2 (24)
                                      </li>
                                    </ul>
                                  </div>
                                  <div className="position-absolute z-2 right-card-box">
                                    <Link
                                      href=""
                                      className=""
                                    >
                                      <svg
                                        width="21"
                                        height="20"
                                        viewBox="0 0 21 20"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <path
                                          d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                          stroke="#454545"
                                          strokeWidth="1.5"
                                          strokeLinecap="round"
                                          strokeLinejoin="round"
                                        />
                                      </svg>
                                    </Link>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </SwiperSlide>
                        </Swiper>
                      </div>
                      <div className="text-box px-3 py-3">
                        <h3 className="">
                          Accra Marriott Hotel, Ghana
                        </h3>
                        <p className="mb-3">
                          640 m drive to Accra Airport (ACC-Kotoka Intl.)
                        </p>
                        <div className="d-flex align-items-center mb-1">
                          <h6 className="d-flex align-items-center align-items-center">
                            ₵12.00
                            <span className="d-block  ">
                              ₵30.00
                            </span>
                          </h6>
                        </div>
                        <div className="d-flex align-items-center justify-content-between mb-1">
                          <p className="">
                            + ₵12 taxes & fees
                          </p>
                          <button className="d-block green-btn">
                            71% off
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* Mart slider details start */}
      <section className="SquchHome_Mart sec-our-best-food slider-arrow">
        <div className="container-fluid">
          <div className='block-header'>
            <div className='d-flex align-item-center'>
              <h2 className='heading02 text-capitalize m-0'>Explore popular food options</h2>
              <div className='ms-auto'>
                <Link href="" className='link'>
                  View All
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" clipRule="evenodd" d="M1.59857 1.34873C1.60045 1.80895 1.97505 2.18053 2.43527 2.17869L8.67295 2.15341L0.699952 10.1913C0.375827 10.518 0.377965 11.0457 0.704726 11.3698C1.03149 11.6939 1.5591 11.6918 1.88323 11.365L9.85623 3.32714L9.88151 9.56482C9.88337 10.025 10.258 10.3966 10.7182 10.3948C11.1784 10.3929 11.55 10.0183 11.5481 9.55807L11.5147 1.30855C11.5138 1.08756 11.4252 0.875932 11.2683 0.720295C11.1114 0.564659 10.899 0.477696 10.678 0.478609L2.42851 0.512037C1.96829 0.51389 1.59669 0.888515 1.59857 1.34873Z" fill="#652669" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
          <div className="swiper-food-container">
            <Swiper
              slidesPerView={7}
              grid={{
                rows: 2,
                fill: 'row',
              }}
              spaceBetween={30}
              pagination={{
                clickable: true,
              }}
              navigation={{
                prevEl: ".prev-button",
                nextEl: ".next-button",
              }}
              breakpoints={{
                300: {
                  slidesPerView: 3,
                  grid: {
                    rows: 2,
                    fill: 'row',
                  },
                },
                768: {
                  slidesPerView: 4,
                  grid: {
                    rows: 2,
                    fill: 'row',
                  },
                },
                1024: {
                  slidesPerView: 6,
                  grid: {
                    rows: 2,
                    fill: 'row',
                  },
                },
                1280: {
                  slidesPerView: 7,
                  grid: {
                    rows: 2,
                    fill: 'row',
                  },
                },
              }}

              modules={[Grid, Navigation]}
              className="slider-best-food"
            >
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={Chips} alt="" />
                  </div>
                  <p>Chips</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={IceCream} alt="" />
                  </div>
                  <p>Ice Cream</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={Chocolate} alt="" />
                  </div>
                  <p>Chocolates</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={NoodlesPasta} alt="" />
                  </div>
                  <p>Noodles, Pasta</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={FrozenFood} alt="" />
                  </div>
                  <p>Frozen Food</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={Cereal} alt="" />
                  </div>
                  <p>Cereals</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={BiscuitsCakes} alt="" />
                  </div>
                  <p>Biscuits & Cakes</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={Chips} alt="" />
                  </div>
                  <p>Chips</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={IceCream} alt="" />
                  </div>
                  <p>IceCream</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={Teacoffee} alt="" />
                  </div>
                  <p>Tea Coffee</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={Bathbody} alt="" />
                  </div>
                  <p>Bath Body</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={Femininehygiene} alt="" />
                  </div>
                  <p>Feminine Hygiene</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={Bread} alt="" />
                  </div>
                  <p>Bread</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={Ricedals} alt="" />
                  </div>
                  <p>Rice & Dals</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={MeatSeafood} alt="" />
                  </div>
                  <p>Meat Seafood</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={Teacoffee} alt="" />
                  </div>
                  <p>Tea Coffee</p>
                </Link>
              </SwiperSlide>

              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={Bathbody} alt="" />
                  </div>
                  <p>Bath Body</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={Femininehygiene} alt="" />
                  </div>
                  <p>Feminine Hygiene</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={HairCare} alt="" />
                  </div>
                  <p>Hair Care</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={HairCare} alt="" />
                  </div>
                  <p>Hair Care</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={Cereal} alt="" />
                  </div>
                  <p>Cereal</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={Ricedals} alt="" />
                  </div>
                  <p>Ricedals</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={Bread} alt="" />
                  </div>
                  <p>Bread</p>
                </Link>
              </SwiperSlide>
              <SwiperSlide>
                <Link href="" className="card-best-food">
                  <div className="img-thumb">
                    <Image src={Chocolate} alt="" />
                  </div>
                  <p>Chocolate</p>
                </Link>
              </SwiperSlide>

            </Swiper>
            <button className="prev-button" aria-label="Previous">
              <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8.74023 16.6582L2.22793 10.1459C1.45884 9.37682 1.45884 8.11831 2.22793 7.34922L8.74023 0.836914" stroke="#292D32" strokeWidth="1.45163" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>

            <button className="next-button" aria-label="Next">
              <svg width="10" height="18" viewBox="0 0 10 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M1.51709 16.6582L8.02939 10.1459C8.79848 9.37682 8.79848 8.11831 8.02939 7.34922L1.51709 0.836914" stroke="#292D32" strokeWidth="1.45163" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </div>
      </section>
      {/* Event slider details start */}
      <section className="SqucHome_Events">
        <div className="container-fluid">
          <div className='upcoming-events-sec'>
            <div className='block-header'>
              <div className='d-flex align-item-center'>
                <h2 className='heading02 text-capitalize m-0'> Discover trending events near you </h2>
                <div className='ms-auto'>
                  <Link href="" className='link'>
                    View All
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" clipRule="evenodd" d="M1.59857 1.34873C1.60045 1.80895 1.97505 2.18053 2.43527 2.17869L8.67295 2.15341L0.699952 10.1913C0.375827 10.518 0.377965 11.0457 0.704726 11.3698C1.03149 11.6939 1.5591 11.6918 1.88323 11.365L9.85623 3.32714L9.88151 9.56482C9.88337 10.025 10.258 10.3966 10.7182 10.3948C11.1784 10.3929 11.55 10.0183 11.5481 9.55807L11.5147 1.30855C11.5138 1.08756 11.4252 0.875932 11.2683 0.720295C11.1114 0.564659 10.899 0.477696 10.678 0.478609L2.42851 0.512037C1.96829 0.51389 1.59669 0.888515 1.59857 1.34873Z" fill="#652669" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
            <Swiper
              slidesPerView={3.4}
              spaceBetween={24}
              breakpoints={{
                300: { slidesPerView: 1.2, spaceBetween: 10 },
                550: { slidesPerView: 1.8, spaceBetween: 10 },
                767: { slidesPerView: 2.8 },
                1024: { slidesPerView: 3.8 },
                1200: { slidesPerView: 4.8 },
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
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940" /></svg>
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
                          <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D" /></svg></li>
                          <li><span className="text-purple">678</span> Seats Left</li>
                          <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D" /></svg></li>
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
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" strokeMiterlimit="10" /><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" /></svg>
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
                        <Image src={UpcomingImg} alt=""></Image>
                      </div>
                      <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                        <Link href="" className="left-img">
                          <Image src={EventsHot} alt=""></Image>
                        </Link>
                        <Link href="" className="right-img">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940" /></svg>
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
                          <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D" /></svg></li>
                          <li><span className="text-purple">678</span> Seats Left</li>
                          <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D" /></svg></li>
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
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" strokeMiterlimit="10" /><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" /></svg>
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
                        <Image src={UpcomingImg} alt=""></Image>
                      </div>
                      <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                        <Link href="" className="left-img">
                          <Image src={EventsHot} alt=""></Image>
                        </Link>
                        <Link href="" className="right-img">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940" /></svg>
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
                          <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D" /></svg></li>
                          <li><span className="text-purple">678</span> Seats Left</li>
                          <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D" /></svg></li>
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
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" strokeMiterlimit="10" /><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" /></svg>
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
                        <Image src={UpcomingImg} alt=""></Image>
                      </div>
                      <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                        <Link href="" className="left-img">
                          <Image src={EventsHot} alt=""></Image>
                        </Link>
                        <Link href="" className="right-img">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940" /></svg>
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
                          <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D" /></svg></li>
                          <li><span className="text-purple">678</span> Seats Left</li>
                          <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D" /></svg></li>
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
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" strokeMiterlimit="10" /><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" /></svg>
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
                        <Image src={UpcomingImg} alt=""></Image>
                      </div>
                      <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                        <Link href="" className="left-img">
                          <Image src={EventsHot} alt=""></Image>
                        </Link>
                        <Link href="" className="right-img">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940" /></svg>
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
                          <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D" /></svg></li>
                          <li><span className="text-purple">678</span> Seats Left</li>
                          <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D" /></svg></li>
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
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" strokeMiterlimit="10" /><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" /></svg>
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
                        <Image src={UpcomingImg} alt=""></Image>
                      </div>
                      <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                        <Link href="" className="left-img">
                          <Image src={EventsHot} alt=""></Image>
                        </Link>
                        <Link href="" className="right-img">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940" /></svg>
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
                          <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D" /></svg></li>
                          <li><span className="text-purple">678</span> Seats Left</li>
                          <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D" /></svg></li>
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
                            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M4.36328 10.7039L6.17161 12.1039C6.40495 12.3373 6.92995 12.4539 7.27995 12.4539H9.49662C10.1966 12.4539 10.9549 11.9289 11.1299 11.2289L12.5299 6.97061C12.8216 6.15394 12.2966 5.45394 11.4216 5.45394H9.08828C8.73828 5.45394 8.44661 5.16228 8.50495 4.75394L8.79661 2.88728C8.91328 2.36228 8.56328 1.77894 8.03828 1.60394C7.57161 1.42894 6.98828 1.66228 6.75495 2.01228L4.36328 5.57061" stroke="white" strokeMiterlimit="10" /><path d="M1.38867 10.7044V4.98773C1.38867 4.17106 1.73867 3.87939 2.55534 3.87939H3.13867C3.95534 3.87939 4.30534 4.17106 4.30534 4.98773V10.7044C4.30534 11.5211 3.95534 11.8127 3.13867 11.8127H2.55534C1.73867 11.8127 1.38867 11.5211 1.38867 10.7044Z" stroke="white" strokeLinecap="round" strokeLinejoin="round" /></svg>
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
        </div>
      </section>
      {/* Top Destination slider details start */}
      <section className="Top Destinations sec-our-best-food">
        <div className="container-fluid">
          <div className="trending-slider-sec">
            <div className='block-header'>
              <div className='d-flex align-item-center'>
                <h2 className='heading02 text-capitalize m-0'> Top Destinations for your Next Holiday </h2>
                <div className='ms-auto'>
                  <Link href="" className='link'>
                    View All
                    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path fillRule="evenodd" clipRule="evenodd" d="M1.59857 1.34873C1.60045 1.80895 1.97505 2.18053 2.43527 2.17869L8.67295 2.15341L0.699952 10.1913C0.375827 10.518 0.377965 11.0457 0.704726 11.3698C1.03149 11.6939 1.5591 11.6918 1.88323 11.365L9.85623 3.32714L9.88151 9.56482C9.88337 10.025 10.258 10.3966 10.7182 10.3948C11.1784 10.3929 11.55 10.0183 11.5481 9.55807L11.5147 1.30855C11.5138 1.08756 11.4252 0.875932 11.2683 0.720295C11.1114 0.564659 10.899 0.477696 10.678 0.478609L2.42851 0.512037C1.96829 0.51389 1.59669 0.888515 1.59857 1.34873Z" fill="#652669" />
                    </svg>
                  </Link>
                </div>
              </div>
            </div>
            <div className="position-relative">
              <Swiper
                slidesPerView={3.5}
                spaceBetween={24}
                loop={true}
                pagination={{
                  clickable: true,
                }}
                navigation={{
                  prevEl: ".prev-button-trending",
                  nextEl: ".next-button-trending",
                }}
                breakpoints={{
                  320: {
                    slidesPerView: 1.2,
                    spaceBetween: 10,
                  },
                  550: {
                    slidesPerView: 1.8,
                    spaceBetween: 10,
                  },
                  768: {
                    slidesPerView: 3.8,
                  },
                  1200: {
                    slidesPerView: 4.8,
                  },
                }}
                modules={[Grid, Navigation]}
                className="trending-destination"
              >
                <SwiperSlide>
                  <Link href="" className="slider-trending-box position-relative" >
                    <Image src={ImagesDestination1} alt="Image"
                      className="w-100" />
                    <div className="text-slider-trending-box">
                      <h3>Tokyo</h3>
                    </div>
                  </Link>
                </SwiperSlide>
                <SwiperSlide>
                  <Link href="" className="slider-trending-box position-relative" >
                    <Image src={ImagesDestination2} alt="Image"
                      className="w-100" />
                    <div className="text-slider-trending-box">
                      <h3>New York</h3>
                    </div>
                  </Link>
                </SwiperSlide>
                <SwiperSlide>
                  <Link href="" className="slider-trending-box position-relative" >
                    <Image src={ImagesDestination3} alt="Image" className="w-100" />
                    <div className="text-slider-trending-box">
                      <h3>Taxus</h3>
                    </div>
                  </Link>
                </SwiperSlide>
                <SwiperSlide>
                  <Link href="" className="slider-trending-box position-relative" >
                    <Image src={ImagesDestination1} alt="Image" className="w-100" />
                    <div className="text-slider-trending-box">
                      <h3>Tokyo</h3>
                    </div>
                  </Link>
                </SwiperSlide>
                <SwiperSlide>
                  <Link href="" className="slider-trending-box position-relative" >
                    <Image src={ImagesDestination2} alt="Image" className="w-100" />
                    <div className="text-slider-trending-box">
                      <h3>New York</h3>
                    </div>
                  </Link>
                </SwiperSlide>
                <SwiperSlide>
                  <Link href="" className="slider-trending-box position-relative" >
                    <Image src={ImagesDestination3} alt="Image" className="w-100" />
                    <div className="text-slider-trending-box">
                      <h3>Taxus</h3>
                    </div>
                  </Link>
                </SwiperSlide>
              </Swiper>

            </div>

          </div>
        </div>
      </section>
      {/* DineOut slider details start */}
      <section className="SquchHome_Dineout">
        <div className="container-fluid">
          <div className="multislider-sec">
            <div className="inner-multislider">
              <div className='block-header'>
                <div className='d-flex align-item-center'>
                  <h2 className='heading02 text-capitalize m-0'>Explore popular places to eat and hang out</h2>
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
              <Swiper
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
                    300: { slidesPerView: 1.2, spaceBetween: 10 },
                    550: { slidesPerView: 1.8, spaceBetween: 10 },
                    767: { slidesPerView: 2.8 },
                    1024: { slidesPerView: 3.8 },
                    1200: { slidesPerView: 4.8 },

                }}
                modules={[Navigation]}
                className="outer-popular-slider"
              >
                <SwiperSlide>
                  <div className="position-relative multislider-com-box">
                    <div className="top-slider position-relative">
                      <Swiper
                        slidesPerView={1}
                        spaceBetween={16}
                        navigation={{
                          prevEl: ".inner-prev-button",
                          nextEl: ".inner-next-button",
                        }}
                        pagination={{
                          clickable: true,
                        }}
                        breakpoints={{
                          300: { slidesPerView: 1 },
                        }}
                        modules={[Pagination, Navigation]}
                        className="inner-popular-slider-first"
                      >
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2  card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience1}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2 card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience2}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2 card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience3}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2  card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                      </Swiper>
                    </div>
                    <div className="text-box px-3 py-3">
                      <h3 className="">
                        Buka Restaurant
                      </h3>
                      <h6 className="d-flex align-items-center justify-content-between mb-2">
                        ₵24.00 for two
                        <span className="d-block  ">
                          25-30 mins
                        </span>
                      </h6>

                      <p className="mb-2">Mexican , Italian , African</p>
                      <p className="mb-0">
                        640 m drive to Accra Airport (ACC-Kotoka Intl.)
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="position-relative multislider-com-box">
                    <div className="top-slider position-relative">
                      <Swiper
                        slidesPerView={1}
                        spaceBetween={16}
                        navigation={{
                          prevEl: ".inner-prev-button",
                          nextEl: ".inner-next-button",
                        }}
                        pagination={{
                          clickable: true,
                        }}
                        breakpoints={{
                          300: { slidesPerView: 1 },
                        }}
                        modules={[Pagination, Navigation]}
                        className="inner-popular-slider-second"
                      >
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2  card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience1}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2 card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience2}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2 card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience3}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2 card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                      </Swiper>
                    </div>
                    <div className="text-box px-3 py-3">
                      <h3 className="">
                        Santoku
                      </h3>
                      <h6 className="d-flex align-items-center justify-content-between mb-2">
                        ₵24.00 for two
                        <span className="d-block  ">
                          25-30 mins
                        </span>
                      </h6>

                      <p className="mb-2">Mexican , Italian , African</p>
                      <p className="mb-0">
                        640 m drive to Accra Airport (ACC-Kotoka Intl.)
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="position-relative multislider-com-box">
                    <div className="top-slider position-relative">
                      <Swiper
                        slidesPerView={1}
                        spaceBetween={16}
                        navigation={{
                          prevEl: ".inner-prev-button",
                          nextEl: ".inner-next-button",
                        }}
                        pagination={{
                          clickable: true,
                        }}
                        breakpoints={{
                          300: { slidesPerView: 1 },
                        }}
                        modules={[Pagination, Navigation]}
                        className="inner-popular-slider-third"
                      >
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2 card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience1}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2  card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience2}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2 card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience3}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2  card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                      </Swiper>
                    </div>
                    <div className="text-box px-3 py-3">
                      <h3 className="">
                        Accra Marriott Hotel, Ghana
                      </h3>
                      <h6 className="d-flex align-items-center justify-content-between mb-2">
                        ₵24.00 for two
                        <span className="d-block  ">
                          25-30 mins
                        </span>
                      </h6>

                      <p className="mb-2">Mexican , Italian , African</p>
                      <p className="mb-0">
                        640 m drive to Accra Airport (ACC-Kotoka Intl.)
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="position-relative multislider-com-box">
                    <div className="top-slider position-relative">
                      <Swiper
                        slidesPerView={1}
                        spaceBetween={16}
                        navigation={{
                          prevEl: ".inner-prev-button",
                          nextEl: ".inner-next-button",
                        }}
                        pagination={{
                          clickable: true,
                        }}
                        breakpoints={{
                          300: { slidesPerView: 1 },
                        }}
                        modules={[Pagination, Navigation]}
                        className="inner-popular-slider-fourth"
                      >
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2  card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience1}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2 card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience2}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2  card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience3}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2  card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                      </Swiper>
                    </div>
                    <div className="text-box px-3 py-3">
                      <h3 className="">
                        Accra Marriott Hotel, Ghana
                      </h3>
                      <h6 className="d-flex align-items-center justify-content-between mb-2">
                        ₵24.00 for two
                        <span className="d-block  ">
                          25-30 mins
                        </span>
                      </h6>

                      <p className="mb-2">Mexican , Italian , African</p>
                      <p className="mb-0">
                        640 m drive to Accra Airport (ACC-Kotoka Intl.)
                      </p>
                    </div>
                  </div>
                </SwiperSlide>
                <SwiperSlide>
                  <div className="position-relative multislider-com-box">
                    <div className="top-slider position-relative">
                      <Swiper
                        slidesPerView={1}
                        spaceBetween={16}
                        navigation={{
                          prevEl: ".inner-prev-button",
                          nextEl: ".inner-next-button",
                        }}
                        pagination={{
                          clickable: true,
                        }}
                        breakpoints={{
                          300: { slidesPerView: 1 },
                        }}
                        modules={[Pagination, Navigation]}
                        className="inner-popular-slider-fourth"
                      >
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2  card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience1}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2 card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience2}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2  card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                        <SwiperSlide>
                          <div className="multislider-box">
                            <div className="">
                              <div className="position-relative">
                                <div className="img-box">
                                  <Image
                                    src={GalleryAmbience3}
                                    alt=""
                                    className="w-100 object-cover d-d-block"
                                  />
                                </div>
                                <div className="position-absolute z-2  card-heart-box">
                                  <ul className="d-flex align-items-center gap-1 ">
                                    <li>
                                      <svg
                                        width="19"
                                        height="18"
                                        viewBox="0 0 19 18"
                                        fill="none"
                                        xmlns="http://www.w3.org/2000/svg"
                                      >
                                        <circle
                                          cx="9.39453"
                                          cy="9"
                                          r="9"
                                          fill="#DB8AE8"
                                        />
                                        <path
                                          d="M10.259 4.75482L11.139 6.51482C11.259 6.75982 11.579 6.99482 11.849 7.03982L13.444 7.30482C14.464 7.47482 14.704 8.21482 13.969 8.94482L12.729 10.1848C12.519 10.3948 12.404 10.7998 12.469 11.0898L12.824 12.6248C13.104 13.8398 12.459 14.3098 11.384 13.6748L9.889 12.7898C9.619 12.6298 9.174 12.6298 8.899 12.7898L7.404 13.6748C6.334 14.3098 5.684 13.8348 5.964 12.6248L6.319 11.0898C6.384 10.7998 6.269 10.3948 6.059 10.1848L4.819 8.94482C4.089 8.21482 4.324 7.47482 5.344 7.30482L6.939 7.03982C7.204 6.99482 7.524 6.75982 7.644 6.51482L8.524 4.75482C9.004 3.79982 9.784 3.79982 10.259 4.75482Z"
                                          fill="white"
                                        />
                                      </svg>
                                    </li>
                                    <li className="text-slider">
                                      4.2 (24)
                                    </li>
                                  </ul>
                                </div>
                                <div className="position-absolute z-2 right-card-box">
                                  <Link
                                    href=""
                                    className=""
                                  >
                                    <svg
                                      width="21"
                                      height="20"
                                      viewBox="0 0 21 20"
                                      fill="none"
                                      xmlns="http://www.w3.org/2000/svg"
                                    >
                                      <path
                                        d="M10.9105 17.3418C10.6272 17.4418 10.1605 17.4418 9.87721 17.3418C7.46055 16.5168 2.06055 13.0752 2.06055 7.24183C2.06055 4.66683 4.13555 2.5835 6.69388 2.5835C8.21055 2.5835 9.55221 3.31683 10.3939 4.45016C11.2355 3.31683 12.5855 2.5835 14.0939 2.5835C16.6522 2.5835 18.7272 4.66683 18.7272 7.24183C18.7272 13.0752 13.3272 16.5168 10.9105 17.3418Z"
                                        stroke="#454545"
                                        strokeWidth="1.5"
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                      />
                                    </svg>
                                  </Link>
                                </div>
                              </div>
                            </div>
                          </div>
                        </SwiperSlide>
                      </Swiper>
                    </div>
                    <div className="text-box px-3 py-3">
                      <h3 className="">
                        Accra Marriott Hotel, Ghana
                      </h3>
                      <h6 className="d-flex align-items-center justify-content-between mb-2">
                        ₵24.00 for two
                        <span className="d-block  ">
                          25-30 mins
                        </span>
                      </h6>

                      <p className="mb-2">Mexican , Italian , African</p>
                      <p className="mb-0">
                        640 m drive to Accra Airport (ACC-Kotoka Intl.)
                      </p>
                    </div>
                  </div>
                </SwiperSlide>

              </Swiper>
            </div>
          </div>
        </div>
      </section>
      {/* Classify Ads slider details start */}
      <section className="SquchHome_ClassifyAds sec-our-best-food">
        <div className="container-fluid">
          <div className='upcoming-events-sec mt-3'>
            <div className='block-header'>
              <div className='d-flex align-item-center'>
                <h2 className='heading02 text-capitalize m-0'>Browse popular classify Ads</h2>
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
            <Swiper
              slidesPerView={4.8}
              spaceBetween={24}
              breakpoints={{
                300: { slidesPerView: 1.2, spaceBetween: 10 },
                550: { slidesPerView: 1.8, spaceBetween: 10  },
                767: { slidesPerView: 2.8 },
                1024: { slidesPerView: 3.8 },
                1200: { slidesPerView: 4.8 },
              }}
              modules={[Pagination, Navigation]}
              className="Recently-viewed"
            >
              <SwiperSlide>
                <div className='box-card'>
                  <div className="card-box-items">
                    <div className="img-items position-relative">
                      <div className="main-img">
                        <Image src={UpcomingImg01} alt=""></Image>
                      </div>
                      <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                        <Link href="" className="left-img">
                          <Image src={EventsHot} alt=""></Image>
                        </Link>
                        <Link href="" className="right-img">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940" /></svg>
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
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A" /><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round" /></svg>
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
              </SwiperSlide>
              <SwiperSlide>
                <div className='box-card'>
                  <div className="card-box-items">
                    <div className="img-items position-relative">
                      <div className="main-img">
                        <Image src={UpcomingImg02} alt=""></Image>
                      </div>
                      <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                        <Link href="" className="left-img">
                          <Image src={EventsHot} alt=""></Image>
                        </Link>
                        <Link href="" className="right-img">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940" /></svg>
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
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A" /><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round" /></svg>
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
              </SwiperSlide>
              <SwiperSlide>
                <div className='box-card'>
                  <div className="card-box-items">
                    <div className="img-items position-relative">
                      <div className="main-img">
                        <Image src={UpcomingImg03} alt=""></Image>
                      </div>
                      <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                        <Link href="" className="left-img">
                          <Image src={FeatureIcons} alt=""></Image>
                        </Link>
                        <Link href="" className="right-img">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940" /></svg>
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
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A" /><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round" /></svg>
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
              </SwiperSlide>
              <SwiperSlide>
                <div className='box-card'>
                  <div className="card-box-items">
                    <div className="img-items position-relative">
                      <div className="main-img">
                        <Image src={UpcomingImg01} alt=""></Image>
                      </div>
                      <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                        <Link href="" className="left-img">
                          <Image src={EventsHot} alt=""></Image>
                        </Link>
                        <Link href="" className="right-img">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940" /></svg>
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
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A" /><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round" /></svg>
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
              </SwiperSlide>
              <SwiperSlide>
                <div className='box-card'>
                  <div className="card-box-items">
                    <div className="img-items position-relative">
                      <div className="main-img">
                        <Image src={UpcomingImg01} alt=""></Image>
                      </div>
                      <div className="hot-box d-flex align-items-center justify-content-between gap-2">
                        <Link href="" className="left-img">
                          <Image src={EventsHot} alt=""></Image>
                        </Link>
                        <Link href="" className="right-img">
                          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M1.33398 6.09143C1.33398 9.33343 4.01398 11.0608 5.97532 12.6074C6.66732 13.1528 7.33398 13.6668 8.00065 13.6668C8.66732 13.6668 9.33398 13.1534 10.026 12.6068C11.988 11.0614 14.6673 9.33343 14.6673 6.09209C14.6673 2.85076 11.0007 0.550092 8.00065 3.66743C5.00065 0.550092 1.33398 2.84943 1.33398 6.09143Z" fill="#F35940" /></svg>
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
                            <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.5" y="0.5" width="11" height="11" rx="5.5" stroke="#20A66A" /><path d="M3 6.81512L4.63452 8.5L9 4" stroke="#20A66A" stroke-linecap="round" stroke-linejoin="round" /></svg>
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
              </SwiperSlide>
            </Swiper>
          </div>
        </div>
      </section>
      {/* Classify Ads slider details end */}
      <div className="sec-get-app">
        <div className="container">
          <div className="d-md-flex align-items-center justify-content-between">
            <div className="flex-grow order-md-2">
              <div className="block-get-app">
                <Image src={GetappLogo} alt="" />
                <h2 className="ttl-get-app">Get the Squch App now!</h2>
                <p>For best offers and discount curated specially for you</p>
              </div>
            </div>
            <div className="imageqr">
              <Image src={QRCODE} alt="" />
            </div>
          </div>
        </div>
      </div>

      <div className="sec-useful-links">
        <div className="container-fluid">
          <div className='block-header'>
            <div className='d-flex align-item-center'>
              <h2 className='heading02 font-32 m-0'>Cities with food delivery</h2>
            </div>
          </div>
          <div className="row">
            <div className="col-6 col-md-4">
              <Link href="" className="link-useful-item">Order food online in Accra</Link>
            </div>
            <div className="col-6 col-md-4">
              <Link href="" className="link-useful-item">Order food online in Kumasi</Link>
            </div>
            <div className="col-6 col-md-4">
              <Link href="" className="link-useful-item">Order food online in Tamale</Link>
            </div>
            <div className="col-6 col-md-4">
              <Link href="" className="link-useful-item">Order food online in Takoradi</Link>
            </div>
            <div className="col-6 col-md-4">
              <Link href="" className="link-useful-item">Order food online in Cape Coast</Link>
            </div>
            <div className="col-6 col-md-4">
              <Link href="" className="link-useful-item">Show More

                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="M2.11266 1.79942C2.11455 2.25964 2.48915 2.63122 2.94937 2.62937L9.18705 2.60409L1.21405 10.642C0.889926 10.9687 0.892064 11.4963 1.21883 11.8205C1.54559 12.1446 2.0732 12.1425 2.39733 11.8157L10.3703 3.77782L10.3956 10.0155C10.3975 10.4757 10.7721 10.8473 11.2323 10.8454C11.6925 10.8436 12.0641 10.469 12.0622 10.0088L12.0288 1.75924C12.0279 1.53825 11.9393 1.32662 11.7824 1.17098C11.6255 1.01534 11.4131 0.92838 11.1921 0.929293L2.94261 0.96272C2.48239 0.964573 2.11079 1.3392 2.11266 1.79942Z" fill="#211332" />
                </svg>

              </Link>
            </div>
          </div>
        </div>

        <div className="container-fluid">
          <div className='block-header'>
            <div className='d-flex align-item-center'>
              <h2 className='heading02 font-32 m-0'>Cities with grocery deliver</h2>
            </div>
          </div>
          <div className="row mb-0">
            <div className="col-6 col-md-4">
              <Link href="" className="link-useful-item">Order food online in Accra</Link>
            </div>
            <div className="col-6 col-md-4">
              <Link href="" className="link-useful-item">Order food online in Kumasi</Link>
            </div>
            <div className="col-6 col-md-4">
              <Link href="" className="link-useful-item">Order food online in Tamale</Link>
            </div>
            <div className="col-6 col-md-4">
              <Link href="" className="link-useful-item">Order food online in Takoradi</Link>
            </div>
            <div className="col-6 col-md-4">
              <Link href="" className="link-useful-item">Order food online in Cape Coast</Link>
            </div>
            <div className="col-6 col-md-4">
              <Link href="" className="link-useful-item">Show More

                <svg width="13" height="13" viewBox="0 0 13 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path fillRule="evenodd" clipRule="evenodd" d="M2.11266 1.79942C2.11455 2.25964 2.48915 2.63122 2.94937 2.62937L9.18705 2.60409L1.21405 10.642C0.889926 10.9687 0.892064 11.4963 1.21883 11.8205C1.54559 12.1446 2.0732 12.1425 2.39733 11.8157L10.3703 3.77782L10.3956 10.0155C10.3975 10.4757 10.7721 10.8473 11.2323 10.8454C11.6925 10.8436 12.0641 10.469 12.0622 10.0088L12.0288 1.75924C12.0279 1.53825 11.9393 1.32662 11.7824 1.17098C11.6255 1.01534 11.4131 0.92838 11.1921 0.929293L2.94261 0.96272C2.48239 0.964573 2.11079 1.3392 2.11266 1.79942Z" fill="#211332" />
                </svg>

              </Link>
            </div>
          </div>
        </div>
      </div>

      <ModalLogin show={showModalLogin} handleClose={() => setModalLogin(false)} />
      <ModalOtpVerification show={showOtpVerification} handleClose={() => setOtpVerification(false)} />
      <ModalSignupByEmail show={showModalSignin} handleClose={() => setModalSignin(false)} />

    </>
  );
}
