"use client";
import React from "react";
import { Modal, Button } from "react-bootstrap";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/free-mode";
import "swiper/css/navigation";
import { FreeMode, Navigation, Thumbs } from "swiper/modules";
import CloseModal from "../../../../public/images/close-modal.png";
import FlatImg01 from "../../../../public/images/flat-img-01.png";
import FlatImg02 from "../../../../public/images/gallery-03.png";
import FlatImg03 from "../../../../public/images/gallery-04.png";
import FlatImg04 from "../../../../public/images/gallery-05.png";
import FlatImg05 from "../../../../public/images/gallery-06.png";

const RentPropertyPhotosModal = ({ show, handleClose }: any) => {
  const [thumbsSwiper, setThumbsSwiper] = React.useState<any>(null);
  const [mainSwiper, setMainSwiper] = React.useState<any>(null);

  // ✅ Custom Next/Prev functions
  const handlePrev = () => {
    if (mainSwiper) mainSwiper.slidePrev();
    if (thumbsSwiper) thumbsSwiper.slidePrev();
  };

  const handleNext = () => {
    if (mainSwiper) mainSwiper.slideNext();
    if (thumbsSwiper) thumbsSwiper.slideNext();
  };

  return (
    <Modal show={show} onHide={handleClose} centered className="common-modal-sec photo-gallery-modal w-500 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-24 pt-4">
        <div className="date-slider-sec position-relative">
          <Swiper
            onSwiper={setMainSwiper}
            slidesPerView={1}
            spaceBetween={10}
            thumbs={{
              swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
            }}
            modules={[Navigation, Thumbs]}
            className="outer-popular-slider rounded-lg overflow-hidden"
          >
            <SwiperSlide>
              <Image src={FlatImg01} alt="Image 1" className="w-100 h-auto" />
            </SwiperSlide>
            <SwiperSlide>
              <Image src={FlatImg02} alt="Image 2" className="w-100 h-auto" />
            </SwiperSlide>
            <SwiperSlide>
              <Image src={FlatImg03} alt="Image 3" className="w-100 h-auto" />
            </SwiperSlide>
            <SwiperSlide>
              <Image src={FlatImg04} alt="Image 4" className="w-100 h-auto" />
            </SwiperSlide>
            <SwiperSlide>
              <Image src={FlatImg05} alt="Image 5" className="w-100 h-auto" />
            </SwiperSlide>
          </Swiper>

          <div className="thumbs-wrapper mt-3 position-relative">
            <button className="thumb-prev-button custom-nav-btn border-0 bg-transparent" onClick={handlePrev}>
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.3" y="0.3" width="23.4" height="23.4" rx="7.7" fill="white"/><rect x="0.3" y="0.3" width="23.4" height="23.4" rx="7.7" stroke="#F6F6F6" strokeWidth="0.6"/> <path d="M13.8516 16.7511L9.93956 12.8391C9.47756 12.3771 9.47756 11.6211 9.93956 11.1591L13.8516 7.24707" stroke="#652669" strokeWidth="0.9" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>

            <Swiper
              onSwiper={setThumbsSwiper}
              spaceBetween={10}
              slidesPerView={4.2}
              freeMode={true}
              watchSlidesProgress={true}
              modules={[FreeMode, Navigation, Thumbs]}
              className="thumbs-slider"
            >
              <SwiperSlide>
                <Image src={FlatImg01} alt="Thumb 1" className="rounded-md" />
              </SwiperSlide>
              <SwiperSlide>
                <Image src={FlatImg02} alt="Thumb 2" className="rounded-md" />
              </SwiperSlide>
              <SwiperSlide>
                <Image src={FlatImg03} alt="Thumb 3" className="rounded-md" />
              </SwiperSlide>
              <SwiperSlide>
                <Image src={FlatImg04} alt="Thumb 4" className="rounded-md" />
              </SwiperSlide>
              <SwiperSlide>
                <Image src={FlatImg05} alt="Thumb 5" className="rounded-md" />
              </SwiperSlide>
            </Swiper>

            <button className="thumb-next-button custom-nav-btn border-0 bg-transparent" onClick={handleNext}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="-0.3" y="0.3" width="23.4" height="23.4" rx="7.7" transform="matrix(-1 0 0 1 23.4 0)" fill="white"/><rect x="-0.3" y="0.3" width="23.4" height="23.4" rx="7.7" transform="matrix(-1 0 0 1 23.4 0)" stroke="#F6F6F6" strokeWidth="0.6"/><path d="M10.1484 16.7511L14.0604 12.8391C14.5224 12.3771 14.5224 11.6211 14.0604 11.1591L10.1484 7.24707"  stroke="#652669"  strokeWidth="0.9"  strokeLinecap="round"  strokeLinejoin="round"/>
              </svg>
            </button>
          </div>
        </div>
      </Modal.Body>
    </Modal>
  );
};

export default RentPropertyPhotosModal;
