"use client";
import React, { useEffect, useState } from 'react';
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import Nav from 'react-bootstrap/Nav';
import Tab from 'react-bootstrap/Tab';

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Mousewheel } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import CloseModal from "../../../../public/images/close-modal.png";

const SquchmartConfirmDeliveryTime = ({ show, handleClose }: any) => {
    const [swiperReady, setSwiperReady] = useState(false);

    useEffect(() => {
        if (show) {
            setTimeout(() => setSwiperReady(true), 100); // Small delay to ensure modal is rendered before Swiper initializes
        } else {
            setSwiperReady(false);
        }
    }, [show]);

    return (
        <Modal show={show} onHide={handleClose} centered className="text-center modal-filter cancel-confirmation-sec details pt-4 select-delivery-time">
            <Modal.Header>
                <Button variant="close-btn" onClick={handleClose}>
                    <Image src={CloseModal} alt="" />
                </Button>
            </Modal.Header>
            <Modal.Body className="cancel-modal-body">
                <div className='modal-ttl text-start'>Select your delivery time</div>
                <Tab.Container defaultActiveKey="first">
                    <Nav variant="pills" className="d-flex justify-content-between tabs-delivery-time">
                        <Nav.Item>
                            <Nav.Link eventKey="first">
                                <span className='d-block ttl-tp'>10 Jan</span>
                                <span className='d-block ttl-btm'>Today</span>
                            </Nav.Link>
                        </Nav.Item>

                        <Nav.Item>
                            <Nav.Link eventKey="second">
                                <span className='d-block ttl-tp'>11 Jan</span>
                                <span className='d-block ttl-btm'>Tomorrow</span>
                            </Nav.Link>
                        </Nav.Item>

                        <Nav.Item>
                            <Nav.Link eventKey="third">
                                <span className='d-block ttl-tp'>12 Jan</span>
                                <span className='d-block ttl-btm'>Sunday</span>
                            </Nav.Link>
                        </Nav.Item>
                    </Nav>

                    <Tab.Content>

                        <Tab.Pane eventKey="first" className='p-2'>
                            {swiperReady && (
                                <div className="swiper-container">
                                    <Swiper
                                        direction="vertical"
                                        slidesPerView={3}
                                        spaceBetween={10}
                                        loop={true}
                                        mousewheel={true}
                                        centeredSlides={true}
                                        pagination={{ clickable: true }}
                                        // navigation={true}
                                        modules={[Mousewheel]}
                                        className="slider-vertical-1 slider-delivery-time"
                                    >
                                        <SwiperSlide className="swiper-slide">8 - 8:30 PM</SwiperSlide>
                                        <SwiperSlide className="swiper-slide">8:30 - 9 PM</SwiperSlide>
                                        <SwiperSlide className="swiper-slide">9 - 9:00 PM</SwiperSlide>
                                        <SwiperSlide className="swiper-slide">10 - 00 PM</SwiperSlide>
                                        <SwiperSlide className="swiper-slide">10 - 30 PM</SwiperSlide>
                                        <SwiperSlide className="swiper-slide">11 - 00 PM</SwiperSlide>
                                    </Swiper>
                                </div>
                            )}
                        </Tab.Pane>
                        <Tab.Pane eventKey="second">
                        {swiperReady && (
                                <div className="swiper-container">
                                    <Swiper
                                        direction="vertical"
                                        slidesPerView={3}
                                        spaceBetween={10}
                                        loop={true}
                                        mousewheel={true}
                                        centeredSlides={true}
                                        pagination={{ clickable: true }}
                                        // navigation={true}
                                        modules={[Mousewheel]}
                                        className="slider-vertical-2 slider-delivery-time"
                                    >
                                        <SwiperSlide className="swiper-slide">8 - 8:30 PM</SwiperSlide>
                                        <SwiperSlide className="swiper-slide">8:30 - 9 PM</SwiperSlide>
                                        <SwiperSlide className="swiper-slide">9 - 9:00 PM</SwiperSlide>
                                        <SwiperSlide className="swiper-slide">10 - 00 PM</SwiperSlide>
                                        <SwiperSlide className="swiper-slide">10 - 30 PM</SwiperSlide>
                                        <SwiperSlide className="swiper-slide">11 - 00 PM</SwiperSlide>
                                    </Swiper>
                                </div>
                            )}
                        </Tab.Pane>
                        <Tab.Pane eventKey="third">
                        {swiperReady && (
                                <div className="swiper-container">
                                    <Swiper
                                        direction="vertical"
                                        slidesPerView={3}
                                        spaceBetween={10}
                                        loop={true}
                                        mousewheel={true}
                                        centeredSlides={true}
                                        pagination={{ clickable: true }}
                                        // navigation={true}
                                        modules={[Mousewheel]}
                                        className="slider-vertical-3 slider-delivery-time"
                                    >
                                        <SwiperSlide className="swiper-slide">8 - 8:30 PM</SwiperSlide>
                                        <SwiperSlide className="swiper-slide">8:30 - 9 PM</SwiperSlide>
                                        <SwiperSlide className="swiper-slide">9 - 9:00 PM</SwiperSlide>
                                        <SwiperSlide className="swiper-slide">10 - 00 PM</SwiperSlide>
                                        <SwiperSlide className="swiper-slide">10 - 30 PM</SwiperSlide>
                                        <SwiperSlide className="swiper-slide">11 - 00 PM</SwiperSlide>
                                    </Swiper>
                                </div>
                            )}
                        </Tab.Pane>
                    </Tab.Content>
                </Tab.Container>
            </Modal.Body>
            <Modal.Footer className="modal-footer-box justify-content-center">
                <button className='btn btn-primary'>Confirm</button>
            </Modal.Footer>
        </Modal>
    );
};

export default SquchmartConfirmDeliveryTime;
