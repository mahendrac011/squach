"use client";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/grid";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Link from "next/link";
import React from "react";
import { Button } from "react-bootstrap";
import Logo1 from "../../../../public/images/meetup-logo.png";
import Logo2 from "../../../../public/images/linkedin-logo.png";
import Coin from "../../../../public/images/coin.png";

const RewardSlider = () => {
  return (
    <div className="sec-room-categories">
    
      <Swiper
        slidesPerView={3}
        spaceBetween={14}
        // modules={[Pagination]}
        pagination={{
          clickable: true,
          // dynamicBullets: true,
        }}
        breakpoints={{
          300: { slidesPerView: 1.2 },
          767: { slidesPerView: 2.1 },
          1024: { slidesPerView: 2.2 },
        }}
        className="slider-top-picks"
      >
        <SwiperSlide>
          <div className="card campaign-card card-red p-3">
            <div className="text-inner mb-4">
              <h4 className="mb-2">
                Find your travel spirit while exploring Ghana!
              </h4>
              <p className="mb-0">
                Squch is running campaigns across multiple platforms! If you've
                participated or completed tasks, you may have earned a reward
                code. Enter it above to claim your reward coins and enjoy
                exclusive benefits.
              </p>
            </div>
            <div className="reward-inner d-flex align-items-end justify-content-between">
                <div className="left-info">
                    <Image src={Logo1} alt="" width={100}/>
                    <p className=" mb-0 text-red mt-1">Earn rewards by completing the campaign</p>
                </div>
                <div className="right-info">
                    <Button className="coin-text btn d-flex align-items-center">
                      <Image src={Coin} alt="" className="mx-1"/>
                        230</Button>
                </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
              <div className="card campaign-card card-blue p-3 ">
            <div className="text-inner mb-4">
              <h4 className="mb-2">
                Find your travel spirit while exploring Ghana!
              </h4>
              <p className="mb-0">
                Squch is running campaigns across multiple platforms! If you've
                participated or completed tasks, you may have earned a reward
                code. Enter it above to claim your reward coins and enjoy
                exclusive benefits.
              </p>
            </div>
            <div className="reward-inner d-flex align-items-end justify-content-between">
                <div className="left-info">
                    <Image src={Logo2} alt="" width={100}/>
                    <p className=" mb-0 text-blue mt-1">Earn rewards by completing the campaign</p>
                </div>
                <div className="right-info">
                    <Button className="coin-text btn d-flex align-items-center">
                      <Image src={Coin} alt="" className="mx-1"/>
                        230</Button>
                </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
              <div className="card campaign-card card-red p-3">
            <div className="text-inner mb-4">
              <h4 className="mb-2">
                Find your travel spirit while exploring Ghana!
              </h4>
              <p className="mb-0">
                Squch is running campaigns across multiple platforms! If you've
                participated or completed tasks, you may have earned a reward
                code. Enter it above to claim your reward coins and enjoy
                exclusive benefits.
              </p>
            </div>
            <div className="reward-inner d-flex align-items-end justify-content-between">
                <div className="left-info">
                    <Image src={Logo1} alt="" width={100}/>
                    <p className=" mb-0 text-red mt-1">Earn rewards by completing the campaign</p>
                </div>
                <div className="right-info">
                    <Button className="coin-text btn d-flex align-items-center">
                      <Image src={Coin} alt="" className="mx-1"/>
                        230</Button>
                </div>
            </div>
          </div>
        </SwiperSlide>
        <SwiperSlide>
              <div className="card campaign-card card-red p-3">
            <div className="text-inner mb-4">
              <h4 className="mb-2">
                Find your travel spirit while exploring Ghana!
              </h4>
              <p className="mb-0">
                Squch is running campaigns across multiple platforms! If you've
                participated or completed tasks, you may have earned a reward
                code. Enter it above to claim your reward coins and enjoy
                exclusive benefits.
              </p>
            </div>
            <div className="reward-inner d-flex align-items-end justify-content-between">
                <div className="left-info">
                    <Image src={Logo1} alt="" width={100}/>
                    <p className=" mb-0 text-red mt-1">Earn rewards by completing the campaign</p>
                </div>
                <div className="right-info">
                    <Button className="coin-text btn d-flex align-items-center">
                      <Image src={Coin} alt="" className="mx-1"/>
                        230</Button>
                </div>
            </div>
          </div>
        </SwiperSlide>
      </Swiper>
    </div>
  );
};

export default RewardSlider;
