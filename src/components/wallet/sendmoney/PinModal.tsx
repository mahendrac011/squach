"use client";
import React, { useState } from 'react';
import Image from "next/image";
import Modal from 'react-bootstrap/Modal';
import { Button, Tabs, Tab, Form } from 'react-bootstrap';
import CloseModal from '../../../../public/images/close-modal.png';
import Securecheckout from '../../../../public/images/secure_checkout.svg'
import PaymentConfirmationCheck from './PaymentConfirmationCheck';

const PinModal = ({ show, handleClose }: any) => {
      const [showConfirmation, setShowConfirmation] = useState(false);
   
  const handleConfirmation = () => {
    handleClose();
    setTimeout(() => {
      setShowConfirmation(true);
    }, 300);
  };
 
  const handleCloseAll = () => {
    setShowConfirmation(false);
  };
    
    return (
        <>
            <Modal show={show} onHide={handleClose} centered className="WalletModalePopup PinModal  pt-4">
                <Modal.Header>
                    <div className='SendMtitle text-start'>Enter Pin</div>
                    <Button variant="close-btn position-absolute" onClick={handleClose}>
                        <Image src={CloseModal} alt="" />
                    </Button>
                </Modal.Header>
                <Modal.Body className="cancel-modal-body">
                        <p className='subHeading'> Select the member type to whom you would like to transfer the wallet balance. </p>
                        <div className='d-flex gap-3'>
                            <div className="form-group">
                                <Form.Control type="text" placeholder="0"  aria-label="" />
                            </div>
                            <div className="form-group">
                                <Form.Control type="text" placeholder="0"  aria-label="" />
                            </div>
                            <div className="form-group">
                                <Form.Control type="text" placeholder="0"  aria-label="" />
                            </div>
                            <div className="form-group">
                                <Form.Control type="text" placeholder="0"  aria-label="" />
                            </div>
                            <div className="form-group">
                                <Form.Control type="text" placeholder="0"  aria-label="" />
                            </div>
                            <div className="form-group">
                                <Form.Control type="text" placeholder="0"  aria-label="" />
                            </div>
                        </div>
                        <div className='mt-3 text-center'>
                            <Image src={Securecheckout} alt='' />
                        </div>
                </Modal.Body>
                <Modal.Footer className="modaleFooter justify-content-end">
                    <button className='btn btn-primary w-100 m-0' onClick={handleConfirmation}>Continue</button>
                </Modal.Footer>
            </Modal>
            <PaymentConfirmationCheck show={showConfirmation} handleClose={handleCloseAll}/>
        </>
    );
};

export default PinModal;
