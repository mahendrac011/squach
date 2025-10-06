"use client";

import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';
import PaymentMethodModal from './PaymentMethodModal';

const PaymentSettlementModal = ({ show, handleClose }: any) => {
  const [selected, setSelected] = useState('Public');
  const [showPaymentMethod, setShowPaymentMethod] = useState(false);

  const handlePaymentMethod = () => {
    handleClose(); 
    setTimeout(() => {
      setShowPaymentMethod(true);
    }, 300);
  };

  const handleCloseAll = () => {
    setShowPaymentMethod(false);
  };

    

  return (
    <>
    <Modal show={show}  onHide={handleClose} centered className="settle-payment-modal common-modal-sec w-500 pt-4">
      <Modal.Header className="border-0 ">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-0">
        <div className="modal-content-inner p-0">
          <div className='d-flex align-items-center gap-2 p-24 pb-0'>
            <h5 className='m-0'>How do yo want to settle payment?</h5>
          </div>
          <hr className='light-grey-border'/>
          <div className='madal-offer-sec mb-0 p-24 pt-0'>
            <div className='modal-content-settle'>
                <Form className="mt-4">
                    <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                        <div className='set-box-privacy position-relative'>
                            <div className='radio-checkbox-box d-flex align-items-center gap-4 border-payment-box justify-content-between'>
                                <div className='text-squch'>
                                    <span className='heading-text'>Full Payment</span>
                                    <span className='sub-text w-100 d-block'>Meet the seller & handover the cash</span>
                                </div>
                                <div className='btn-checkbox position-static'>
                                    <label>
                                        <input type='radio' name='busradio' checked={selected === 'Public'} onChange={() => setSelected('Public')}/>
                                        <b className='d-block'></b>
                                        <div className='amount-modal-box'>
                                            <p>Enter Amount</p>
                                            <div className='amount-border-box'>
                                                <Form.Group className="d-flex align-items-center gap-2" controlId="exampleForm.ControlInput1">
                                                    <Form.Label>₦</Form.Label>
                                                    <Form.Control type="email" placeholder="2500" />
                                                </Form.Group>
                                            </div>
                                        </div>
                                    </label>
                                </div>
                            </div>
                            <div className='radio-checkbox-box d-flex align-items-center gap-4 border-payment-box justify-content-between'>
                                <div className='text-squch'>
                                    <span className='heading-text'>Partial Payment</span>
                                    <span className='sub-text w-100 d-block'>Pay some advance now rest pay on meetup</span>
                                </div>
                                <div className='btn-checkbox position-static'>
                                    <label>
                                        <input type='radio' name='busradio' checked={selected === 'Followers'} onChange={() => setSelected('Followers')}/>
                                        <b className='d-block'></b>
                                        <div className='amount-modal-box'>
                                            <p>Enter Amount</p>
                                            <div className='amount-border-box'>
                                                <Form.Group className="d-flex align-items-center gap-2" controlId="exampleForm.ControlInput1">
                                                    <Form.Label>₦</Form.Label>
                                                    <Form.Control type="email" placeholder="700" />
                                                </Form.Group>
                                            </div>
                                        </div>
                                    </label>
                                </div>
                            </div>
                        </div>
                    </Form.Group>
                </Form>
            </div>
          </div>
        </div>
      </Modal.Body>
        <Modal.Footer className="footer-step-form modal-footer-box p-0 m-0">
            <div className='d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-24 pt-0 w-100'>
                <Button type='button' className="btn btn-grey m-0" onClick={handleClose}> Cancel</Button>
                <Button type='button' className='btn btn-primary'  onClick={handlePaymentMethod}> Confirm </Button>
            </div>
        </Modal.Footer>
    </Modal>
    <PaymentMethodModal show={showPaymentMethod} handleClose={handleCloseAll} />
    </>
  )
}

export default PaymentSettlementModal