"use client";

import React, { useRef, useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import Bookingconfirmation from '../../../../public/images/bookingconfirmation.png'
import Link from 'next/link';

const ConfirmationjoiningWaitingListModal = ({ show, handleClose }: any) => {
  return (
    
    <Modal show={show} onHide={handleClose} centered className="common-modal-sec select-update-modal w-500 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-24 pb-0">
        <div className="modal-content-inner">
          <div className='image-box-modal  pb-4'>
                <Image src={Bookingconfirmation} alt=''></Image>
          </div>
          <h2>Booking Confirmation</h2>
          <p>Your spot on the waitlist is based on the time of booking. You can check your current position by clicking Waitlist Status.</p>
          <p>If you're not granted access to the event, your full amount will be refunded to your Squch Wallet, excluding the platform fee and service charges.</p>
        </div>
      </Modal.Body>
        <hr className='light-grey-border'/>
        <Modal.Footer className="footer-step-form d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-24 pt-0 m-0">
            <Button type='button' className="btn btn-grey w-auto" onClick={handleClose}> Cancel </Button>
            <Button type='button' className='btn btn-primary'> Confirm & Join Waitlist </Button>
        </Modal.Footer>
    </Modal>
  )
}

export default ConfirmationjoiningWaitingListModal