"use client";
import React from 'react'
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";
import ActivityImg1 from "../../../../public/images/activityimg1.png";
import CalendarIcon from "../../../../public/images/calendar-icon-grey.svg";


const ActivitySessionModal = ({ show, handleClose }: any) => {
  return (
    <Modal show={show} onHide={handleClose} centered className="modal-filter addenhancement-model px-0">
      <Modal.Header>
        <Button variant="close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="" />
        </Button>
      </Modal.Header>
   <Modal.Body className="enhancement-modal-body">
        <div className="row flex-sm-row">
            <div className="col-md-5">
                <Image src={ActivityImg1} alt='' className='enhancement-img'/>
            </div>
            <div className="col-md-7">
                <div className="enhancement-info">
                    <h2>Yoga Class</h2>
                    <p className='mb-3'>Fee : <span><sup>₵</sup>300/person one session</span> </p>
                    <p className='info-text mb-2 '>Begin your day with energy and clarity. A gentle Hatha yoga session ideal for all levels. Focus on breath, stretch, and inner calm.</p>    
                    <div className="session-info">
                        <p className='mb-0'>Session Time : <span className='fw-normal'>6:00 AM – 7:00 AM</span></p>
                        </div>                  
           
                </div>
            </div>
        </div>
        <div className="d-flex align-items-center justify-content-between mt-32 mb-4 dates-information">
            <div className="select-guest-col ">
          <div className="d-flex align-items-center dates-info ">
                <Image src={CalendarIcon} alt='' className='calendar-icon'/>
                <p className='mb-0 px-2'>Stay  dates
        <span className='px-2'>Wed,8 Jan</span> - <span className='px-2'>Thus, 9 Jan</span>
                </p>
                </div>
            </div>
            <div className="select-guest-col">
         
                  <form className="d-flex align-items-center gap-3">
                           <p className='mb-0 head-count'>Select Guest Count</p>
                          <div className="add-remove-btn-box position-relative d-flex align-items-center">
                            <button type="button" className="remove-btn-box" >
                              <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.9134 18.3337C15.4967 18.3337 19.2467 14.5837 19.2467 10.0003C19.2467 5.41699 15.4967 1.66699 10.9134 1.66699C6.33008 1.66699 2.58008 5.41699 2.58008 10.0003C2.58008 14.5837 6.33008 18.3337 10.9134 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.58008 10H14.2467" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                            <p className='m-0'>01</p>
                            <button type="button" className="add-btn-box" >
                              <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.3939 18.3337C14.9772 18.3337 18.7272 14.5837 18.7272 10.0003C18.7272 5.41699 14.9772 1.66699 10.3939 1.66699C5.81055 1.66699 2.06055 5.41699 2.06055 10.0003C2.06055 14.5837 5.81055 18.3337 10.3939 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.06055 10H13.7272" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M10.3945 13.3337V6.66699" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                          </div>                         
                        </form>
            </div>
        </div>
      </Modal.Body>

    </Modal>
  )
}

export default ActivitySessionModal