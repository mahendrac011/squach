"use client";
import React from 'react'
import Image from "next/image";
import Accordion from 'react-bootstrap/Accordion';
import CloseModal from "../../../../public/images/close-modal.png";
import PaymentLogo1 from "../../../../public/images/payment-logo-1.png";
import PaymentLogo2 from "../../../../public/images/payment-logo-2.png";
import PaymentLogo3 from "../../../../public/images/payment-logo-3.png";
import PaymentLogo4 from "../../../../public/images/payment-logo-4.png";


const PaymentMethod = () => {
  return (
    <div className='paymentMethodSec'>
       <div className='sec-credit-card-details px-0'>
                        <div className='payment-mode'>
                            <h2 className="heading02 mb-3 mt-4">Payment Mode</h2>
                            <Accordion>
                                <Accordion.Item eventKey="0">
                                    <Accordion.Header>
                                    <label className='payment-label p-0 d-flex align-items-center'>
                                                <div className='payment-icon'>
                                                    <Image src={PaymentLogo1} alt=''/>
                                                </div>
                                                <div className='flex-grow-1'>
                                                <b className='payment-ttl d-block'>Credit card / Debit card</b>
                                                <small className='bank-name d-block'>bank name</small>
                                                </div>
                                            </label>
                                    </Accordion.Header>
                                    <Accordion.Body className='p-0'>
                                      <ul className='d-flex flex-column list-payment list-unstyled m-0'>
                                        <li>
                                            <label className='payment-label d-flex align-items-center'>
                                                <input  type='radio' name="radio"/>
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
                        <div className='bg-white p-2 round-8 border1'>
                        <div className='form-block-head'>
                            <div className='form-ttl'>Debit or credit card</div>
                            <p className='m-0'>Enter your card details to proceed with payment</p>
                        </div>
                        <div className='row'>
                            <div className='col-12 form-group'>
                                <div className='form-fild'>                                    
                                    <input type="text" className="form-control" placeholder='Card number' />
                                </div>
                            </div>
                        </div>
                        <div className='row'>
                            <div className='col-12 form-group'>
                                <div className='form-fild'>
                                    <input type="text" className="form-control" placeholder='Card holder name' />
                                </div>
                            </div>
                        </div>
                        
                        <div className='row'>
                            <div className='col-md-6 form-group'>
                                <div className='form-fild'>
                                    <input type="text" className="form-control" placeholder='Exp' />
                                </div>
                            </div>
                            <div className='col-md-6 form-group'>
                                <div className='form-fild'>
                                    <input type="text" className="form-control" placeholder='CVV' />
                                </div>
                            </div>
                        </div>
                       </div>

                    </div>
    </div>
  )
}

export default PaymentMethod
