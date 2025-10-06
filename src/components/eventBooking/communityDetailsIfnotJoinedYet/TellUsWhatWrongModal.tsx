"use client";

import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';

const TellUsWhatWrongModal = ({ show, handleClose }: any) => {
  return (
    <Modal show={show} onHide={handleClose} centered className="send-request-massage common-modal-sec w-800 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-0">
        <div className="modal-content-inner">
          <h2>Tell Us What’s Wrong?</h2>
          <p>Please select whichever feels right about the community</p>
            <ul className='p-0 m-0 pt-2 list-unstyled listing-items-community reason-community-list'>
                <li>
                    <div className='link-nect d-flex align-items-start gap-2 '>
                        <Form.Check aria-label="option 1" className='mt-0' />
                    <span>Sharing someone’s personal info without consent (doxxing, etc.).</span>
                    </div>
                </li>
                <li>
                    <div className='link-nect d-flex align-items-start gap-2 '>
                        <Form.Check aria-label="option 1" className='mt-0' />
                    <span>Promoting racism, sexism, homophobia, or other harmful bias.</span>
                    </div>
                </li>
                <li>
                    <div className='link-nect d-flex align-items-start gap-2 '>
                        <Form.Check aria-label="option 1" className='mt-0' />
                    <span>Posting or allowing sexually explicit, violent, or disturbing content.</span>
                    </div>
                </li>
                <li>
                    <div className='link-nect d-flex align-items-start gap-2 '>
                        <Form.Check aria-label="option 1" className='mt-0' />
                    <span>Abusive language, threats, or targeted attacks against individuals.</span>
                    </div>
                </li>
                <li>
                    <div className='link-nect d-flex align-items-start gap-2 '>
                        <Form.Check aria-label="option 1" className='mt-0' />
                    <span>Attempts to trick users for money, data, or personal gain.</span>
                    </div>
                </li>
                <li>
                    <div className='link-nect d-flex align-items-start gap-2 '>
                        <Form.Check aria-label="option 1" className='mt-0' />
                    <span>Promoting or engaging in activities that break the law.</span>
                    </div>
                </li>
                <li>
                    <div className='link-nect d-flex align-items-start gap-2 '>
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
        <hr className='light-grey-border'/>
        <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-0 m-0">
            <Button type='button' className="btn btn-grey m-0 red-color"> Report & Block Community </Button>
            <Button type='button' className='btn btn-primary'> Submit Report </Button>
        </Modal.Footer>
    </Modal>
  )
}

export default TellUsWhatWrongModal