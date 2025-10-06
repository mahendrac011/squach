'use client'
import React from 'react'
import Link from 'next/link'
import { Form } from 'react-bootstrap';
import { useState } from 'react';
import PaymentMethodModal from '../PaymentMethodModal';
import GetAppsDownload from '../GetAppsDownload';

const Addmoney = () => {

    const [value, setValue] = useState('');
    const [focused, setFocused] = useState(false);

    const isActive = focused || value.trim().length > 0;
    const [showPaymentMethod, setShowPaymentMethod] = useState(false);

    const handlePaymentMethod = () => {
        // handleClose();
        setTimeout(() => {
            setShowPaymentMethod(true);
        }, 300);
    };

    const handleCloseAll = () => {
        setShowPaymentMethod(false);
    };

    return (
        <>
            <div className="d-md-block d-none">
                <GetAppsDownload />
            </div>
            <div className="bg-light-color">
                <div className="px-40 pt-4 pb-4">
                    <div className='top-back-box d-flex align-items-center'>
                        <div className='left-btn'>
                            <Link href="" className='btn btn-back-btn p-0 m-0'>
                                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="10" fill="white" /><path d="M17.57 13.9302L11.5 20.0002L17.57 26.0702" stroke="#78297F" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" /><path d="M28.5019 20H11.6719" stroke="#78297F" strokeWidth="2" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </Link>
                        </div>
                        <h5 className='mb-0 ps-3 backlinkHeading'> Add Money </h5>
                    </div>
                </div>
            </div>
            <div className='text-center'>
                <div className='px-40 addmoneyContent'>
                    <div className='NameImage'> dd </div>
                    <h2 className='mb-1'> David Dan </h2>
                    <h5 className='mb-2'>daviddan@unitedinstantly.com</h5>
                    <p> +123 - 1234567890 </p>
                    <div className="form-group mb-5 mt-5 position-relative">
                        <Form.Control type="text" placeholder="Enter Amount" aria-label="Enter Amount" value={value} onFocus={() => setFocused(true)} onBlur={() => setFocused(false)} onChange={(e) => setValue(e.target.value)} />
                        <p className={`dolr ${isActive ? 'active' : ''}`}>$</p>
                    </div>
                    <Link href='#' className='btn btn-primary m-0' onClick={handlePaymentMethod}> Add Money </Link>
                </div>
            </div>
            <PaymentMethodModal show={showPaymentMethod} handleClose={handleCloseAll} />
        </>
    )
}

export default Addmoney
