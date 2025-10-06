'use client';
import React, { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import SuccessModal from './SuccessModal';
import CongratulationModal from './CongratulationModal';

const RemoveAdConfirmationModal = ({ show, handleClose }: any) => {
 
  return (
    
        <>
            <Modal show={show} onHide={handleClose} centered className="host-profile-modal w-500 common-modal-sec modal-small-box pt-4">
                <Modal.Header className='border-0'>
                    <Button variant="close-btn" onClick={handleClose}>
                        <Image src={CloseModal} alt="Close" />
                    </Button>
                </Modal.Header>
                <Modal.Body className="common-modal-body p-0 text-center">
                    <div className='modal-box-from p-4'>
                        <div className='text-danger mb-3'>
                            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="24" fill="#FEF4F2"/><path d="M24.5 21V26" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M24.4994 33.4103H18.4394C14.9694 33.4103 13.5194 30.9303 15.1994 27.9003L18.3194 22.2803L21.2594 17.0003C23.0394 13.7903 25.9594 13.7903 27.7394 17.0003L30.6794 22.2903L33.7994 27.9103C35.4794 30.9403 34.0194 33.4203 30.5594 33.4203H24.4994V33.4103Z" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M24.4961 29H24.5051" stroke="#E03C22" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </div>
                        <h5 className="font-text text-red">Remove Ad</h5>
                        <p>Are you sure you want to remove ad ?</p>
                    </div>
                </Modal.Body>
                <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-2 pt-1 justify-content-md-end justify-content-center mt-0">
                    <Button variant="light" onClick={handleClose}>Cancel</Button>
                    <Button variant="danger">Yes</Button>
                </Modal.Footer>
            </Modal>
        </>
  )
}

export default RemoveAdConfirmationModal