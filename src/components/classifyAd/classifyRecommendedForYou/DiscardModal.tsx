"use client";

import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';

const DiscardModal= ({ show, handleClose }: any) => {
  return (
    <Modal show={show} onHide={handleClose} centered className="common-modal-sec w-500 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-0">
        <div className="modal-content-inner">
          <div className='d-flex align-items-center gap-2 p-24 pb-0'>
           <h5 className='m-0'>Do you want to discard filter changes?</h5>
          </div>
          <hr className='light-grey-border'/>
          <div className='madal-offer-sec mb-2 mt-4 p-24 pt-0'>
            <div className='modal-content-offer border-0'>
              <p>You’ve modified some filters. Would you like to apply the changes or discard them?</p>
            </div>
          </div>
        </div>
      </Modal.Body>
        <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-4 pt-0 m-0">
            <button className="btn btn-primary btn-light">Apply</button>
            <button className="btn btn-primary ">Discard</button>
        </Modal.Footer>
    </Modal>
  )
}

export default DiscardModal