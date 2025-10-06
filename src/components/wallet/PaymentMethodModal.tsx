"use client";

import React, { useState } from 'react';
import { Modal, Button, Form } from 'react-bootstrap';
import Image from 'next/image';
import CloseModal from "../../../public/images/close-modal.png";
import Squchwalletlogo from '../../../public/images/SquchWallet-logo.svg';
import PaymentLogo1 from "../../../public/images/payment-logo-1.png";
import PaymentLogo2 from "../../../public/images/payment-logo-2.png";
import PaymentLogo3 from "../../../public/images/payment-logo-3.png";
import PaymentLogo4 from "../../../public/images/payment-logo-4.png";

import Accordion from 'react-bootstrap/Accordion';

import Link from 'next/link';
import PaymentConfirmationCheck from './addmoney/PaymentConfirmationCheck';

const PaymentMethodModal = ({ show, handleClose }: any) => {
  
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
    <Modal show={show} onHide={handleClose} centered className="settle-payment-modal common-modal-sec w-500 pt-4">
      <Modal.Header className="border-0 ">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-0">
        <div className="modal-content-inner p-0">
          <div className='d-flex align-items-center gap-2 p-24 pb-0'>
            <h5 className='m-0'>Payment method</h5>
          </div>
          <hr className='light-grey-border'/>
          <div className='madal-offer-sec mb-0 p-24 pt-0'>
            <div className='modal-content-payment-amount'>
                 <div className='sec-credit-card-details p-0 bg-transparent'>
                        <div className='payment-mode'>
                            <Accordion>
                                <Accordion.Item eventKey="0">
                                    <Accordion.Header>
                                    <label className='payment-label p-0 d-flex align-items-center'>
                                                <div className='payment-icon'>
                                                    <Image src={PaymentLogo1} alt=''/>
                                                </div>
                                                <div className='flex-grow-1'>
                                                <b className='payment-ttl d-block'>Card Payment</b>
                                                <small className='bank-name d-block'>Pay using Credit/Debit card</small>
                                                </div>
                                            </label>
                                    </Accordion.Header>
                                    <Accordion.Body className='p-0'>
                                      <ul className='d-flex flex-column list-payment list-unstyled m-0'>
                                        <li>
                                            <label className='payment-label d-flex align-items-center'>
                                                <input type='radio' name="radio"/>
                                                <div className='payment-icon'>
                                                    <Image src={Squchwalletlogo} alt=''/>
                                                </div>
                                                <div className='flex-grow-1'>
                                                <b className='payment-ttl d-block'>Squch Wallet</b>
                                                <small className='bank-name d-block txtGreen'>Wallet Balance ₦5000</small>
                                                </div>
                                            </label>
                                        </li>
                                        <li>
                                            <label className='payment-label d-flex align-items-center'>
                                                <input type='radio' name="radio"/>
                                                <div className='payment-icon'>
                                                    <Image src={PaymentLogo1} alt=''/>
                                                </div>
                                                <div className='flex-grow-1'>
                                                <b className='payment-ttl d-block'>Credit card / Debit card</b>
                                                <small className='bank-name d-block'>bank name</small>
                                                </div>
                                            </label>
                                        </li>
                                        <li>
                                            <label className='payment-label d-flex align-items-center'>
                                                <input type='radio' name="radio"/>
                                                <div className='payment-icon'>
                                                    <Image src={PaymentLogo2} alt=''/>
                                                </div>
                                                <div className='flex-grow-1'>
                                                <b className='payment-ttl d-block'>Paypal</b>
                                                <small className='bank-name d-block'>pay using PayPal account or credit card /Debit card</small>
                                                </div>
                                            </label>
                                        </li>
                                        <li>
                                            <label className='payment-label d-flex align-items-center'>
                                                <input type='radio' name="radio"/>
                                                <div className='payment-icon'>
                                                    <Image src={PaymentLogo3} alt=''/>
                                                </div>
                                                <div className='flex-grow-1'>
                                                <b className='payment-ttl d-block'>Flutterwave </b>
                                                <small className='bank-name d-block'>Pay Using Flutterwave  account</small>
                                                </div>
                                            </label>
                                        </li>
                                        <li>
                                            <label className='payment-label d-flex align-items-center'>
                                                <input type='radio' name="radio"/>
                                                <div className='payment-icon'>
                                                    <Image src={PaymentLogo4} alt=''/>
                                                </div>
                                                <div className='flex-grow-1'>
                                                <b className='payment-ttl d-block'>Paystack </b>
                                                <small className='bank-name d-block'>Pay Using Paystack account</small>
                                                </div>
                                            </label>
                                        </li>
                                      </ul>
                                    </Accordion.Body>
                                </Accordion.Item>
                            </Accordion>
                        </div>
                        <div className='form-block-head'>
                            <div className='form-ttl'>Debit or credit card</div>
                            <p className='m-0'>Enter your card details to proceed with payment</p>
                        </div>
                        <div className='row'>
                            <div className='col-12 form-group'>
                                <div className='form-fild'>
                                    <input type="text" className="form-control" placeholder="Card number" />
                                </div>
                            </div>
                        </div>
                        <div className='row'>
                            <div className='col-12 form-group'>
                                <div className='form-fild'>
                                    <input type="text" className="form-control" placeholder="Card holder name" />
                                </div>
                            </div>
                        </div>
                        <div className='row'>
                            <div className='col-md-6 form-group'>
                                <div className='form-fild'>
                                    <input type="text" className="form-control" placeholder="Exp" />
                                </div>
                            </div>
                            <div className='col-md-6 form-group'>
                                <div className='form-fild'>
                                    <input type="text" className="form-control" placeholder="CVV" />
                                </div>
                            </div>
                        </div>
                    </div>
            </div>
          </div>
        </div>
      </Modal.Body>
        <Modal.Footer className="footer-step-form modal-footer-box p-0 m-0">
            <div className='d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-24 pt-0 w-100'>
                <Button type='button' className="btn btn-grey m-0" onClick={handleClose}> Cancel</Button>
                <Button type='button' className='btn btn-primary' onClick={handleConfirmation}> Confirm </Button>
            </div>
        </Modal.Footer>
    </Modal>
    <PaymentConfirmationCheck show={showConfirmation} handleClose={handleCloseAll}/>
    </>
  )
}

export default PaymentMethodModal