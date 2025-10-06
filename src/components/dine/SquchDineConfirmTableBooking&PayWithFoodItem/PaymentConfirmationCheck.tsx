"use client";
import React, { useEffect, useState } from 'react';
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/crossGreen.png";
import PaymentGreen from "../../../../public/images/arrow-check.gif"
import ConfirmationAuthor from '../../../../public/images/confirmation-author.png'
import Intersect from '../../../../public/images/Intersect.png'
import Amico from '../../../../public/images/amico.png'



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
            <Modal show={showSecondModal} onHide={closeAll} centered className="common-modal-sec payment-confirm-modal pt-4 modal-pricing-stay order-placed-successfully">
                <Modal.Header className='p-0'>
                    <Button variant="close-btn" onClick={closeAll}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.12344 5.12589C5.3839 4.86551 5.73711 4.71924 6.10539 4.71924C6.47367 4.71924 6.82688 4.86551 7.08733 5.12589L11.9984 10.037L16.9096 5.12589C17.1715 4.87289 17.5223 4.7329 17.8865 4.73606C18.2507 4.73923 18.599 4.88529 18.8565 5.1428C19.114 5.40032 19.2601 5.74867 19.2633 6.11283C19.2664 6.47699 19.1264 6.82783 18.8734 7.08978L13.9623 12.0009L18.8734 16.912C19.1264 17.1739 19.2664 17.5248 19.2633 17.8889C19.2601 18.2531 19.114 18.6015 18.8565 18.859C18.599 19.1165 18.2507 19.2625 17.8865 19.2657C17.5223 19.2689 17.1715 19.1289 16.9096 18.8759L11.9984 13.9648L7.08733 18.8759C6.82539 19.1289 6.47455 19.2689 6.11039 19.2657C5.74623 19.2625 5.39787 19.1165 5.14036 18.859C4.88285 18.6015 4.73678 18.2531 4.73362 17.8889C4.73046 17.5248 4.87045 17.1739 5.12344 16.912L10.0346 12.0009L5.12344 7.08978C4.86307 6.82932 4.7168 6.47611 4.7168 6.10783C4.7168 5.73955 4.86307 5.38634 5.12344 5.12589Z" fill="#23B674"/></svg>
                    </Button>
                </Modal.Header>
                <Modal.Body className="common-modal-body text-center">
                    <div className='green-bg-top-box'>
                        <Image src={Intersect} alt=''></Image>
                        <h2>Booking Successfully!</h2>
                        <p>Your table booking request has been sent. We’ll notify you once the restaurant confirms it.</p>
                    </div>
                    <div className='confirmed-mid-box'>
                        <div className='card-box p-16 mb-4'>
                            <div className='reward-points-sec text-center mb-24'>
                                <Image src={Amico} alt=''></Image>
                                <div className='reward-text d-flex align-items-center gap-2 justify-content-center gap-2 pt-3 pb-2'>
                                    <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M7.99844 16.4979C3.59133 16.4979 0 12.9159 0 8.49942C0 4.0923 3.59133 0.500977 7.99844 0.500977C12.4149 0.500977 15.9969 4.0923 15.9969 8.49942C15.9969 12.9159 12.4149 16.4979 7.99844 16.4979Z" fill="#FFDE50"/><path fill-rule="evenodd" clip-rule="evenodd" d="M7.8125 0.509766H8.18757V2.43202C8.18757 2.67581 7.8125 2.67581 7.8125 2.43202V0.509766Z" fill="#FAA300"/><path fill-rule="evenodd" clip-rule="evenodd" d="M13.5214 2.71387C13.6152 2.80764 13.6995 2.89203 13.7839 2.9858L12.4243 4.34544C12.2555 4.51422 11.9836 4.26104 12.1617 4.08289L13.5214 2.71387Z" fill="#FAA300"/><path fill-rule="evenodd" clip-rule="evenodd" d="M15.9989 8.31128V8.68635H14.0766C13.8234 8.68635 13.8234 8.31128 14.0766 8.31128H15.9989Z" fill="#FAA300"/><path fill-rule="evenodd" clip-rule="evenodd" d="M13.7851 14.0221C13.7007 14.1159 13.6163 14.2003 13.5226 14.2847L12.1629 12.925C11.9848 12.7562 12.2473 12.4843 12.4255 12.6625L13.7851 14.0221Z" fill="#FAA300"/><path fill-rule="evenodd" clip-rule="evenodd" d="M8.00004 16.4971C7.94378 16.4971 7.87814 16.4971 7.8125 16.4971V14.5749C7.8125 14.3217 8.18757 14.3217 8.18757 14.5749V16.4971C8.13131 16.4971 8.06567 16.4971 8.00004 16.4971Z" fill="#FAA300"/><path fill-rule="evenodd" clip-rule="evenodd" d="M2.48677 14.2844C2.393 14.2 2.30861 14.1156 2.21484 14.0218L3.57448 12.6622C3.75264 12.484 4.0152 12.7466 3.84641 12.9247L2.48677 14.2844Z" fill="#FAA300"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.0117188 8.68635V8.31128H1.93397C2.17777 8.31128 2.17777 8.68635 1.93397 8.68635H0.0117188Z" fill="#FAA300"/><path fill-rule="evenodd" clip-rule="evenodd" d="M2.21484 2.9858L2.48677 2.71387L3.84641 4.08289C4.02457 4.25167 3.75264 4.51422 3.58386 4.34544L2.21484 2.9858Z" fill="#FAA300"/><path fill-rule="evenodd" clip-rule="evenodd" d="M7.99849 14.7642C4.54781 14.7642 1.74414 11.9511 1.74414 8.50044C1.74414 5.04977 4.54781 2.24609 7.99849 2.24609C11.4492 2.24609 14.2622 5.04977 14.2622 8.50044C14.2622 11.9511 11.4492 14.7642 7.99849 14.7642Z" fill="#FFBD00"/><path fill-rule="evenodd" clip-rule="evenodd" d="M10.4001 12.3908C10.297 12.3908 8.2716 11.2375 7.99967 11.0874L5.69297 12.3627C5.55232 12.4377 5.38353 12.3158 5.41166 12.1658L5.90864 9.5684L3.98638 7.76805C3.87386 7.65553 3.9395 7.46799 4.08953 7.43986L6.71504 7.11167L7.83089 4.72995C7.9059 4.57992 8.10281 4.57992 8.17783 4.72995L9.29367 7.11167L11.9192 7.43986C12.0786 7.46799 12.1349 7.65553 12.0223 7.76805L10.0907 9.5684L10.5877 12.1658C10.6158 12.2783 10.522 12.3908 10.4001 12.3908Z" fill="#FFEA94"/></svg>
                                    <span>100</span>
                                </div>
                                <h3>Reward Points <span>Earned</span></h3>
                                <p>You’ve earned Reward Points for this order. <span className='d-block'>Your points will be added to your wallet once the order is completed.</span></p>
                            </div>
                            <div className='confirmed-top d-flex justify-content-between flex-md-nowrap flex-wrap gap-2'>
                                <div className='left-confirmed'>
                                    <h6 className='text-start'>Jamrock Restaurant</h6>
                                    <span className='d-flex align-items-center gap-2'>
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.99463 1.375H6.00049C7.54642 1.37517 9.25155 2.2494 9.77588 4.14844L9.82275 4.33594C10.3132 6.49969 9.1093 8.39912 7.80127 9.73926L7.53857 10L7.53662 10.001C7.10862 10.4168 6.5553 10.6249 6.00049 10.625C5.51516 10.625 5.02915 10.4662 4.62451 10.1465L4.45654 10C3.05437 8.65175 1.64927 6.63929 2.17236 4.33105C2.63323 2.30326 4.40242 1.37516 5.99463 1.375Z" fill="#B0B0B0" stroke="#B0B0B0"/><path d="M6.00024 4.08008C6.59386 4.08018 7.07544 4.56163 7.07544 5.15527C7.07533 5.74882 6.5938 6.23036 6.00024 6.23047C5.4066 6.23047 4.92515 5.74889 4.92505 5.15527C4.92505 4.56157 5.40654 4.08008 6.00024 4.08008Z" fill="white" stroke="white"/></svg>
                                        21 Dr Isert St, Accra, Ghana
