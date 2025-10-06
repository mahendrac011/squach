"use client";
import React from 'react'
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";
import HotelRoom1 from "../../../../public/images/hotel-room-img1.png";
import ReviewStar from "../../../../public/images/review-star.svg";
import CalendarIcon from "../../../../public/images/calendar-icon-grey.svg";
import DetailsIcon from "../../../../public/images/details-icon.svg";
import GuestIcon from "../../../../public/images/guest-icon.svg";

const RequestDateChange  = ({ show, handleClose }: any) =>  {
  return (
     <Modal show={show} onHide={handleClose} centered className="modal-filter addenhancement-model request-datechange px-0">
      <Modal.Header>
        <Button variant="close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="" />
        </Button>
      </Modal.Header>
      <Modal.Body className="request-date-modal ">
        <div className="grey-box">
 <div className="row flex-sm-row">
  <div className="col-md-7">
    <p className='head-summary'>Current Booking Summery</p>
    <div className="d-flex sec-pricedetails mb-3 mb-md-0">
      <div className="hotel-left-img">
    <Image src={HotelRoom1} alt='hotelroomimg' />
      </div>
      <div className="hotel-info">
        <span>Room in home</span>
        <p>Riverside Heritage Bungalow, Kochi</p>
        <div className="hotel-review d-flex align-items-center">
          <Image src={ReviewStar} alt=''/>
          <span className='fw-bold text-dark px-1'>4.2</span> 
          <span >(24 reviews) </span>      
        </div>
      </div>  
    </div>
  </div>
  <div className="col-md-5">
    <div className="details-requestdate">
      <div className="d-flex align-items-center justify-content-between dates-info">
 <div className="d-flex align-items-center  ">
        <Image src={CalendarIcon} alt='' className='calendar-icon'/>
        <p className='mb-0 px-2'>Dates</p>
        </div>
        <div className="d-flex align-items-center ">
          <p className='mb-0'><span>Wed,1 Jan</span> - <span>Thus, 9 Jan</span></p>
        </div>
      </div>
      <div className="divider mb-3 mt-2"></div>
       <div className="d-flex align-items-center justify-content-between dates-info">
 <div className="d-flex align-items-center  ">
        <Image src={DetailsIcon} alt='' className='calendar-icon'/>
        <p className='mb-0 px-2'>Details</p>
        </div>
        <div className="d-flex align-items-center ">
          <p className='mb-0'><span>2 Guests</span> - <span>1 Night</span></p>
        </div>
      </div>
      <div className="divider mb-3 mt-2"></div>
       <div className="d-flex align-items-center justify-content-between dates-info">
 <div className="d-flex align-items-center  ">
        <Image src={GuestIcon} alt='' className='calendar-icon'/>
        <p className='mb-0 px-2'>Guests</p>
        </div>
        <div className="d-flex align-items-center ">
          <p className='mb-0'><span>1 Adult</span>, <span>1 Child</span></p>
        </div>
      </div>
    </div>
  </div>
           
        </div>
        </div>
      </Modal.Body>
      </Modal>

  )
}

export default RequestDateChange;