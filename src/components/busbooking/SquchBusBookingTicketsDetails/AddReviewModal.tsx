"use client";
import React from 'react'
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';


import CloseModal from "../../../../public/images/close-modal.png";
import PaymentSuccessful from "../../../../public/images/accommodation-payment-success.png"

const AddReviewModal = ({ show, handleClose }: any) => {
  return (
    <div>
        <Modal show={show} onHide={handleClose} centered className="text-center accommondation-modal-payment modal-filter cancel-confirmation-sec details pt-4 submit-rating-review">
            <Modal.Header>
                <Button variant="close-btn" onClick={handleClose}>
                    <Image src={CloseModal} alt="" />
                </Button>
            </Modal.Header>
            <Modal.Body className="cancel-modal-body">
                <div className='rating-review-wrap text-left'>
                    <div className='form-group mb-3'>
                        <label className='d-flex'><strong>Rate Your Journey Experiance</strong></label>
                        <ul className='d-flex list-unstyled gap-2'>
                            <li>
                                <svg width="32" height="30" viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16 0.5L19.5922 11.5557H31.2169L21.8123 18.3885L25.4046 29.4443L16 22.6115L6.59544 29.4443L10.1877 18.3885L0.783095 11.5557H12.4078L16 0.5Z" fill="#78297F"/>
                                </svg>
                            </li>
                            <li>
                                <svg width="32" height="30" viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16 0.5L19.5922 11.5557H31.2169L21.8123 18.3885L25.4046 29.4443L16 22.6115L6.59544 29.4443L10.1877 18.3885L0.783095 11.5557H12.4078L16 0.5Z" fill="#78297F"/>
                                </svg>
                            </li>
                            <li>
                                <svg width="32" height="30" viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16 0.5L19.5922 11.5557H31.2169L21.8123 18.3885L25.4046 29.4443L16 22.6115L6.59544 29.4443L10.1877 18.3885L0.783095 11.5557H12.4078L16 0.5Z" fill="#78297F"/>
                                </svg>
                            </li>
                            <li>
                                <svg width="32" height="30" viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16 0.5L19.5922 11.5557H31.2169L21.8123 18.3885L25.4046 29.4443L16 22.6115L6.59544 29.4443L10.1877 18.3885L0.783095 11.5557H12.4078L16 0.5Z" fill="#78297F"/>
                                </svg>
                            </li>
                            <li>
                                <svg width="32" height="30" viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M16 0.5L19.5922 11.5557H31.2169L21.8123 18.3885L25.4046 29.4443L16 22.6115L6.59544 29.4443L10.1877 18.3885L0.783095 11.5557H12.4078L16 0.5Z" fill="#E7E7E7"/>
                                </svg>
                            </li>
                        </ul>
                    </div>

                    <div className='form-group mb-3'>
                        <label className='d-flex'><strong>Rate Bus Operator</strong></label>
                        <ul className='d-flex list-unstyled gap-2'>
                            <li>
                                <svg width="32" height="30" viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16 0.5L19.5922 11.5557H31.2169L21.8123 18.3885L25.4046 29.4443L16 22.6115L6.59544 29.4443L10.1877 18.3885L0.783095 11.5557H12.4078L16 0.5Z" fill="#78297F"/>
                                </svg>
                            </li>
                            <li>
                                <svg width="32" height="30" viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16 0.5L19.5922 11.5557H31.2169L21.8123 18.3885L25.4046 29.4443L16 22.6115L6.59544 29.4443L10.1877 18.3885L0.783095 11.5557H12.4078L16 0.5Z" fill="#78297F"/>
                                </svg>
                            </li>
                            <li>
                                <svg width="32" height="30" viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16 0.5L19.5922 11.5557H31.2169L21.8123 18.3885L25.4046 29.4443L16 22.6115L6.59544 29.4443L10.1877 18.3885L0.783095 11.5557H12.4078L16 0.5Z" fill="#78297F"/>
                                </svg>
                            </li>
                            <li>
                                <svg width="32" height="30" viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M16 0.5L19.5922 11.5557H31.2169L21.8123 18.3885L25.4046 29.4443L16 22.6115L6.59544 29.4443L10.1877 18.3885L0.783095 11.5557H12.4078L16 0.5Z" fill="#78297F"/>
                                </svg>
                            </li>
                            <li>
                                <svg width="32" height="30" viewBox="0 0 32 30" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M16 0.5L19.5922 11.5557H31.2169L21.8123 18.3885L25.4046 29.4443L16 22.6115L6.59544 29.4443L10.1877 18.3885L0.783095 11.5557H12.4078L16 0.5Z" fill="#E7E7E7"/>
                                </svg>
                            </li>
                        </ul>
                    </div>

                    <div className='form-group'>
                        <label className='d-flex'><strong>Write your experience</strong></label>
                        <textarea className='form-control' rows={5} placeholder='Jhon Doe'></textarea>
                    </div>
                    
                </div>
            </Modal.Body>
            <Modal.Footer className="modal-footer-box justify-content-center">
                <Button className='btn btn-primary btn-light' variant="close-btn" onClick={handleClose}>Skip</Button>
                <Button className='btn btn-primary'>Submit Review</Button>
            </Modal.Footer>
        </Modal>
    </div>
  )
}

export default AddReviewModal