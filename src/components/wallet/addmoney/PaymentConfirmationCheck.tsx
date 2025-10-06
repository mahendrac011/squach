"use client";
import React, { useEffect, useState } from 'react';
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import PaymentGreen from "../../../../public/images/arrow-check.gif"
import EventsRecommended01 from '../../../../public/images/events-recommended-01.png'
import Intersect from '../../../../public/images/Intersect.png'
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
                        <h2 className='mt-0'>Money Added Successfully!</h2>
                        <p className='mb-0 transId'> Transection Id #1234567890 </p>
                    </div>
                    <div className='confirmed-mid-box payment-confirm-modal-box p-16'>
                        <div className='card-box p-16'>
                            <div className='pymntamtText mb-24'>
                                <div className=' d-flex justify-content-between'>
                                    <h3>$1000.00</h3>
                                    <Image src={Walletlogo} alt='wallet-logo' className='object-fit-none'/>
                                </div>
                                <p>25 July 2025 at 02:00PM</p>
                            </div>
                            <div className='text-start'>
                                <div className='userCard'> 
                                    <div className='left-img-box d-flex justify-content-between align-items-center gap-2'>
                                        <div className='cardText'>
                                            <h6 className='pb-1'>$3400.00</h6>
                                            <p> Current Wallet Balance </p>
                                        </div>
                                        <div className='img'>
                                            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                                                <path d="M8.25 10.1248H3.75C3.45163 10.1248 3.16548 10.0063 2.9545 9.79529C2.74353 9.58431 2.625 9.29816 2.625 8.99979V4.49979C2.625 4.20142 2.74353 3.91528 2.9545 3.7043C3.16548 3.49332 3.45163 3.37479 3.75 3.37479C4.04837 3.37479 4.33452 3.49332 4.5455 3.7043C4.75647 3.91528 4.875 4.20142 4.875 4.49979V6.28104L5.60625 5.54979C7.34974 3.79931 9.71689 2.81266 12.1875 2.80667H12.24C14.6894 2.80073 17.0426 3.75959 18.7903 5.47573C18.8959 5.57902 18.9802 5.70211 19.0383 5.83796C19.0963 5.97382 19.1271 6.11978 19.1287 6.26751C19.1304 6.41524 19.1029 6.56185 19.0479 6.69897C18.9929 6.83609 18.9114 6.96104 18.8081 7.06667C18.7048 7.1723 18.5817 7.25655 18.4459 7.31461C18.31 7.37268 18.1641 7.40341 18.0163 7.40507C17.8686 7.40672 17.722 7.37926 17.5849 7.32425C17.4478 7.26925 17.3228 7.18777 17.2172 7.08448C15.8757 5.77438 14.072 5.04587 12.1969 5.05693C10.3219 5.06799 8.52683 5.81771 7.20094 7.14354L6.46875 7.87479H8.25C8.54837 7.87479 8.83452 7.99332 9.0455 8.2043C9.25647 8.41528 9.375 8.70142 9.375 8.99979C9.375 9.29816 9.25647 9.58431 9.0455 9.79529C8.83452 10.0063 8.54837 10.1248 8.25 10.1248ZM20.25 13.8748H15.75C15.4516 13.8748 15.1655 13.9933 14.9545 14.2043C14.7435 14.4153 14.625 14.7014 14.625 14.9998C14.625 15.2982 14.7435 15.5843 14.9545 15.7953C15.1655 16.0063 15.4516 16.1248 15.75 16.1248H17.5312L16.8 16.856C15.4761 18.1865 13.6782 18.9371 11.8012 18.9429H11.7609C9.89978 18.9477 8.11163 18.2192 6.78375 16.9151C6.57042 16.7065 6.28295 16.5912 5.98459 16.5945C5.68623 16.5979 5.40142 16.7196 5.19281 16.9329C4.9842 17.1462 4.86888 17.4337 4.87222 17.7321C4.87557 18.0304 4.99729 18.3152 5.21063 18.5239C6.95833 20.24 9.31154 21.1989 11.7609 21.1929H11.8125C14.2822 21.1852 16.6479 20.1976 18.39 18.447L19.125 17.7185V19.4998C19.125 19.7982 19.2435 20.0843 19.4545 20.2953C19.6655 20.5063 19.9516 20.6248 20.25 20.6248C20.5484 20.6248 20.8345 20.5063 21.0455 20.2953C21.2565 20.0843 21.375 19.7982 21.375 19.4998V14.9998C21.375 14.7014 21.2565 14.4153 21.0455 14.2043C20.8345 13.9933 20.5484 13.8748 20.25 13.8748Z" fill="#B0B0B0"/>
                                            </svg>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className='w-100 d-flex align-items-center justify-content-center gap-2'>
                                <Button type='button' className="admBtn border-0 m-0 w-50 d-flex align-items-center justify-content-center gap-2 mb-1">
                                    <span> Add More</span>
                                </Button>
                                <Button type='button' className='btn btn-primary w-50 d-flex align-items-center justify-content-center gap-2'> 
                                    <span> Done </span> 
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
