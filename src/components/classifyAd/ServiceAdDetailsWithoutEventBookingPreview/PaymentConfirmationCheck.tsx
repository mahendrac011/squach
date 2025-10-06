"use client";
import React, { useEffect, useState } from 'react';
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import PaymentGreen from "../../../../public/images/arrow-check.gif"
import EventsRecommended01 from '../../../../public/images/events-recommended-01.png'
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

            // Show second modal after 3 seconds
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
        handleClose(); // Close parent flow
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
            <Modal show={showSecondModal} onHide={closeAll} centered className="common-modal-sec payment-confirm-modal w-500 pt-5 modal-pricing-stay">
                <Modal.Header className='p-0'>
                    <Button variant="close-btn" onClick={closeAll}>
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.12344 5.12589C5.3839 4.86551 5.73711 4.71924 6.10539 4.71924C6.47367 4.71924 6.82688 4.86551 7.08733 5.12589L11.9984 10.037L16.9096 5.12589C17.1715 4.87289 17.5223 4.7329 17.8865 4.73606C18.2507 4.73923 18.599 4.88529 18.8565 5.1428C19.114 5.40032 19.2601 5.74867 19.2633 6.11283C19.2664 6.47699 19.1264 6.82783 18.8734 7.08978L13.9623 12.0009L18.8734 16.912C19.1264 17.1739 19.2664 17.5248 19.2633 17.8889C19.2601 18.2531 19.114 18.6015 18.8565 18.859C18.599 19.1165 18.2507 19.2625 17.8865 19.2657C17.5223 19.2689 17.1715 19.1289 16.9096 18.8759L11.9984 13.9648L7.08733 18.8759C6.82539 19.1289 6.47455 19.2689 6.11039 19.2657C5.74623 19.2625 5.39787 19.1165 5.14036 18.859C4.88285 18.6015 4.73678 18.2531 4.73362 17.8889C4.73046 17.5248 4.87045 17.1739 5.12344 16.912L10.0346 12.0009L5.12344 7.08978C4.86307 6.82932 4.7168 6.47611 4.7168 6.10783C4.7168 5.73955 4.86307 5.38634 5.12344 5.12589Z" fill="#23B674"/></svg>
                    </Button>
                </Modal.Header>
                <Modal.Body className="common-modal-body text-center">
                    <div className='green-bg-top-box'>
                        <Image src={Intersect} alt=''></Image>
                        <h2>Ad Successfully Created!</h2>
                        <p>You will be notified once your ad is approved and goes live for users to view.</p>
                    </div>
                    <div className='confirmed-mid-box payment-confirm-modal-box p-24'>
                        <div className='card-box p-16'>
                            <div className='reward-points-sec text-center mb-24'>
                                <Image src={Amico} alt=''></Image>
                                <div className='reward-text d-flex align-items-center gap-2 justify-content-center gap-2 pt-3 pb-2'>
                                    <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M7.99844 16.4979C3.59133 16.4979 0 12.9159 0 8.49942C0 4.0923 3.59133 0.500977 7.99844 0.500977C12.4149 0.500977 15.9969 4.0923 15.9969 8.49942C15.9969 12.9159 12.4149 16.4979 7.99844 16.4979Z" fill="#FFDE50"/><path fill-rule="evenodd" clip-rule="evenodd" d="M7.8125 0.509766H8.18757V2.43202C8.18757 2.67581 7.8125 2.67581 7.8125 2.43202V0.509766Z" fill="#FAA300"/><path fill-rule="evenodd" clip-rule="evenodd" d="M13.5214 2.71387C13.6152 2.80764 13.6995 2.89203 13.7839 2.9858L12.4243 4.34544C12.2555 4.51422 11.9836 4.26104 12.1617 4.08289L13.5214 2.71387Z" fill="#FAA300"/><path fill-rule="evenodd" clip-rule="evenodd" d="M15.9989 8.31128V8.68635H14.0766C13.8234 8.68635 13.8234 8.31128 14.0766 8.31128H15.9989Z" fill="#FAA300"/><path fill-rule="evenodd" clip-rule="evenodd" d="M13.7851 14.0221C13.7007 14.1159 13.6163 14.2003 13.5226 14.2847L12.1629 12.925C11.9848 12.7562 12.2473 12.4843 12.4255 12.6625L13.7851 14.0221Z" fill="#FAA300"/><path fill-rule="evenodd" clip-rule="evenodd" d="M8.00004 16.4971C7.94378 16.4971 7.87814 16.4971 7.8125 16.4971V14.5749C7.8125 14.3217 8.18757 14.3217 8.18757 14.5749V16.4971C8.13131 16.4971 8.06567 16.4971 8.00004 16.4971Z" fill="#FAA300"/><path fill-rule="evenodd" clip-rule="evenodd" d="M2.48677 14.2844C2.393 14.2 2.30861 14.1156 2.21484 14.0218L3.57448 12.6622C3.75264 12.484 4.0152 12.7466 3.84641 12.9247L2.48677 14.2844Z" fill="#FAA300"/><path fill-rule="evenodd" clip-rule="evenodd" d="M0.0117188 8.68635V8.31128H1.93397C2.17777 8.31128 2.17777 8.68635 1.93397 8.68635H0.0117188Z" fill="#FAA300"/><path fill-rule="evenodd" clip-rule="evenodd" d="M2.21484 2.9858L2.48677 2.71387L3.84641 4.08289C4.02457 4.25167 3.75264 4.51422 3.58386 4.34544L2.21484 2.9858Z" fill="#FAA300"/><path fill-rule="evenodd" clip-rule="evenodd" d="M7.99849 14.7642C4.54781 14.7642 1.74414 11.9511 1.74414 8.50044C1.74414 5.04977 4.54781 2.24609 7.99849 2.24609C11.4492 2.24609 14.2622 5.04977 14.2622 8.50044C14.2622 11.9511 11.4492 14.7642 7.99849 14.7642Z" fill="#FFBD00"/><path fill-rule="evenodd" clip-rule="evenodd" d="M10.4001 12.3908C10.297 12.3908 8.2716 11.2375 7.99967 11.0874L5.69297 12.3627C5.55232 12.4377 5.38353 12.3158 5.41166 12.1658L5.90864 9.5684L3.98638 7.76805C3.87386 7.65553 3.9395 7.46799 4.08953 7.43986L6.71504 7.11167L7.83089 4.72995C7.9059 4.57992 8.10281 4.57992 8.17783 4.72995L9.29367 7.11167L11.9192 7.43986C12.0786 7.46799 12.1349 7.65553 12.0223 7.76805L10.0907 9.5684L10.5877 12.1658C10.6158 12.2783 10.522 12.3908 10.4001 12.3908Z" fill="#FFEA94"/></svg>
                                    <span>100</span>
                                </div>
                                <h3>Reward Points <span>Earned</span></h3>
                                <p>You’ve earned reward points for this Transaction.  <span className='d-md-block'>Your reward points will be added to your wallet shortly.</span></p>
                            </div>
                            <div className='confirmed-top d-flex justify-content-between flex-md-nowrap flex-wrap gap-2'>
                                <div className='left-confirmed'>
                                    <h6 className='m-1'>Providing Home Repairs Services</h6>
                                    <span className='d-flex align-items-center gap-2'>
                                        <svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.99463 1.375H6.00049C7.54642 1.37517 9.25155 2.2494 9.77588 4.14844L9.82275 4.33594C10.3132 6.49969 9.1093 8.39912 7.80127 9.73926L7.53857 10L7.53662 10.001C7.10862 10.4168 6.5553 10.6249 6.00049 10.625C5.51516 10.625 5.02915 10.4662 4.62451 10.1465L4.45654 10C3.05437 8.65175 1.64927 6.63929 2.17236 4.33105C2.63323 2.30326 4.40242 1.37516 5.99463 1.375Z" fill="#B0B0B0" stroke="#B0B0B0"/><path d="M6.00024 4.08008C6.59386 4.08018 7.07544 4.56163 7.07544 5.15527C7.07533 5.74882 6.5938 6.23036 6.00024 6.23047C5.4066 6.23047 4.92515 5.74889 4.92505 5.15527C4.92505 4.56157 5.40654 4.08008 6.00024 4.08008Z" fill="white" stroke="white"/></svg>
                                        Lagos, Nigeria</span>
                                </div>
                                <div className='right-confirmed'>
                                    <span className='confirmed-box'>Confirmed</span>
                                </div>
                            </div>

                            <div className='table-box payment-final-update-sec'>
                                <div className='top-update-payment d-flex flex-md-nowrap flex-wrap gap-2 w-100'>
                                    <div className='final-payment-box w-50 text-start'>
                                        <span className='d-block'>Ad ID</span>
                                        <h6>AD-98452167</h6>
                                    </div>
                                    <div className='final-payment-box w-50 text-start'>
                                        <span className='d-block'>Paid Amount</span>
                                        <h6>₦30.00</h6>
                                    </div>
                                </div>
                                <div className='top-update-payment flex-md-nowrap flex-wrap d-flex gap-2 w-100'>
                                    <div className='final-payment-box w-50 text-start'>
                                        <span className='d-block'>Valid From</span>
                                        <h6>04 June 2025</h6>
                                    </div>
                                    <div className='final-payment-box w-50 text-start'>
                                        <span className='d-block'>Valid Through</span>
                                        <h6>04 July 2025</h6>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div className='paid-promotaion-box mt-4'>
                            <div className='box-card mb-4 p-24'>
                                <div className="heading-head d-flex justify-content-between  align-items-center gap-2">
                                    <h6>Paid Promotion</h6>
                                </div>
                                <div className='paid-promotion-box d-flex align-items-center flex-md-nowrap flex-wrap text-start justify-content-between gap-2'>
                                    <div className='left-promotopn d-flex align-items-center gap-2'>
                                        <div className='icons'>
                                            <svg width="44" height="45" viewBox="0 0 44 45" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22 0.693359C34.1503 0.693359 44 10.5431 44 22.6934C44 34.8436 34.1503 44.6934 22 44.6934C9.84974 44.6934 0 34.8436 0 22.6934C0 10.5431 9.84974 0.693359 22 0.693359Z" fill="#EAECF4"/><path d="M22 0.693359C34.1503 0.693359 44 10.5431 44 22.6934C44 34.8436 34.1503 44.6934 22 44.6934C9.84974 44.6934 0 34.8436 0 22.6934C0 10.5431 9.84974 0.693359 22 0.693359Z" stroke="#E5E7EB"/><path d="M16 30.6934C15.7167 30.6934 15.4793 30.5974 15.288 30.4054C15.0967 30.2134 15.0007 29.976 15 29.6934C14.9993 29.4107 15.0953 29.1734 15.288 28.9814C15.4807 28.7894 15.718 28.6934 16 28.6934H28C28.2833 28.6934 28.521 28.7894 28.713 28.9814C28.905 29.1734 29.0007 29.4107 29 29.6934C28.9993 29.976 28.9033 30.2137 28.712 30.4064C28.5207 30.599 28.2833 30.6947 28 30.6934H16ZM16.7 27.1934C16.2167 27.1934 15.7877 27.035 15.413 26.7184C15.0383 26.4017 14.809 26.0017 14.725 25.5184L13.725 19.1684C13.6917 19.1684 13.6543 19.1727 13.613 19.1814C13.5717 19.19 13.534 19.194 13.5 19.1934C13.0833 19.1934 12.7293 19.0477 12.438 18.7564C12.1467 18.465 12.0007 18.1107 12 17.6934C11.9993 17.276 12.1453 16.922 12.438 16.6314C12.7307 16.3407 13.0847 16.1947 13.5 16.1934C13.9153 16.192 14.2697 16.338 14.563 16.6314C14.8563 16.9247 15.002 17.2787 15 17.6934C15 17.81 14.9873 17.9184 14.962 18.0184C14.9367 18.1184 14.9077 18.21 14.875 18.2934L18 19.6934L21.125 15.4184C20.9417 15.285 20.7917 15.11 20.675 14.8934C20.5583 14.6767 20.5 14.4434 20.5 14.1934C20.5 13.7767 20.646 13.4224 20.938 13.1304C21.23 12.8384 21.584 12.6927 22 12.6934C22.416 12.694 22.7703 12.84 23.063 13.1314C23.3557 13.4227 23.5013 13.7767 23.5 14.1934C23.5 14.4434 23.4417 14.6767 23.325 14.8934C23.2083 15.11 23.0583 15.285 22.875 15.4184L26 19.6934L29.125 18.2934C29.0917 18.21 29.0623 18.1184 29.037 18.0184C29.0117 17.9184 28.9993 17.81 29 17.6934C29 17.2767 29.146 16.9224 29.438 16.6304C29.73 16.3384 30.084 16.1927 30.5 16.1934C30.916 16.194 31.2703 16.34 31.563 16.6314C31.8557 16.9227 32.0013 17.2767 32 17.6934C31.9987 18.11 31.853 18.4644 31.563 18.7564C31.273 19.0484 30.9187 19.194 30.5 19.1934C30.4667 19.1934 30.4293 19.1894 30.388 19.1814C30.3467 19.1734 30.309 19.169 30.275 19.1684L29.275 25.5184C29.1917 26.0017 28.9627 26.4017 28.588 26.7184C28.2133 27.035 27.784 27.1934 27.3 27.1934H16.7Z" fill="#455584"/></svg>
                                        </div>
                                        <div className='text'>
                                            <h5>Featured Ad</h5>
                                            <p>From 21-03-2025 to 28-03-2025</p>
                                        </div>
                                    </div>
                                    <div className='right-promotion '>
                                        <span>Validity 7 Days</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        <div className='event-hosts-sec mt-4 text-start'>
                            <div className='box-card mb-4 p-24'> 
                                <div className="heading-head d-flex justify-content-between  align-items-center gap-2">
                                    <h6 className="mb-0">Posted By</h6>
                                </div>
                                <div className='event-hosts-details mt-3'>
                                    <div className="event-host-box d-flex align-items-center justify-content-between gap-2">
                                        <div className='left-img-box d-flex align-items-center gap-2'>
                                            <div className='img'>
                                                <Image src={EventsRecommended01} alt=""></Image>
                                            </div>
                                            <div className='text'>
                                                <h6>Kwame</h6>
                                                <p>From : Lagos, Nigeria <span className='text-green d-block'><svg width="12" height="12" viewBox="0 0 12 12" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="12" height="12" rx="6" fill="#20A66A"/><path d="M5.68266 6.20992L5.26266 5.78992C5.20266 5.72992 5.13266 5.69992 5.05266 5.69992C4.97266 5.69992 4.90266 5.72992 4.84266 5.78992C4.78266 5.84992 4.75266 5.92122 4.75266 6.00382C4.75266 6.08642 4.78266 6.15762 4.84266 6.21742L5.47266 6.85492C5.53266 6.91492 5.60266 6.94492 5.68266 6.94492C5.76266 6.94492 5.83266 6.91492 5.89266 6.85492L7.16766 5.57992C7.22766 5.51992 7.25766 5.44872 7.25766 5.36632C7.25766 5.28392 7.22766 5.21262 7.16766 5.15242C7.10766 5.09222 7.03646 5.06222 6.95406 5.06242C6.87166 5.06262 6.80036 5.09262 6.74016 5.15242L5.68266 6.20992ZM5.99766 8.96992C5.96266 8.96992 5.93016 8.96742 5.90016 8.96242C5.87016 8.95742 5.84016 8.94992 5.81016 8.93992C5.13516 8.71492 4.59766 8.29872 4.19766 7.69132C3.79766 7.08392 3.59766 6.43012 3.59766 5.72992V4.31242C3.59766 4.18742 3.63396 4.07492 3.70656 3.97492C3.77916 3.87492 3.87286 3.80242 3.98766 3.75742L5.78766 3.08242C5.85766 3.05742 5.92766 3.04492 5.99766 3.04492C6.06766 3.04492 6.13766 3.05742 6.20766 3.08242L8.00766 3.75742C8.12266 3.80242 8.21646 3.87492 8.28906 3.97492C8.36166 4.07492 8.39786 4.18742 8.39766 4.31242V5.72992C8.39766 6.42992 8.19766 7.08372 7.79766 7.69132C7.39766 8.29892 6.86016 8.71512 6.18516 8.93992C6.15516 8.94992 6.12516 8.95742 6.09516 8.96242C6.06516 8.96742 6.03266 8.96992 5.99766 8.96992Z" fill="white"/></svg>  Verified User</span></p>
                                            </div>
                                        </div>
                                        <div className="right-text-box txet-end">
                                            <div className="top-review text-end d-flex align-items-center gap-1 justify-content-end">
                                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="8" cy="8.30469" r="8" fill="#DB8AE8"/><path d="M8.76559 4.53315L9.54782 6.0976C9.65448 6.31537 9.93893 6.52426 10.1789 6.56426L11.5967 6.79982C12.5034 6.95093 12.7167 7.60871 12.0634 8.2576L10.9611 9.35982C10.7745 9.54648 10.6723 9.90648 10.73 10.1643L11.0456 11.5287C11.2945 12.6087 10.7211 13.0265 9.76559 12.462L8.4367 11.6754C8.1967 11.5332 7.80115 11.5332 7.5567 11.6754L6.22782 12.462C5.2767 13.0265 4.69893 12.6043 4.94782 11.5287L5.26337 10.1643C5.32115 9.90648 5.21893 9.54648 5.03226 9.35982L3.93004 8.2576C3.28115 7.60871 3.49004 6.95093 4.3967 6.79982L5.81448 6.56426C6.05004 6.52426 6.33448 6.31537 6.44115 6.0976L7.22337 4.53315C7.65004 3.68426 8.34337 3.68426 8.76559 4.53315Z" fill="white"/></svg>
                                                <span>4.2</span>
                                            </div>
                                            <p className="m-0 p-0">5 reviews</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                    </div>

                    {/* <!--anurag--> */}

                </Modal.Body>
                <Modal.Footer className="footer-step-form modal-footer-box p-0 m-0">
                    <div className='d-flex flex-md-nowrap flex-wrap align-items-center gap-2 justify-content-md-end justify-content-center p-24 pt-0 w-100'>
                        <Button type='button' className="btn btn-border-payment m-0 w-md-50 w-100 d-flex align-items-center bg-white justify-content-center gap-1  text-purple border-white">
                            <span>Close</span>
                        </Button>
                        <Button type='button' className='btn btn-primary w-md-50 w-100 d-flex align-items-center justify-content-center gap-1'> 
                            <span>View My Ad</span> 
                        </Button>
                    </div>
                </Modal.Footer>
            </Modal>
        </>
    );
};

export default PaymentConfirmationCheck;
