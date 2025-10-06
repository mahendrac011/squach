"use client";

import { useState } from "react";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Thumbs } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/thumbs";
import "bootstrap/dist/css/bootstrap.min.css";
import ThumbSlider01 from "../../../../public/images/thumbSlider01.png";

export default function ThumbGallery() {
  const [thumbsSwiper, setThumbsSwiper] = useState(null);

  return (
    <div className="thumbSlider-sec">
      <Swiper spaceBetween={10} thumbs={{ swiper: thumbsSwiper }} modules={[Thumbs]} className="main-swiper">
        <SwiperSlide>
          <Image src={ThumbSlider01} alt="Concert 1" className="w-100 object-fit-cover" />
        </SwiperSlide>
        <SwiperSlide>
          <Image src={ThumbSlider01} alt="Concert 2" className="w-100 object-fit-cover" />
        </SwiperSlide>
        <SwiperSlide>
          <Image src={ThumbSlider01} alt="Concert 3" className="w-100 object-fit-cover" />
        </SwiperSlide>
        <SwiperSlide>
          <Image src={ThumbSlider01} alt="Concert 4" className="w-100 object-fit-cover" />
        </SwiperSlide>
        <SwiperSlide>
          <Image src={ThumbSlider01} alt="Concert 5" className="w-100 object-fit-cover" />
        </SwiperSlide>
        <SwiperSlide>
          <Image src={ThumbSlider01} alt="Concert 6" className="w-100 object-fit-cover" />
        </SwiperSlide>
        <SwiperSlide>
          <Image src={ThumbSlider01} alt="Concert 7" className="w-100 object-fit-cover" />
        </SwiperSlide>
      </Swiper>

      <Swiper onSwiper={setThumbsSwiper} spaceBetween={10} slidesPerView={3} watchSlidesProgress navigation={true} modules={[Navigation, Thumbs]} className="thumb-swiper" >
        <SwiperSlide>
          <Image src={ThumbSlider01} alt="Thumb 1" className="w-100 object-fit-cover" />
        </SwiperSlide>
        <SwiperSlide>
          <Image src={ThumbSlider01} alt="Thumb 2" className="w-100 object-fit-cover" />
        </SwiperSlide>
        <SwiperSlide>
          <Image src={ThumbSlider01} alt="Thumb 3" className="w-100 object-fit-cover" />
        </SwiperSlide>
        <SwiperSlide>
          <Image src={ThumbSlider01} alt="Thumb 4" className="w-100 object-fit-cover" />
        </SwiperSlide>
        <SwiperSlide>
          <Image src={ThumbSlider01} alt="Thumb 5" className="w-100 object-fit-cover" />
        </SwiperSlide>
        <SwiperSlide>
          <Image src={ThumbSlider01} alt="Thumb 6" className="w-100 object-fit-cover" />
        </SwiperSlide>
        <SwiperSlide>
          <Image src={ThumbSlider01} alt="Thumb 7" className="w-100 object-fit-cover" />
        </SwiperSlide>
      </Swiper>
    </div>
  );
}
