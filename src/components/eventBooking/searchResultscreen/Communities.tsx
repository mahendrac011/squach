"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Navigation, Pagination } from "swiper/modules";
import UpcomingImg from "../../../../public/images/events-upcoming-img.png"
import UpcomingImg01 from "../../../../public/images/events-upcoming-img-01.png"
import UpcomingImg02 from "../../../../public/images/events-upcoming-img-02.png"
import EventsIntersted01 from "../../../../public/images/events-intersted-person-01.png"
import EventsIntersted02 from "../../../../public/images/events-intersted-person-02.png"
import EventsIntersted03 from "../../../../public/images/events-intersted-person-03.png"
import EventsLogoSocial from "../../../../public/images/events-logo-social.png"
import EventsLogoClub from "../../../../public/images/events-logo-club.png"
import EventsLogoChana from "../../../../public/images/events-logo-chana.png"
import 'bootstrap/dist/css/bootstrap.min.css';
import Link from "next/link";



const Communities = () => {
  return (
    <div className='upcoming-events-sec pt-4'>
        <div className="heading-head">
            <h2>Communities</h2>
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
            <div className='box-card mb-4'>
                <div className="card-box-items new-cardbox-item">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg} alt=""></Image> 
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                            <div className="logo-box">
                                <Image src={EventsLogoSocial} alt=""></Image> 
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
                        <div className="txet-box-bottom position-relative">
                            <div className="tp-heading-img-top mb-2">
                                <h3>Unity Social Network</h3>
                                <h4>By <strong>John Doe</strong></h4>
                            </div>
                            <p>Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod. Eget lectus nunc id nisl. Aliquam lectus mollis ut sapien nulla eu in semper. Eget molestie eget sit cursus tincidunt molestie sit morbi pharetra. Enim pellentesque aliquam est lectus sit. In nibh volutpat commodo vestibulum purus duis augue. Sodales morbi eget sapien quis porttitor pretium turpis. Aenean vitae faucibus sed nulla. Pulvinar feugiat nec orci vitae pellentesque diam condimentum dignissim convallis.</p>
                            <div className="intrested-person d-flex align-items-center justify-content-between gap-2 mt-3">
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
                                <h4 className="m-0 p-0"><span className="text-purple">12</span> Events</h4>
                                <h4 className="m-0 p-0"><span className="text-purple">4.5</span> Ratings</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card mb-4'>
                <div className="card-box-items new-cardbox-item">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg01} alt=""></Image> 
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                            <div className="logo-box">
                                <Image src={EventsLogoClub} alt=""></Image> 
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
                        <div className="txet-box-bottom position-relative">
                            <div className="tp-heading-img-top mb-2">
                                <h3>Ghana Exploration Club</h3>
                                <h4>By <strong>Kaabush</strong></h4>
                            </div>
                            <p>Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod. Eget lectus nunc id nisl. Aliquam lectus mollis ut sapien nulla eu in semper. Eget molestie eget sit cursus tincidunt molestie sit morbi pharetra. Enim pellentesque aliquam est lectus sit. In nibh volutpat commodo vestibulum purus duis augue. Sodales morbi eget sapien quis porttitor pretium turpis. Aenean vitae faucibus sed nulla. Pulvinar feugiat nec orci vitae pellentesque diam condimentum dignissim convallis.</p>
                            <div className="intrested-person d-flex align-items-center justify-content-between gap-2 mt-3">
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
                                <h4 className="m-0 p-0"><span className="text-purple">12</span> Events</h4>
                                <h4 className="m-0 p-0"><span className="text-purple">4.5</span> Ratings</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card mb-4'>
                <div className="card-box-items new-cardbox-item">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg02} alt=""></Image> 
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                            <div className="logo-box">
                                <Image src={EventsLogoChana} alt=""></Image> 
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
                        <div className="txet-box-bottom position-relative">
                            <div className="tp-heading-img-top mb-2">
                                <h3>Indians in Ghana Community Center </h3>
                                <h4>By <strong>Ajit Singh</strong></h4>
                            </div>
                            <p>Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod. Eget lectus nunc id nisl. Aliquam lectus mollis ut sapien nulla eu in semper. Eget molestie eget sit cursus tincidunt molestie sit morbi pharetra. Enim pellentesque aliquam est lectus sit. In nibh volutpat commodo vestibulum purus duis augue. Sodales morbi eget sapien quis porttitor pretium turpis. Aenean vitae faucibus sed nulla. Pulvinar feugiat nec orci vitae pellentesque diam condimentum dignissim convallis.</p>
                            <div className="intrested-person d-flex align-items-center justify-content-between gap-2 mt-3">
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
                                <h4 className="m-0 p-0"><span className="text-purple">12</span> Events</h4>
                                <h4 className="m-0 p-0"><span className="text-purple">4.5</span> Ratings</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card mb-4'>
                <div className="card-box-items new-cardbox-item">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg} alt=""></Image> 
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                            <div className="logo-box">
                                <Image src={EventsLogoSocial} alt=""></Image> 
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
                        <div className="txet-box-bottom position-relative">
                            <div className="tp-heading-img-top mb-2">
                                <h3>Unity Social Network</h3>
                                <h4>By <strong>John Doe</strong></h4>
                            </div>
                            <p>Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod. Eget lectus nunc id nisl. Aliquam lectus mollis ut sapien nulla eu in semper. Eget molestie eget sit cursus tincidunt molestie sit morbi pharetra. Enim pellentesque aliquam est lectus sit. In nibh volutpat commodo vestibulum purus duis augue. Sodales morbi eget sapien quis porttitor pretium turpis. Aenean vitae faucibus sed nulla. Pulvinar feugiat nec orci vitae pellentesque diam condimentum dignissim convallis.</p>
                            <div className="intrested-person d-flex align-items-center justify-content-between gap-2 mt-3">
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
                                <h4 className="m-0 p-0"><span className="text-purple">12</span> Events</h4>
                                <h4 className="m-0 p-0"><span className="text-purple">4.5</span> Ratings</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card mb-4'>
                <div className="card-box-items new-cardbox-item">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg01} alt=""></Image> 
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                            <div className="logo-box">
                                <Image src={EventsLogoClub} alt=""></Image> 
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
                        <div className="txet-box-bottom position-relative">
                            <div className="tp-heading-img-top mb-2">
                                <h3>Ghana Exploration Club</h3>
                                <h4>By <strong>Kaabush</strong></h4>
                            </div>
                            <p>Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod. Eget lectus nunc id nisl. Aliquam lectus mollis ut sapien nulla eu in semper. Eget molestie eget sit cursus tincidunt molestie sit morbi pharetra. Enim pellentesque aliquam est lectus sit. In nibh volutpat commodo vestibulum purus duis augue. Sodales morbi eget sapien quis porttitor pretium turpis. Aenean vitae faucibus sed nulla. Pulvinar feugiat nec orci vitae pellentesque diam condimentum dignissim convallis.</p>
                            <div className="intrested-person d-flex align-items-center justify-content-between gap-2 mt-3">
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
                                <h4 className="m-0 p-0"><span className="text-purple">12</span> Events</h4>
                                <h4 className="m-0 p-0"><span className="text-purple">4.5</span> Ratings</h4>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
          </SwiperSlide>
          <SwiperSlide>
            <div className='box-card mb-4'>
                <div className="card-box-items new-cardbox-item">
                    <div className="img-items position-relative">
                        <div className="main-img">
                            <Image src={UpcomingImg02} alt=""></Image> 
                        </div>
                    </div>
                    <div className="text-items position-relative">
                        <div className="topItems-box d-flex align-items-center justify-content-between gap-2">
                            <div className="logo-box">
                                <Image src={EventsLogoChana} alt=""></Image> 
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
                        <div className="txet-box-bottom position-relative">
                            <div className="tp-heading-img-top mb-2">
                                <h3>Indians in Ghana Community Center </h3>
                                <h4>By <strong>Ajit Singh</strong></h4>
                            </div>
                            <p>Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod. Eget lectus nunc id nisl. Aliquam lectus mollis ut sapien nulla eu in semper. Eget molestie eget sit cursus tincidunt molestie sit morbi pharetra. Enim pellentesque aliquam est lectus sit. In nibh volutpat commodo vestibulum purus duis augue. Sodales morbi eget sapien quis porttitor pretium turpis. Aenean vitae faucibus sed nulla. Pulvinar feugiat nec orci vitae pellentesque diam condimentum dignissim convallis.</p>
                            <div className="intrested-person d-flex align-items-center justify-content-between gap-2 mt-3">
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
                                <h4 className="m-0 p-0"><span className="text-purple">12</span> Events</h4>
                                <h4 className="m-0 p-0"><span className="text-purple">4.5</span> Ratings</h4>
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

export default Communities