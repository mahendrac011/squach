"use client";

import React from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';


const LeavingCommunityConfirmation = ({ show, handleClose }: any) => {
  return (
    <Modal show={show} onHide={handleClose} centered className="send-request-massage common-modal-sec w-500 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-0">
        <div className="modal-content-inner">
          <h2>Why do you want to leave?</h2>
          <p>Please tell us the reason for leaving the community</p>
          <ul className='p-0 m-0 pt-2 list-unstyled listing-items-community reason-community-list'>
            <li>
              <div className='link-nect d-flex align-items-center gap-2 '>
                 <Form.Check aria-label="option 1" className='mt-0' />
                <span>Don’t need this community anymore</span>
              </div>
            </li>
            <li>
              <div className='link-nect d-flex align-items-center gap-2 '>
                 <Form.Check aria-label="option 1" className='mt-0' />
                <span>It’s Span</span>
              </div>
            </li>
            <li>
              <div className='link-nect d-flex align-items-center gap-2 '>
                 <Form.Check aria-label="option 1" className='mt-0' />
                <span>Marketing Fraud</span>
              </div>
            </li>
            <li>
              <div className='link-nect d-flex align-items-center gap-2 '>
                 <Form.Check aria-label="option 1" className='mt-0' />
                <span>Needed a Break</span>
              </div>
            </li>
            <li>
              <div className='link-nect d-flex align-items-center gap-2 '>
                 <Form.Check aria-label="option 1" className='mt-0' />
                <span>Too Many Notifications</span>
              </div>
            </li>
            <li>
              <div className='link-nect d-flex align-items-center gap-2 '>
                 <Form.Check aria-label="option 1" className='mt-0' checked />
                <span>Other</span>
              </div>
            </li>
          </ul>
          <div className='leave-massage'>
            <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
              <Form.Control as="textarea" rows={3} placeholder="Please describe your issue"/>
            </Form.Group>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer className="footer-step-form modal-footer-box d-flex w-fifty-btn align-items-center gap-2 justify-content-md-end justify-content-center p-0 m-0">
        <Button type='button' className="btn btn-grey m-0" onClick={handleClose}> Cancel </Button>
        <Button type='button' className='btn btn-primary btn-red'> Confirm & Leave </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default LeavingCommunityConfirmation