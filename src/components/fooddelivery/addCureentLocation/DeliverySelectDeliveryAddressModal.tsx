"use client";
import React from 'react'
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';


const DeliverySelectDeliveryAddressModal = ({ show, handleClose }: any) => {
  return (
    
    <Modal show={show} onHide={handleClose} centered className="modal-filter review-modal-sec pt-4 modal-md">
      <Modal.Header>
        <Button variant="close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="" />
        </Button>
      </Modal.Header>
      <Modal.Body className="review-modal-body ">
        <div className='review-modal-sec'>
            modal start
        </div>
      </Modal.Body>

    </Modal>
  )
}

export default DeliverySelectDeliveryAddressModal