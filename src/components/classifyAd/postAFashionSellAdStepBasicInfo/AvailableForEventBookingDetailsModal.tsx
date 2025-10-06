'use client';
import React, { useRef, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import { Form } from 'react-bootstrap';
import { DatePicker } from "rsuite";
import "rsuite/dist/rsuite.min.css";
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import AvailabelImg from '../../../../public/images/AvailabelForRentImg.png'

const AvailableForEventBookingDetailsModal = ({ show, onClose }: any) => {    
    const rangePickerRef = useRef<HTMLDivElement>(null);

  return (
    
        <Modal
            show={show}
            onHide={onClose}
            centered className="host-profile-modal w-500 common-modal-sec modal-small-box pt-4">
                <Modal.Header className='border-0'>
                    <Button variant="close-btn" onClick={onClose}>
                        <Image src={CloseModal} alt="Close" />
                    </Button>
                </Modal.Header>
                <Modal.Body className="common-modal-body p-0 text-left">
                   
                    <div className='modal-box-from'>
                        <div className="modal-block-header mb-0 mb-0 pb-2 border-bottom p-4" >
                            <h2 className="modal-title text-start text-capitalize"> Event Booking Details </h2>
                        </div>
                        <div className='form-box-modal p-4'>
                            
                            <div className="form-group mb-24 mt-3">
                                 <p className='mb-1'>Minimum Booking Hours</p>
                                <div
                                ref={rangePickerRef}
                                style={{ display: "block" }}
                                className=" time-date-picker-bg w-100"
                                >
                                <DatePicker
                                    placeholder="Select Date"
                                    className=" date-time-picker"
                                />
                                </div>
                            </div>
                            <div className='form-group mt-3'>
                                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                    <Form.Label>Hourly Charges</Form.Label>
                                    <div className='input-text-box-fiex position-relative'>
                                        <span>₦ </span>
                                        <Form.Control type="text" placeholder="Price" />
                                    </div>
                                </Form.Group>
                                <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                                    <Form.Label>Booking Deposit</Form.Label>
                                    <div className='input-text-box-fiex position-relative'>
                                        <span>₦ </span>
                                        <Form.Control type="text" placeholder="Price" />
                                    </div>
                                </Form.Group>
                            </div>
                        </div>
                    </div>
                </Modal.Body>
                <Modal.Footer className="footer-step-form  p-4 pb-3 modal-footer-box d-flex align-items-center gap-2 pt-0 justify-content-md-end justify-content-center mt-0">
                    <Button variant="light"  className='btn btn-grey' onClick={onClose}>Cancel</Button>
                    <Button variant="danger" className='btn btn-primary' >Save & Next</Button>
                </Modal.Footer>
            </Modal>
  )
}

export default AvailableForEventBookingDetailsModal