"use client";
import React, { useEffect, useRef, useState } from 'react';
import Image from "next/image";
import Modal from 'react-bootstrap/Modal';

import { Form, Button, Dropdown } from 'react-bootstrap';
import '../../../app/flags.css'
import LanguageSwitcherCountryName from '@/app/LanguageSwitcherCountryName'
import CloseModal from "../../../../public/images/close-modal.png";

const CreatingEnhancements = ({ show, handleClose }: any) => {
   
    return (
        <Modal show={show} onHide={handleClose} centered className="event-location-modal common-modal-sec w-500 pt-4">
            <Modal.Header>
                <Button variant="close-btn" onClick={handleClose}>
                    <Image src={CloseModal} alt="" />
                </Button>
            </Modal.Header>
            <Modal.Body className="common-modal-body p-0  pb-3 border-bottom">
                <div className="modal-content-inner">
                    <h2>Create Enhancements</h2>
                    <p>Create ad-ons or special access pass for uses to add to their booking.</p>
                </div>
                    <div className='row pt-2'>
                        <div className='col-md-12'>
                             <div className="form-group mb-24">
                                <Form.Label className='d-flex gap-1'>Enhancement Title <span><svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.4" d="M6.50065 12.4173C9.49219 12.4173 11.9173 9.99219 11.9173 7.00065C11.9173 4.00911 9.49219 1.58398 6.50065 1.58398C3.50911 1.58398 1.08398 4.00911 1.08398 7.00065C1.08398 9.99219 3.50911 12.4173 6.50065 12.4173Z" fill="#B0B0B0"/><path d="M6.5 7.94857C6.72208 7.94857 6.90625 7.7644 6.90625 7.54232V4.83398C6.90625 4.6119 6.72208 4.42773 6.5 4.42773C6.27792 4.42773 6.09375 4.6119 6.09375 4.83398V7.54232C6.09375 7.7644 6.27792 7.94857 6.5 7.94857Z" fill="#B0B0B0"/><path d="M6.99898 8.96008C6.9719 8.89508 6.93398 8.83549 6.88523 8.78133C6.83107 8.73258 6.77148 8.69466 6.70648 8.66758C6.57648 8.61341 6.42482 8.61341 6.29482 8.66758C6.22982 8.69466 6.17023 8.73258 6.11607 8.78133C6.06732 8.83549 6.0294 8.89508 6.00232 8.96008C5.97523 9.02508 5.95898 9.09549 5.95898 9.16591C5.95898 9.23633 5.97523 9.30674 6.00232 9.37174C6.0294 9.44216 6.06732 9.49633 6.11607 9.55049C6.17023 9.59924 6.22982 9.63716 6.29482 9.66424C6.35982 9.69133 6.43023 9.70758 6.50065 9.70758C6.57107 9.70758 6.64148 9.69133 6.70648 9.66424C6.77148 9.63716 6.83107 9.59924 6.88523 9.55049C6.93398 9.49633 6.9719 9.44216 6.99898 9.37174C7.02607 9.30674 7.04232 9.23633 7.04232 9.16591C7.04232 9.09549 7.02607 9.02508 6.99898 8.96008Z" fill="#B0B0B0"/></svg></span></Form.Label>
                                <Form.Control type="text" placeholder="Food Court Access"  aria-label="Arcca" />
                            </div>
                            <div className="form-group mb-24">
                                <Form.Label className='d-flex gap-1'>Describe Enhancement </Form.Label>
                                <Form.Control as="textarea" placeholder="Join the community to unlock exclusive features, including the ability to create discussions, access community." className="height-box-min"/>
                            </div>
                            <div className="form-group mb-24">
                                <Form.Label >Purchase type</Form.Label>
                                <Form.Select aria-label="Default select example">
                                    <option>Per Person</option>
                                    <option value="1">Per Person</option>
                                    <option value="2">Per Person</option>
                                </Form.Select>
                            </div>
                            <div className="form-group mb-24">
                                <Form.Label className='d-flex gap-1'>Set Price <span><svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.4" d="M6.50065 12.4173C9.49219 12.4173 11.9173 9.99219 11.9173 7.00065C11.9173 4.00911 9.49219 1.58398 6.50065 1.58398C3.50911 1.58398 1.08398 4.00911 1.08398 7.00065C1.08398 9.99219 3.50911 12.4173 6.50065 12.4173Z" fill="#B0B0B0"/><path d="M6.5 7.94857C6.72208 7.94857 6.90625 7.7644 6.90625 7.54232V4.83398C6.90625 4.6119 6.72208 4.42773 6.5 4.42773C6.27792 4.42773 6.09375 4.6119 6.09375 4.83398V7.54232C6.09375 7.7644 6.27792 7.94857 6.5 7.94857Z" fill="#B0B0B0"/><path d="M6.99898 8.96008C6.9719 8.89508 6.93398 8.83549 6.88523 8.78133C6.83107 8.73258 6.77148 8.69466 6.70648 8.66758C6.57648 8.61341 6.42482 8.61341 6.29482 8.66758C6.22982 8.69466 6.17023 8.73258 6.11607 8.78133C6.06732 8.83549 6.0294 8.89508 6.00232 8.96008C5.97523 9.02508 5.95898 9.09549 5.95898 9.16591C5.95898 9.23633 5.97523 9.30674 6.00232 9.37174C6.0294 9.44216 6.06732 9.49633 6.11607 9.55049C6.17023 9.59924 6.22982 9.63716 6.29482 9.66424C6.35982 9.69133 6.43023 9.70758 6.50065 9.70758C6.57107 9.70758 6.64148 9.69133 6.70648 9.66424C6.77148 9.63716 6.83107 9.59924 6.88523 9.55049C6.93398 9.49633 6.9719 9.44216 6.99898 9.37174C7.02607 9.30674 7.04232 9.23633 7.04232 9.16591C7.04232 9.09549 7.02607 9.02508 6.99898 8.96008Z" fill="#B0B0B0"/></svg></span></Form.Label>
                                <Form.Control type="text" placeholder="$ 20"  aria-label="Arcca" />
                            </div>
                        </div>
                    </div>
            </Modal.Body>
            <Modal.Footer className="modal-footer-box justify-content-end border-top px-0">
                <button className='btn btn-primary w-100'>Save Details</button>
            </Modal.Footer>
        </Modal>
    );
};

export default CreatingEnhancements;
