"use client";
import React, { useEffect, useState } from 'react';
import Image from "next/image";
import Modal from 'react-bootstrap/Modal';

import { Form, Button, Dropdown } from 'react-bootstrap';


import CloseModal from "../../../../public/images/close-modal.png";



const SquchDineBookingSummaryWithFoodItemsOffersModal = ({ show, handleClose }: any) => {
    

    return (
        <Modal show={show} onHide={handleClose} centered className="text-center modal-filter cancel-confirmation-sec details pt-4 select-delivery-time add-recipient-information-modal">
            <Modal.Header>
                <Button variant="close-btn" onClick={handleClose}>
                    <Image src={CloseModal} alt="" />
                </Button>
            </Modal.Header>
            <Modal.Body className="cancel-modal-body p-4">
                <div className='modal-ttl text-start'>Billing Summary</div>
                <div className='card-billing p-0 bg-transparent card card-dinebillinsummry-modal dine-bill-summary-card '>
                            <ul className='d-flex flex-column list-unstyled list-billing m-0'>
                                <li className='d-flex align-items-center justify-content-between p-3 border-bottom'>
                                    <div className='text-left'>
                                        Payment Mode
                                    </div>
                                    <div className='text-right'>
                                        Card
                                    </div>
                                </li>
                                <li className='d-flex align-items-center justify-content-between  p-3  border-bottom m-0'>
                                    <div className='text-left'>
                                    Food Item Total
                                    </div>
                                    <div className='text-right'>
                                    ₵7600.00
                                    </div>
                                </li>
                                <li className='d-flex align-items-center justify-content-between  p-3  border-bottom m-0'>
                                    <div className='text-left'>
                                    Table Booking * 2 Guest
                                    </div>
                                    <div className='text-right'>
                                    ₵00.00
                                    </div>
                                </li>
                                <li className='d-flex align-items-center justify-content-between  p-3  border-bottom m-0'>
                                    <div className='text-left'>
                                    Instant Discount
                                    </div>
                                    <div className='text-right'>
                                    ₵10.00
                                    </div>
                                </li>
                                <li className='d-flex align-items-center justify-content-between  p-3  border-bottom m-0'>
                                    <div className='text-left'>
                                    Coupon Discount
                                    </div>
                                    <div className='text-right'>
                                    ₵200.00
                                    </div>
                                </li>
                                
                                <li className='d-flex align-items-center justify-content-between p-3  '>
                                    <div className='text-left fw-bold'>
                                    Total Amount To Pay
                                    </div>
                                    <div className='text-right fw-bold'>
                                    ₵550.00
                                    </div>
                                </li>
                            </ul>
                            <div className="booking-details-green mb-16 justify-content-center">🥳  You saved ₵210 on this booking</div>
                        </div>
            </Modal.Body>
        </Modal>
    );
};

export default SquchDineBookingSummaryWithFoodItemsOffersModal;
