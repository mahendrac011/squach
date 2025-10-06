"use client";
import React, { useEffect, useState } from 'react';
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import PaymentGreen from "../../../../public/images/arrow-check.gif"
import EventsRecommended01 from '../../../../public/images/events-recommended-01.png'
import Intersect from '../../../../public/images/Intersect.png'
import Amico from '../../../../public/images/amico.png'
import Walletlogo from '../../../../public/images/Wallet-logo.svg';
import Link from 'next/link';


const PaymentConfirmationCheck = ({ show, handleClose }: any) => {
    const [showFirstModal, setShowFirstModal] = useState(show);
    const [showSecondModal, setShowSecondModal] = useState(false);

    useEffect(() => {
        let timer: NodeJS.Timeout;

        if (show) {
            setShowFirstModal(true);
            setShowSecondModal(false);
            // After 40 seconds, hide the first and show the second modal
            timer = setTimeout(() => {
                setShowFirstModal(false);
                setShowSecondModal(true);
            }, 3000);
        }

        return () => clearTimeout(timer);
    }, [show]);

    const closeAll = () => {
        setShowFirstModal(false);
        setShowSecondModal(false);
        handleClose(); // callback to parent
    };

    return (
        <>
            {/* First Modal */}
            <Modal show={showFirstModal} onHide={closeAll} centered className="common-modal-sec p-0 paymentGreenModal m-0 modal-pricing-stay bg-transparent">
                <Modal.Body className="text-center ">
                    <div className="confirmation-loader-modal">
                        <div className="checkmark-icon ">
                            <Image src={PaymentGreen} alt='' className=''></Image>
                        </div>
                    </div>
                </Modal.Body>
            </Modal>

            {/* Second Modal */}
            <Modal show={showSecondModal} onHide={closeAll} centered className="common-modal-sec payment-confirm-modal pt-5 modal-pricing-stay">
                <Modal.Header className='p-0'>
                    <Button variant="close-btn" onClick={closeAll}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.12344 5.12589C5.3839 4.86551 5.73711 4.71924 6.10539 4.71924C6.47367 4.71924 6.82688 4.86551 7.08733 5.12589L11.9984 10.037L16.9096 5.12589C17.1715 4.87289 17.5223 4.7329 17.8865 4.73606C18.2507 4.73923 18.599 4.88529 18.8565 5.1428C19.114 5.40032 19.2601 5.74867 19.2633 6.11283C19.2664 6.47699 19.1264 6.82783 18.8734 7.08978L13.9623 12.0009L18.8734 16.912C19.1264 17.1739 19.2664 17.5248 19.2633 17.8889C19.2601 18.2531 19.114 18.6015 18.8565 18.859C18.599 19.1165 18.2507 19.2625 17.8865 19.2657C17.5223 19.2689 17.1715 19.1289 16.9096 18.8759L11.9984 13.9648L7.08733 18.8759C6.82539 19.1289 6.47455 19.2689 6.11039 19.2657C5.74623 19.2625 5.39787 19.1165 5.14036 18.859C4.88285 18.6015 4.73678 18.2531 4.73362 17.8889C4.73046 17.5248 4.87045 17.1739 5.12344 16.912L10.0346 12.0009L5.12344 7.08978C4.86307 6.82932 4.7168 6.47611 4.7168 6.10783C4.7168 5.73955 4.86307 5.38634 5.12344 5.12589Z" fill="#23B674"/></svg>
                    </Button>
                </Modal.Header>
                <Modal.Body className="common-modal-body text-center">
                    <div className='green-bg-top-box position-relative'>
                        <Link href="" className='mb-3  position-absolute icons-home-box'>
                            <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <rect width="34" height="34" rx="8" fill="#20A66A"/>
                                <path d="M17 6.93359L28.0273 17.9727L26.9727 19.0273L26 18.0664V27.5H18.5V20H15.5V27.5H8V18.0664L7.02734 19.0273L5.97266 17.9727L17 6.93359ZM24.5 26V16.5664L17 9.06641L9.5 16.5664V26H14V18.5H20V26H24.5Z" fill="white"/>
                            </svg>
                        </Link>
                        <Image src={Intersect} alt=''></Image>
                        <h2 className='mt-0'>Payment Successfully</h2>
                        <p className='mb-0 transId'> Transection Id #1234567890 </p>
                    </div>
                    <div className='confirmed-mid-box payment-confirm-modal-box p-16'>
                        <div className='card-box p-16'>
                            <div className='pymntamtText mb-24'>
                                <div className=' d-flex justify-content-between'>
                                    <h3>$100.00</h3>
                                    <Image src={Walletlogo} alt='wallet-logo' className='object-fit-none'/>
                                </div>
                                <p>25 July 2025 at 02:00PM</p>
                            </div>
                            <div className='text-start'>
                                <div className="heading-head mb-1">
                                    <h6 className="mb-0 fw-medium">Paid To</h6>
                                </div>
                                <div className='userCard'> 
                                    <div className='left-img-box d-flex gap-2'>
                                        <div className='img'>
                                            <Image src={EventsRecommended01} alt=""></Image>
                                        </div>
                                        <div className='cardText'>
                                            <h6>David Dan</h6>
                                            <p> daviddan@unitedinstantly.com </p>
                                            <p> +123 - 1234567890 </p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='w-100'>
                                <Button type='button' className="stranbtn border-0 m-0 w-100 d-flex align-items-center justify-content-center gap-2 bg-transparent mb-1">
                                    <span>Sell all Transections</span>
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none"> <path d="M9.62033 3.95337L13.667 8.00004L9.62033 12.0467" stroke="#838383" stroke-width="1.45455" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/> <path d="M2.33371 8H13.5537" stroke="#838383" strokeWidth="1.45455" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round"/> </svg>
                                </Button>
                                <Button type='button' className='btn btn-primary w-100 d-flex align-items-center justify-content-center gap-2'> 
                                    <span>Share on Chat</span> 
                                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" ><path d="M12.375 10.0776C11.5105 10.0776 10.7486 10.4763 10.2701 11.0827L6.13304 9.09665C6.20173 8.87716 6.25 8.64969 6.25 8.40967C6.25 8.08411 6.1788 7.77461 6.05581 7.48993L10.3855 5.04737C10.8673 5.57751 11.5755 5.92139 12.375 5.92139C13.8225 5.92139 15 4.81749 15 3.46045C15 2.10341 13.8225 0.999512 12.375 0.999512C10.9275 0.999512 9.75 2.10341 9.75 3.46045C9.75 3.77318 9.81869 4.06983 9.93264 4.34524L5.5901 6.79496C5.10868 6.28057 4.41066 5.94873 3.625 5.94873C2.17749 5.94873 1 7.05263 1 8.40967C1 9.76671 2.17749 10.8706 3.625 10.8706C4.50379 10.8706 5.27849 10.4602 5.75519 9.83685L9.87865 11.8164C9.8027 12.0462 9.75 12.2856 9.75 12.5386C9.75 13.8956 10.9275 14.9995 12.375 14.9995C13.8225 14.9995 15 13.8956 15 12.5386C15 11.1815 13.8225 10.0776 12.375 10.0776Z" fill="white"/></svg>
                                </Button>
                            </div>
                        </div>
                        
                    </div>

                </Modal.Body>
            </Modal>
        </>
    );
};

export default PaymentConfirmationCheck;
