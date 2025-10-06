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
            <Modal show={show} onHide={handleClose} centered className="modal-filter review-modal-sec pt-4 orderdelivered-modal-submit-review">
                <Modal.Header>
                    <Button variant="close-btn" onClick={handleClose}>
                        <Image src={CloseModal} alt="" />
                    </Button>
                </Modal.Header>
                <Modal.Body className="review-modal-body">
                    <div className='review-modal-sec'>
                        <div className="modal-block-header mb-3">
                            <h2 className="modal-title text-capitalize">Submit your review</h2>
                        </div>
                        <div className="modal-review-container">
                            <p>How was your dining experience ?</p>
                            <div className="star-rating-flex d-flex align-items-center">
                                <span className="star">
                                   <svg width="30" height="28" viewBox="0 0 30 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.1033 0.816984C14.4701 0.0737379 15.5299 0.0737401 15.8967 0.816986L19.4696 8.05642C19.6153 8.35157 19.8968 8.55614 20.2225 8.60346L28.2117 9.76436C29.032 9.88355 29.3595 10.8915 28.766 11.4701L22.9849 17.1052C22.7492 17.3349 22.6417 17.6659 22.6973 17.9903L24.062 25.9472C24.2022 26.7641 23.3447 27.3871 22.6111 27.0014L15.4653 23.2446C15.174 23.0915 14.826 23.0915 14.5347 23.2446L7.38891 27.0014C6.65528 27.3871 5.79785 26.7641 5.93796 25.9472L7.30268 17.9903C7.35831 17.6659 7.25077 17.3349 7.01508 17.1052L1.23404 11.4701C0.640526 10.8915 0.968038 9.88355 1.78826 9.76436L9.77745 8.60346C10.1032 8.55614 10.3847 8.35157 10.5304 8.05642L14.1033 0.816984Z" fill="#DB8AE8"/>
</svg>

                                </span>
                                <span className="star">
                                    <svg width="30" height="28" viewBox="0 0 30 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.1033 0.816984C14.4701 0.0737379 15.5299 0.0737401 15.8967 0.816986L19.4696 8.05642C19.6153 8.35157 19.8968 8.55614 20.2225 8.60346L28.2117 9.76436C29.032 9.88355 29.3595 10.8915 28.766 11.4701L22.9849 17.1052C22.7492 17.3349 22.6417 17.6659 22.6973 17.9903L24.062 25.9472C24.2022 26.7641 23.3447 27.3871 22.6111 27.0014L15.4653 23.2446C15.174 23.0915 14.826 23.0915 14.5347 23.2446L7.38891 27.0014C6.65528 27.3871 5.79785 26.7641 5.93796 25.9472L7.30268 17.9903C7.35831 17.6659 7.25077 17.3349 7.01508 17.1052L1.23404 11.4701C0.640526 10.8915 0.968038 9.88355 1.78826 9.76436L9.77745 8.60346C10.1032 8.55614 10.3847 8.35157 10.5304 8.05642L14.1033 0.816984Z" fill="#DB8AE8"/>
</svg>

                                </span>
                                <span className="star">
                                    <svg width="30" height="28" viewBox="0 0 30 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.1033 0.816984C14.4701 0.0737379 15.5299 0.0737401 15.8967 0.816986L19.4696 8.05642C19.6153 8.35157 19.8968 8.55614 20.2225 8.60346L28.2117 9.76436C29.032 9.88355 29.3595 10.8915 28.766 11.4701L22.9849 17.1052C22.7492 17.3349 22.6417 17.6659 22.6973 17.9903L24.062 25.9472C24.2022 26.7641 23.3447 27.3871 22.6111 27.0014L15.4653 23.2446C15.174 23.0915 14.826 23.0915 14.5347 23.2446L7.38891 27.0014C6.65528 27.3871 5.79785 26.7641 5.93796 25.9472L7.30268 17.9903C7.35831 17.6659 7.25077 17.3349 7.01508 17.1052L1.23404 11.4701C0.640526 10.8915 0.968038 9.88355 1.78826 9.76436L9.77745 8.60346C10.1032 8.55614 10.3847 8.35157 10.5304 8.05642L14.1033 0.816984Z" fill="#DB8AE8"/>
</svg>

                                </span>
                                <span className="star">
                                    <svg width="30" height="28" viewBox="0 0 30 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.1033 0.816984C14.4701 0.0737379 15.5299 0.0737401 15.8967 0.816986L19.4696 8.05642C19.6153 8.35157 19.8968 8.55614 20.2225 8.60346L28.2117 9.76436C29.032 9.88355 29.3595 10.8915 28.766 11.4701L22.9849 17.1052C22.7492 17.3349 22.6417 17.6659 22.6973 17.9903L24.062 25.9472C24.2022 26.7641 23.3447 27.3871 22.6111 27.0014L15.4653 23.2446C15.174 23.0915 14.826 23.0915 14.5347 23.2446L7.38891 27.0014C6.65528 27.3871 5.79785 26.7641 5.93796 25.9472L7.30268 17.9903C7.35831 17.6659 7.25077 17.3349 7.01508 17.1052L1.23404 11.4701C0.640526 10.8915 0.968038 9.88355 1.78826 9.76436L9.77745 8.60346C10.1032 8.55614 10.3847 8.35157 10.5304 8.05642L14.1033 0.816984Z" fill="#DB8AE8"/>
</svg>

                                </span>
                                <span className="star">
                                <svg width="30" height="28" viewBox="0 0 30 28" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M14.1033 0.816984C14.4701 0.0737379 15.5299 0.0737401 15.8967 0.816986L19.4696 8.05642C19.6153 8.35157 19.8968 8.55614 20.2225 8.60346L28.2117 9.76436C29.032 9.88355 29.3595 10.8915 28.766 11.4701L22.9849 17.1052C22.7492 17.3349 22.6417 17.6659 22.6973 17.9903L24.062 25.9472C24.2022 26.7641 23.3447 27.3871 22.6111 27.0014L15.4653 23.2446C15.174 23.0915 14.826 23.0915 14.5347 23.2446L7.38891 27.0014C6.65528 27.3871 5.79785 26.7641 5.93796 25.9472L7.30268 17.9903C7.35831 17.6659 7.25077 17.3349 7.01508 17.1052L1.23404 11.4701C0.640526 10.8915 0.968038 9.88355 1.78826 9.76436L9.77745 8.60346C10.1032 8.55614 10.3847 8.35157 10.5304 8.05642L14.1033 0.816984Z" fill="#E7E7E7"/>
</svg>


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
                            <div className='col-md-12 input-single text-center gap-2 d-flex justify-content-end'>
                                <button className='btn btn-primary btn-light'>
                                    Skip
                                </button>
                                <button className='btn btn-primary'>
                                    Submit Review
                                </button>
                            </div>
                        </div>


                    </div>
                </Modal.Body>

            </Modal>
        </div>
    )
}

export default ModalAddCustomerReviews
