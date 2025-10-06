"use client";
import React from 'react'
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';

import ImageStore from "../../../../public/images/store-image.jpg";

const ModalAddCustomerReviews = ({ show, handleClose }: any) => {
    return (
        <div>
            <Modal show={show} onHide={handleClose} centered className="modal-filter w-500 review-modal-sec pt-4">
                <Modal.Header>
                    <Button variant="close-btn" onClick={handleClose}>
                        <Image src={CloseModal} alt="" />
                    </Button>
                </Modal.Header>
                <Modal.Body className="review-modal-body">
                    <div className='review-modal-sec'>
                        <div className='d-flex align-items-center gap-2 p-0 pb-0'>
                            <h5 className='m-0'>Submit your review</h5>
                        </div>
                        <hr className='light-grey-border'/>
                        {/* <div className="modal-block-header mb-3">
                            <h2 className="modal-title text-capitalize">Submit your review</h2>
                        </div> */}
                        <div className="modal-review-container">
                            <p>Add Your Rating</p>
                            <div className="star-rating-flex d-flex align-items-center">
                                <span className="star">
                                    <svg width="24" height="22" viewBox="0 0 24 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12 0L14.6942 8.2918H23.4127L16.3593 13.4164L19.0534 21.7082L12 16.5836L4.94658 21.7082L7.64074 13.4164L0.587322 8.2918H9.30583L12 0Z" fill="#DB8AE8" />
                                    </svg>
                                </span>
                                <span className="star">
                                    <svg width="24" height="22" viewBox="0 0 24 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12 0L14.6942 8.2918H23.4127L16.3593 13.4164L19.0534 21.7082L12 16.5836L4.94658 21.7082L7.64074 13.4164L0.587322 8.2918H9.30583L12 0Z" fill="#DB8AE8" />
                                    </svg>
                                </span>
                                <span className="star">
                                    <svg width="24" height="22" viewBox="0 0 24 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12 0L14.6942 8.2918H23.4127L16.3593 13.4164L19.0534 21.7082L12 16.5836L4.94658 21.7082L7.64074 13.4164L0.587322 8.2918H9.30583L12 0Z" fill="#DB8AE8" />
                                    </svg>
                                </span>
                                <span className="star">
                                    <svg width="24" height="22" viewBox="0 0 24 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M12 0L14.6942 8.2918H23.4127L16.3593 13.4164L19.0534 21.7082L12 16.5836L4.94658 21.7082L7.64074 13.4164L0.587322 8.2918H9.30583L12 0Z" fill="#DB8AE8" />
                                    </svg>
                                </span>
                                <span className="star">
                                    <svg width="24" height="22" viewBox="0 0 24 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 0L14.6942 8.2918H23.4127L16.3593 13.4164L19.0534 21.7082L12 16.5836L4.94658 21.7082L7.64074 13.4164L0.587322 8.2918H9.30583L12 0Z" fill="#E7E7E7"/></svg>
                                </span>
                            </div>
                        </div>

                        <div className='row'>
                            <div className='col-md-12 input-single'>
                                <label>Write your review
                                    <b><svg width="8" height="8" viewBox="0 0 8 8" fill="none" xmlns="http://www.w3.org/2000/svg">
                                        <path d="M4 0L4.89806 2.76393H7.80423L5.45308 4.47214L6.35114 7.23607L4 5.52786L1.64886 7.23607L2.54692 4.47214L0.195774 2.76393H3.10194L4 0Z" fill="#F35940" />
                                    </svg>
                                    </b></label>
                                <textarea placeholder='Jhon Doe' className="form-control" />
                            </div>
                        </div>


                    </div>
                </Modal.Body>

                <Modal.Footer className="footer-step-form modal-footer-box p-0 m-0">
                    <div className='d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-24 pt-0 w-100'>
                        <Button type='button' className="btn btn-grey m-0" onClick={handleClose}> Cancel</Button>
                        <Button type='button' className='btn btn-primary'> Submit </Button>
                    </div>
                </Modal.Footer>

            </Modal>
        </div>
    )
}

export default ModalAddCustomerReviews
