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

const SquchmartBillSummeryModal = ({ show, handleClose }: any) => {
  return (
    <div>
      <Modal show={show} onHide={handleClose} centered className="text-center modal-filter cancel-confirmation-sec details pt-4 modal-bill-summary">
        <Modal.Header>
          <Button variant="close-btn" onClick={handleClose}>
            <Image src={CloseModal} alt="" />
          </Button>
        </Modal.Header>
        <Modal.Body className="cancel-modal-body">
          <div className='modal-ttl text-start'>Bill Summary</div>

          <div className='card-bill-summary'>
            <ul className='d-flex flex-column list-unstyled m-0'>
              <li>
                <div className='d-flex align-items-center justify-content-between bill-summary-item'>
                  <div className='text-left'>Item Total</div>
                  <div className='text-right'>
                    <span className='price-old'>₵7865.00</span>
                    <span className='price-orignal'>₵6540.00</span>
                  </div>
                </div>

                <div className='d-flex align-items-center justify-content-between bill-summary-item'>
                  <div className='text-left'>Free cash for you</div>
                  <div className='text-right'>
                    <span className='text-green'>-₵50.00</span>
                  </div>
                </div>

              </li>
              <li>
                <div className='d-flex align-items-center justify-content-between bill-summary-item'>
                  <div className='text-left underline-text'>Platform fee</div>
                  <div className='text-right'>
                    <span className='price-orignal'>₵7.00</span>
                  </div>
                </div>

                <div className='d-flex align-items-center justify-content-between bill-summary-item'>
                  <div className='text-left underline-text'>Delivery partner fee for 1 km</div>
                  <div className='text-right'>
                    <span className='price-old'>₵30.00</span>
                    <span className='text-green'>FREE</span>
                  </div>
                </div>

              </li>
              <li>
                <div className='d-flex align-items-center justify-content-between bill-summary-item'>
                  <div className='text-left fw-bold'>Grand total to Pay</div>
                  <div className='text-right'>
                  <span className='price-old'>₵7865.00</span>
                  <span className='price-orignal'>₵6497.00</span>
                  </div>
                </div>
              </li>
            </ul>
            <div className='card-you-saved'>
               You saved ₵18 on this order
            </div>
          </div>

        </Modal.Body>
      </Modal>
    </div>
  )
}

export default SquchmartBillSummeryModal
