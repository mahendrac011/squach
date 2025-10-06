'use client'; 
import React, { useRef, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import { Form } from 'react-bootstrap';
import { DatePicker } from "rsuite";
import "rsuite/dist/rsuite.min.css";
import TenantsPropertyDashboardRejectInvoice from './TenantsPropertyDashboardRejectInvoice';
import ProdImg from '../../../../public/images/invoce-pro-img.png'
import ImgSummray from '../../../../public/images/avatar-summary.png'
import AvtarSquare from '../../../../public/images/avtar-square.png'


const TenantPayableInvoiceDetailsModal = ({ show, handleClose, onConfirm }: any) => {
    const [showSuccess, setShowSuccess] = useState(false);

    const handleConfirm = () => {
        handleClose(); 
        setShowSuccess(true);
        if (onConfirm) onConfirm();
    };

    const handleSuccessClose = () => setShowSuccess(false);

    const rangePickerRef = useRef<HTMLDivElement>(null);


    return (
        <>
            <Modal show={show} onHide={handleClose} centered className="host-profile-modal w-800 common-modal-sec modal-small-box pt-4">
                <Modal.Header className='border-0'>
                    <Button variant="close-btn" onClick={handleClose}>
                        <Image src={CloseModal} alt="Close" />
                    </Button>
                </Modal.Header>
                <Modal.Body className="common-modal-body p-0 text-left">
                    <div className='modal-box-from'>
                        <div className="modal-block-header mb-0 mb-0 pb-2 border-bottom p-4" >
                            <h2 className="modal-title text-start text-capitalize"> Invoice Detail</h2>
                        </div>
                        <div className='form-box-modal p-4'>
                            <div className='sec-invoice-main p-0'>
                                <div className='invoice-card p-0'>
                                    <h2 className='heading-h2 border-bottom pb-2 mb-3'>Invoice <span>#10252</span></h2>
                                    <div className='card-invoice border-bottom pb-3 mb-3'>
                                        <h3>Property Summary</h3>
                                        <div className="property-details d-flex">
                                            <div className='Img-box'>
                                                <Image src={ProdImg} alt="" />
                                            </div>
                                            <div className="property-info flex-grow-1">
                                                <h4>Greenview Heights</h4>
                                                <ul className='d-flex align-items-center list-unstyled gap-2'>
                                                    <li>
                                                        <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M1.125 10.25V7.625C1.12617 7.22754 1.28459 6.84669 1.56564 6.56564C1.84669 6.28459 2.22754 6.12617 2.625 6.125H9.375C9.77246 6.12617 10.1533 6.28459 10.4344 6.56564C10.7154 6.84669 10.8738 7.22754 10.875 7.625V10.25M9 6.125H2.25V3.6875C2.25074 3.43909 2.34975 3.20106 2.52541 3.02541C2.70106 2.84975 2.93909 2.75074 3.1875 2.75H8.8125C9.06091 2.75074 9.29894 2.84975 9.47459 3.02541C9.65025 3.20106 9.74926 3.43909 9.75 3.6875V6.125H9Z" stroke="#5D5D5D" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round" />
                                                            <path d="M1.125 10.25V10.0625C1.12543 9.91345 1.18484 9.77063 1.29023 9.66523C1.39563 9.55983 1.53845 9.50043 1.6875 9.5H10.3125C10.4616 9.50043 10.6044 9.55983 10.7098 9.66523C10.8152 9.77063 10.8746 9.91345 10.875 10.0625V10.25M2.625 6.125V5.75C2.62556 5.55126 2.70475 5.36082 2.84528 5.22028C2.98582 5.07975 3.17626 5.00056 3.375 5H5.25C5.44874 5.00056 5.63918 5.07975 5.77972 5.22028C5.92025 5.36082 5.99944 5.55126 6 5.75M6 5.75V6.125M6 5.75C6.00056 5.55126 6.07975 5.36082 6.22028 5.22028C6.36082 5.07975 6.55126 5.00056 6.75 5H8.625C8.82374 5.00056 9.01418 5.07975 9.15472 5.22028C9.29525 5.36082 9.37444 5.55126 9.375 5.75V6.125" stroke="#5D5D5D" stroke-width="0.75" stroke-linecap="round" stroke-linejoin="round" />
                                                        </svg> 3bds
                    
                                                    </li>
                                                    <li>
                                                        <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M1.5 7.0415C1.5 7.003 1.5 6.9835 1.501 6.9675C1.50888 6.84636 1.56056 6.73223 1.64639 6.64639C1.73223 6.56056 1.84636 6.50888 1.9675 6.501C1.984 6.5 2.0025 6.5 2.0415 6.5H9.9585C9.997 6.5 10.016 6.5 10.0325 6.501C10.1536 6.50888 10.2678 6.56056 10.3536 6.64639C10.4394 6.73223 10.4911 6.84636 10.499 6.9675C10.5 6.9835 10.5 7.0025 10.5 7.0415C10.5 7.239 10.5 7.338 10.493 7.449C10.3885 9.0925 8.9915 10.5435 7.353 10.709C7.2425 10.7205 7.178 10.723 7.049 10.728C6.6995 10.7418 6.34977 10.7491 6 10.75C5.675 10.75 5.318 10.7415 4.951 10.728C4.822 10.723 4.7575 10.7205 4.6475 10.7095C3.0085 10.5435 1.6115 9.0925 1.5075 7.449C1.5 7.338 1.5 7.239 1.5 7.0415Z" stroke="#5D5D5D" stroke-width="0.75" />
                                                            <path d="M3 10.5L2.5 11.5M9 10.5L9.5 11.5M1 6.5H11" stroke="#5D5D5D" stroke-width="0.75" stroke-linecap="round" />
                                                            <path d="M1.125 7C1.125 7.09946 1.16451 7.19484 1.23483 7.26516C1.30516 7.33549 1.40054 7.375 1.5 7.375C1.59946 7.375 1.69484 7.33549 1.76517 7.26516C1.83549 7.19484 1.875 7.09946 1.875 7H1.125ZM3.173 4.871L2.824 5.0085C2.84246 5.05517 2.8701 5.09766 2.90529 5.13345C2.94047 5.16924 2.98248 5.19761 3.02883 5.21686C3.07517 5.23612 3.12491 5.24588 3.1751 5.24556C3.22529 5.24524 3.2749 5.23485 3.321 5.215L3.173 4.871ZM6.153 3.5875L6.3015 3.9325C6.39099 3.89395 6.46197 3.82208 6.49939 3.73212C6.53682 3.64215 6.53775 3.54115 6.502 3.4505L6.153 3.5875ZM1.875 7V2.6925H1.125V7H1.875ZM2.6925 1.875C3.027 1.875 3.3275 2.0785 3.4515 2.389L4.148 2.11C4.0317 1.81916 3.83093 1.57033 3.57159 1.39468C3.31225 1.21902 3.00623 1.12509 2.693 1.125L2.6925 1.875ZM1.875 2.6925C1.875 2.241 2.241 1.875 2.6925 1.875L2.693 1.125C2.27727 1.125 1.87807 1.29015 1.58411 1.58411C1.29015 1.87807 1.125 2.27677 1.125 2.6925H1.875ZM3.4515 2.389L3.6415 2.863L4.3375 2.5845L4.148 2.11L3.4515 2.389ZM3.5215 4.7335C3.39578 4.41293 3.39828 4.05627 3.5285 3.7375L2.8335 3.455C2.63068 3.95231 2.6276 4.50862 2.824 5.0085L3.5215 4.7335ZM6.005 3.2435L3.0245 4.5265L3.321 5.215L6.301 3.932L6.005 3.2435ZM5.141 3.034C5.452 3.167 5.6835 3.4185 5.8045 3.725L6.502 3.4505C6.4067 3.20457 6.26335 2.9796 6.08032 2.78971C5.89729 2.59981 5.67825 2.44829 5.436 2.344L5.141 3.034ZM3.5285 3.7375C3.64598 3.44233 3.86864 3.20165 4.1535 3.061L3.8255 2.387C3.3743 2.6083 3.02095 2.98872 2.8335 3.455L3.5285 3.7375ZM4.1535 3.061C4.30641 2.98549 4.47387 2.94401 4.64434 2.93944C4.81482 2.93486 4.98426 2.9668 5.141 3.034L5.436 2.344C5.18034 2.23465 4.90407 2.18233 4.6261 2.18967C4.34814 2.19701 4.07504 2.26432 3.8255 2.387L4.1535 3.061Z" fill="#5D5D5D" />
                                                        </svg> 3 ba
                    
                                                    </li>
                                                    <li>
                                                        <svg width="12" height="13" viewBox="0 0 12 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M1.5 3V10C1.5 10.5515 1.9485 11 2.5 11H9.5C10.0515 11 10.5 10.5515 10.5 10V3C10.5 2.4485 10.0515 2 9.5 2H2.5C1.9485 2 1.5 2.4485 1.5 3ZM9.501 10H2.5V3H9.5L9.501 10Z" fill="#5D5D5D" />
                                                            <path d="M7.5 6.5H8.5V4H6V5H7.5V6.5ZM6 8H4.5V6.5H3.5V9H6V8Z" fill="#5D5D5D" />
                                                        </svg> 1940 sqft
                    
                                                    </li>
                                                </ul>
                    
                                                <p>Plot 456, Admiralty Way, Lekki Phase 1, Lagos, Nigeria</p>
                                            </div>
                                        </div>
                                    </div>
                                    <div className="sec-tenant border-bottom pb-3 mb-3">
                                        <h3>Tenant Summary</h3>
                                        <div className="tenant-details d-flex align-items-center">
                                            <div className='tenant-img'>
                                                <Image src={ImgSummray} alt="" />
                                            </div>
                                            <div className="tenant-info flex-grow-1">
                                                <h6>Carlos Motalo</h6>
                                                <p>From: Accra, Ghana</p>
                                            </div>
                                            <div className="amount text-end fw-medium">
                                                <p>Security Deposited</p>
                                                <span className='d-block text-md-start text-end text-success'><sup>₦</sup> 24,000</span>
                                            </div>
                                        </div>
                                    </div>
                                    <div className='sec-tenant border-bottom pb-3 mb-3'>
                                        <div className='d-flex'>
                                            <div className='me-auto'>
                                                <h3>Invoice Summary</h3>
                                            </div>
                                        </div>
                                        <div className='text-center min-height-body'>
                                            
                                            <div className="sec-tenant border-bottom pb-3 mb-3 invoice-summary-list">
                                                <div className="tenant-details d-flex align-items-center">
                                                    <div className='tenant-img'>
                                                        <Image src={AvtarSquare} alt="" />
                                                    </div>
                                                    <div className="tenant-info flex-grow-1">
                                                        <h6>Cleaning Services</h6>
                                                        <p className='text text-truncate'>Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod. Eget lectus nunc id nisl. Aliquam lectus mollis ut sapien nulla eu in semper. Eget molestie eget sit cursus tincidunt molestie sit morbi pharetra. Enim pellentesque aliquam est lectus sit. In nibh volutpat commodo vestibulum purus duis augue. Sodales morbi eget sapien quis porttitor pretium turpis. Aenean vitae faucibus sed nulla. Pulvinar feugiat nec orci vitae pellentesque diam condimentum dignissim convallis.</p>
                                                    </div>
                                                    <div className="amount text-end fw-medium">
                                                        <h4 className='d-block text-md-start text-end text-black'>-<sup>₦</sup> 12,000</h4>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="sec-tenant border-bottom pb-3 mb-3 invoice-summary-list">
                                                <div className="tenant-details d-flex align-items-center">
                                                    <div className='tenant-img'>
                                                        <Image src={AvtarSquare} alt="" />
                                                    </div>
                                                    <div className="tenant-info flex-grow-1">
                                                        <h6>Cleaning Services</h6>
                                                        <p className='text text-truncate'>Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod. Eget lectus nunc id nisl. Aliquam lectus mollis ut sapien nulla eu in semper. Eget molestie eget sit cursus tincidunt molestie sit morbi pharetra. Enim pellentesque aliquam est lectus sit. In nibh volutpat commodo vestibulum purus duis augue. Sodales morbi eget sapien quis porttitor pretium turpis. Aenean vitae faucibus sed nulla. Pulvinar feugiat nec orci vitae pellentesque diam condimentum dignissim convallis.</p>
                                                    </div>
                                                    <div className="amount text-end fw-medium">
                                                        <h4 className='d-block text-md-start text-end text-black'>-<sup>₦</sup> 12,000</h4>
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="sec-tenant border-bottom pb-3 mb-3 invoice-summary-list">
                                                <div className="tenant-details d-flex align-items-center">
                                                    <div className='tenant-img'>
                                                        <Image src={AvtarSquare} alt="" />
                                                    </div>
                                                    <div className="tenant-info flex-grow-1">
                                                        <h6>Cleaning Services</h6>
                                                        <p className='text text-truncate'>Lorem ipsum dolor sit amet consectetur. Cum augue erat sapien gravida ullamcorper egestas ipsum at euismod. Eget lectus nunc id nisl. Aliquam lectus mollis ut sapien nulla eu in semper. Eget molestie eget sit cursus tincidunt molestie sit morbi pharetra. Enim pellentesque aliquam est lectus sit. In nibh volutpat commodo vestibulum purus duis augue. Sodales morbi eget sapien quis porttitor pretium turpis. Aenean vitae faucibus sed nulla. Pulvinar feugiat nec orci vitae pellentesque diam condimentum dignissim convallis.</p>
                                                    </div>
                                                    <div className="amount text-end fw-medium">
                                                        <h4 className='d-block text-md-start text-end text-black'>-<sup>₦</sup> 12,000</h4>
                                                    </div>
                                                </div>
                                            </div>        


                                        </div>
                                    </div>
                    
                                    <div className='border-bottom pb-3 mb-3'>
                                        <div className='d-flex align-items-center'>
                                            <div className='me-auto'>
                                                <h3 className='m-0'>Move Out Checklist</h3>
                                            </div>
                                            <div className='ms-auto'>
                                                <Button type='button' className='link-anchor bg-transparent p-0 m-0 border-0 text-purple'>Checklist</Button>
                                            </div>
                                        </div>
                                    </div>
                    
                                    <div className="sec-total">
                                        <p>Security Amount Adjusted</p>
                                        <div className='d-flex justify-content-between align-items-center'>
                                            <div><strong>Total Payable Amount</strong></div>
                                            <div><strong><sup>₦</sup> 2,000</strong></div>
                                        </div>
                                    </div>
                    
                    
                                </div>
                            </div>
                        </div>
                    </div>
                </Modal.Body>
                    <hr className='light-grey-border w-100'/>
                <Modal.Footer className="footer-step-form  p-4 pb-3 modal-footer-box d-flex align-items-center gap-2 pt-1 justify-content-md-end justify-content-center mt-0">
                    <Button variant="light" onClick={handleConfirm}>Reject</Button>
                    <Button variant="danger" className='btn btn-primary' onClick={handleClose} >Approved</Button>
                </Modal.Footer>
            </Modal>

            <TenantsPropertyDashboardRejectInvoice show={showSuccess} onClose={handleSuccessClose} />
    </>
  )
}

export default TenantPayableInvoiceDetailsModal