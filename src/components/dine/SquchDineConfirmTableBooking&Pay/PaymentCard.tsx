import React from 'react'
import Image from "next/image";
import Accordion from 'react-bootstrap/Accordion';
import CloseModal from "../../../../public/images/close-modal.png";
import PaymentLogo1 from "../../../../public/images/payment-logo-1.png";
import PaymentLogo2 from "../../../../public/images/payment-logo-2.png";
import PaymentLogo3 from "../../../../public/images/payment-logo-3.png";
import PaymentLogo4 from "../../../../public/images/payment-logo-4.png";
import SquchmartPaymentSuccessful from './SquchmartPaymentSuccessful';
import { useState } from 'react';
import PaymentConfirmationCheck from './PaymentConfirmationCheck';

const PaymentCard = ({ show, handleClose }: any) => {
    const [checkInDate, setCheckInDate] = useState(null);
    const [checkOutDate, setCheckOutDate] = useState(null);

    const [showCancelConfirmation, setShowCancelConfirmation] = useState(false);

    // const [selectedOption, setSelectedOption] = useState('pay-now');
    const [showPromoChange, setShowPromoChange] = useState(false);
  return (
    <div>
        <div className='delivery-payment-method mt-3'>
            <h5 className='mb-3'><strong>Payment method</strong></h5>
             <div className='sec-credit-card-details p-0'>
                        <div className='payment-mode mb-3'>  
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
                                        <label className='payment-label d-flex align-items-center' onClick={() => setShowPromoChange(true)}>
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
                        <div className='booking-summary-box bg-white mb-3'>
                        <div className='form-block-head'>
                            <div className='form-ttl mb-2'>Credit card details</div>
                            <p className='m-0'>Enter your card details to proceed with payment</p>
                        </div>
                        <div className='row'>
                            <div className='col-12 form-group'>
                                <div className='form-fild'>
                                    <input type="text" className="form-control" placeholder="Card Number" />
                                </div>
                            </div>
                        </div>
                        <div className='row'>
                            <div className='col-12 form-group'>
                                <div className='form-fild'>
                                    <input type="text" className="form-control" placeholder="Card Holder Name" />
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
        <PaymentConfirmationCheck show={showPromoChange} handleClose={() => setShowPromoChange(false)} />
    </div>
  )
}

export default PaymentCard