</span>
                                </div>
                                <div className='right-confirmed'>
                                    <span className='confirmed-box'>Confirmed</span>
                                </div>
                            </div>

                            {/* <div className='author-confirmation d-flex align-items-center gap-2'>
                                <div className='img-box'>
                                    <Image alt='' src={ConfirmationAuthor}></Image>
                                </div>
                                <div className='text-box'>
                                    <p>Hosted by Ananya Mehta</p>
                                </div>
                            </div> */}
                            <div className='table-box '>
                                
                                <div className='confirm-table-details d-flex align-items-center gap-2 justify-content-between'>
                                    <div className='left-box text-start'>
                                        <span>Booking ID:</span>
                                        <p className='m-0 p-0'>Bkd24612</p>
                                    </div>
                                    <div className='right-box text-start'>
                                        <span>Paid Amount:</span>
                                        <p className='m-0 p-0'>₵560.00</p>
                                    </div>
                                </div>

                                <div className='confirm-table-details d-flex align-items-center gap-2 justify-content-between'>
                                    <div className='left-box text-start'>
                                        <span>Booking Date & Time</span>
                                        <p className='m-0 p-0'>07 Jan 2025 | 5:00 PM</p>
                                    </div>
                                    <div className='right-box text-start'>
                                        <span>Booked For Dinner</span>
                                        <p className='m-0 p-0'>07 Jan 2025 at 09:00 PM</p>
                                    </div>
                                </div>
                                <div className='confirm-table-details d-flex align-items-center gap-2 justify-content-between'>
                                    <div className='left-box text-start'>
                                        <span>Number of Guest</span>
                                        <p className='m-0 p-0'>02</p>
                                    </div>
                                    <div className='right-box text-start'>
                                        <span>Table Preference</span>
                                        <p className='m-0 p-0'>Lawn Side Table</p>
                                    </div>
                                </div>
                                <Modal.Footer className="justify-content-end w-100 d-flex p-0 pt-3">
                                
                                    <Button variant="btn btn-primary btn-light flex-auto">Cancel</Button>
                                                    
                                    <Button variant="btn btn-primary  flex-auto">View Booking</Button>
                                                
                                            
                                </Modal.Footer>
                            </div>
                            
                        </div>
                        
                    </div>

                    {/* <!--anurag--> */}

                            

                </Modal.Body>
                
            </Modal>
        </>
    );
};

export default PaymentConfirmationCheck;
