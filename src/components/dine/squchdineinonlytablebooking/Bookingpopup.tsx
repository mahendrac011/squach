"use client";
import React from 'react'
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';

const Bookingpopup = ({ show, handleClose }: any) => {
  return (
    <Modal show={show} onHide={handleClose} centered className="modal-filter review-modal-sec pt-4 modal-filters-history">
    <Modal.Header>
      <Button variant="close-btn" onClick={handleClose}>
        <Image src={CloseModal} alt="" />
      </Button>
    </Modal.Header>
    <Modal.Body className="filter-modal-body sec-add-passenger-modal">
      <div className='modal-block-header border-bottom pb-2'>
        <h2 className='modal-title'>Review Booking</h2>
      </div>

    <div className='review-card-addess'>
        <div className='row'>
            <div className='col-4'>
                <div className='filed-wedge-box'>
                    <h3 className='ttl-wedge'>Today</h3>
                    <p>07 Jan 2025</p>
                </div>
            </div>
            <div className='col-4'>
                <div className='filed-wedge-box'>
                    <h3 className='ttl-wedge'>Dinner</h3>
                    <p>09:00 PM</p>
                </div>
            </div>
            <div className='col-4'>
                <div className='filed-wedge-box'>
                    <h3 className='ttl-wedge'>For 2</h3>
                    <p>Guests</p>
                </div>
            </div>
            <div className='col-6 col-md-4'>
                <div className='filed-wedge-box'>
                    <h3 className='ttl-wedge'>Table Preference</h3>
                    <p>Lawn Side Table</p>
                </div>
            </div>
            <div className='col-6 col-md-4'>
                <div className='filed-wedge-box'>
                    <h3 className='ttl-wedge'>Guru Kripa</h3>
                    <p>Vijay Nagar, Indore</p>
                </div>
            </div>
        </div>
    </div>
     
    </Modal.Body>
    <Modal.Footer className="modal-footer-box justify-content-center">
        <button className='btn btn-primary'>Confirm & Pay</button>
    </Modal.Footer>
  </Modal>
  )
}

export default Bookingpopup
