"use client";
import React, { useEffect, useRef, useState } from 'react';
import Image from "next/image";
import Modal from 'react-bootstrap/Modal';

import { Form, Button, Dropdown } from 'react-bootstrap';
import '../../../app/flags.css'


import CloseModal from "../../../../public/images/close-modal.png";

const EventInformation = ({ show, handleClose }: any) => {
   
    return (
        <Modal show={show} onHide={handleClose} centered className="event-info-modal common-modal-sec w-500 pt-4">
            <Modal.Header>
                <Button variant="close-btn" onClick={handleClose}>
                    <Image src={CloseModal} alt="" />
                </Button>
            </Modal.Header>
            <Modal.Body className="common-modal-body p-0 ">
                <div className="modal-content-inner">
                    <h2>Event Information</h2>
                    <p>Update or change the event description.</p>
                </div>
                <div className='row pt-4'>
                    <div className='col-md-12'>
                        <div className="form-group mb-1 h-100">
                            <Form.Label className='d-flex gap-1'>Write about the community</Form.Label>
                            <Form.Control as="textarea" placeholder="Get ready for an unforgettable day of connection, fun, and good vibes! 🎉 Join us for a high-energy social event where meeting new people is just the beginning. Whether you're here to make friends, network, or just unwind — we’ve got something for everyone." className="height-full"/>
                        </div>
                        
                    </div>
                </div>
            </Modal.Body>
            <Modal.Footer className="modal-footer-box justify-content-end px-0 pb-0">
                <button className='btn btn-primary w-100'>Save Details</button>
            </Modal.Footer>
        </Modal>
    );
};

export default EventInformation;
