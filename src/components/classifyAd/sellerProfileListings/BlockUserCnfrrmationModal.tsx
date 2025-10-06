"use client";
import React, { useRef, useState } from 'react';
import { Modal, Button, Form, Dropdown } from 'react-bootstrap';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";



const BlockUserCnfrrmationModal = ({ show, handleClose }: any) => {
  return (
     <Modal show={show} onHide={handleClose} centered className="common-modal-sec report-modal-classify w-500 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-0 block-use-modal">
        <div className="modal-content-inner">
         <div className="modal-block-header text-center mb-0 rounded-0 p-24 pb-3">
            <h2 className="modal-title text-capitalize border-0 text-center mb-3">
                <span className='mb-2 d-block'>
                    <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="24" cy="24" r="24" fill="#F5F6FA"/><path d="M24.5 32C28.9183 32 32.5 28.4183 32.5 24C32.5 19.5817 28.9183 16 24.5 16C20.0817 16 16.5 19.5817 16.5 24C16.5 28.4183 20.0817 32 24.5 32Z" stroke="#455584" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.6992 28.8005L29.9392 18.5605" stroke="#455584" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </span>
                Block User
            </h2>
            <p>Blocked contacts will no longer be able to send you messages</p>
          </div>
        </div>
      </Modal.Body>
        <Modal.Footer className="footer-step-form d-flex flex-nowrap align-items-center gap-2 justify-content-md-end justify-content-center p-24 pt-0 m-0">
            <Button type='button' className="btn btn-grey" onClick={handleClose}> Cancel </Button>
            <Button type='button' className='btn btn-primary btn-blue'> Block User </Button>
        </Modal.Footer>
    </Modal>
  )
}

export default BlockUserCnfrrmationModal