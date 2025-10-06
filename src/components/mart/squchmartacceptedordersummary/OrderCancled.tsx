"use client";
import React, { useState } from 'react'
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';

import ImageStore from "../../../../public/images/store-image.jpg";
import OrderModa from './OrderCancledConfirm';

const OrderCancled = ({ show, handleClose }: any) => {
    const [showOutOfStockModal, setShowOutOfStockModal] = useState(false);

    const handleCloseAll = () => {
        setShowOutOfStockModal(false);
        handleClose();
    };

    const handleOutOfStockModal = () => {
        handleClose(); 
        setShowOutOfStockModal(true); 
    };

    
    return (
        <div>
            <Modal show={show} onHide={handleClose} centered className="modal-filter review-modal-sec pt-4 ordercancled-modal">
                <Modal.Header>
                    <Button variant="close-btn" onClick={handleClose}>
                        <Image src={CloseModal} alt="" />
                    </Button>
                </Modal.Header>
                <Modal.Body className="p-5 pb-0">
                    <div className="modal-block-header mb-3">
                            <h2 className="modal-title text-capitalize">Reason For Cancellation</h2>
                    </div>
                    <div className='d-flex align-items-center mb-2'>
                            <div className="form-check">
                                <input className="form-check-input" type="checkbox" value="" />
                            </div>
                            <p className='bus-dep-ttl m-0'>Wrong items selected</p>
                    </div>
                    <div className='d-flex align-items-center mb-2'>
                            <div className="form-check">
                                <input className="form-check-input" type="checkbox" value="" />
                            </div>
                            <p className='bus-dep-ttl m-0'>Couldn't reach mart / delivery partner</p>
                    </div>
                    <div className='d-flex align-items-center mb-2'>
                            <div className="form-check">
                                <input className="form-check-input" type="checkbox" value="" />
                            </div>
                            <p className='bus-dep-ttl m-0'>Delivery time was too long</p>
                    </div>
                    <div className='d-flex align-items-center mb-2'>
                            <div className="form-check">
                                <input className="form-check-input" type="checkbox" value="" />
                            </div>
                            <p className='bus-dep-ttl m-0'>Payment issues</p>
                    </div>
                    <div className='d-flex align-items-center mb-3'>
                            <div className="form-check">
                                <input className="form-check-input" type="checkbox" value="" checked />
                            </div>
                            <p className='bus-dep-ttl m-0'>Other (please specify)</p>
                    </div>
                    <div className='form-group mb-3'>
                        <textarea className='form-control' placeholder='Please Describe your issue' rows={4}></textarea>
                    </div>

                    <p>Note :- Your order was accepted by the restaurant. Since you've cancelled it, a refund will be processed shortly as per our <Link href="">cancellation policy</Link>.
                         The refunded amount will reflect in your account within 3–5 business days.</p>

                </Modal.Body>
                <Modal.Footer>
                    <button className='btn btn-primary w-100'  onClick={handleOutOfStockModal}>
                                    Submit & Cancel
                                </button>
                </Modal.Footer>

            </Modal>



            <OrderModa  show={showOutOfStockModal} handleClose={handleCloseAll} />


        </div> 
    )
}

export default OrderCancled
