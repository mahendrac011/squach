"use client";
import React from 'react'
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";
import Form from 'react-bootstrap/Form';
import Link from 'next/link';

const SquchFoodDeliveryOrderItem  = ({ show, handleClose }: any) => {
  return (
    
    <Modal show={show} onHide={handleClose} centered className="modal-filter food-delivery-order food-delivery-order-white pt-4">
    <Modal.Header>
        <Button variant="close-btn" onClick={handleClose}>
            <Image src={CloseModal} alt="" />
        </Button>
    </Modal.Header>
    <Modal.Body className="delivery-modal-body">
        <div className='food-discription'>
            <div className='food-head'>
                <span>Jollof Rice</span>
                <h3>Customize as per your taste</h3>
            </div>
            <div className='discription-item'>
                <div className='heading'>
                    <h3>Juice</h3>
                    <span>Select upto 7</span>
                </div>
                <div className='item-modal-box'>
                    <div className='item-box d-flex align-items-center gap-2 justify-content-between'>
                        <div className='left-box d-flex align-items-center gap-1'>
                            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.574712" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="8.02727" cy="8.50004" r="3.78947" fill="#20A66A"/></svg>
                            <span>Lemon water</span>
                        </div>
                        <div className='right-box d-flex align-items-center gap-2'>
                             <span>+₵60</span>
                            <div className="customise-status">
                                <Form.Check  type="checkbox" defaultChecked id="custom-checkbox"/>
                            </div>           
                        </div>
                    </div>
                    <div className='item-box d-flex align-items-center gap-2 justify-content-between'>
                        <div className='left-box d-flex align-items-center gap-1'>
                            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.574712" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="8.02727" cy="8.50004" r="3.78947" fill="#20A66A"/></svg>
                            <span>Lemon Ice Tea</span>
                        </div>
                        <div className='right-box d-flex align-items-center gap-2'>
                             <span>+₵10</span>
                            <div className="customise-status">
                                <Form.Check  type="checkbox" defaultChecked id="custom-checkbox"/>
                            </div>           
                        </div>
                    </div>
                    <div className='item-box d-flex align-items-center gap-2 justify-content-between'>
                        <div className='left-box d-flex align-items-center gap-1'>
                            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.574712" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="8.02727" cy="8.50004" r="3.78947" fill="#20A66A"/></svg>
                            <span>Pomegranate Juice</span>
                        </div>
                        <div className='right-box d-flex align-items-center gap-2'>
                             <span>+₵20</span>
                            <div className="customise-status">
                                <Form.Check  type="checkbox" defaultChecked id="custom-checkbox"/>
                            </div>           
                        </div>
                    </div>
                    <div className='item-box d-flex align-items-center gap-2 justify-content-between'>
                        <div className='left-box d-flex align-items-center gap-1'>
                            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.574712" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="8.02727" cy="8.50004" r="3.78947" fill="#20A66A"/></svg>
                            <span>Mix Fruit Juice</span>
                        </div>
                        <div className='right-box d-flex align-items-center gap-2'>
                             <span>+₵30</span>
                            <div className="customise-status">
                                <Form.Check  type="checkbox" defaultChecked id="custom-checkbox"/>
                            </div>           
                        </div>
                    </div>
                    <div className='item-box d-flex align-items-center gap-2 justify-content-between'>
                        <div className='left-box d-flex align-items-center gap-1'>
                            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.574712" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="8.02727" cy="8.50004" r="3.78947" fill="#20A66A"/></svg>
                            <span>Dragon Fruit Juice</span>
                        </div>
                        <div className='right-box d-flex align-items-center gap-2'>
                             <span>+₵40</span>
                            <div className="customise-status">
                                <Form.Check  type="checkbox" defaultChecked id="custom-checkbox"/>
                            </div>           
                        </div>
                    </div>
                    <div className='more-item'>+9 more</div>
                </div>
                <div className='item-modal-box'>
                    <div className='item-box d-flex align-items-center gap-2 justify-content-between'>
                        <div className='left-box d-flex align-items-center gap-1'>
                            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.574712" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="8.02727" cy="8.50004" r="3.78947" fill="#20A66A"/></svg>
                            <span>Lemon water</span>
                        </div>
                        <div className='right-box d-flex align-items-center gap-2'>
                             <span>+₵60</span>
                            <div className="customise-status">
                                <Form.Check  type="checkbox" defaultChecked id="custom-checkbox"/>
                            </div>           
                        </div>
                    </div>
                    <div className='item-box d-flex align-items-center gap-2 justify-content-between'>
                        <div className='left-box d-flex align-items-center gap-1'>
                            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.574712" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="8.02727" cy="8.50004" r="3.78947" fill="#20A66A"/></svg>
                            <span>Lemon Ice Tea</span>
                        </div>
                        <div className='right-box d-flex align-items-center gap-2'>
                             <span>+₵10</span>
                            <div className="customise-status">
                                <Form.Check  type="checkbox" defaultChecked id="custom-checkbox"/>
                            </div>           
                        </div>
                    </div>
                    <div className='item-box d-flex align-items-center gap-2 justify-content-between'>
                        <div className='left-box d-flex align-items-center gap-1'>
                            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.574712" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="8.02727" cy="8.50004" r="3.78947" fill="#20A66A"/></svg>
                            <span>Pomegranate Juice</span>
                        </div>
                        <div className='right-box d-flex align-items-center gap-2'>
                             <span>+₵20</span>
                            <div className="customise-status">
                                <Form.Check  type="checkbox" defaultChecked id="custom-checkbox"/>
                            </div>           
                        </div>
                    </div>
                    <div className='item-box d-flex align-items-center gap-2 justify-content-between'>
                        <div className='left-box d-flex align-items-center gap-1'>
                            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.574712" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="8.02727" cy="8.50004" r="3.78947" fill="#20A66A"/></svg>
                            <span>Mix Fruit Juice</span>
                        </div>
                        <div className='right-box d-flex align-items-center gap-2'>
                             <span>+₵30</span>
                            <div className="customise-status">
                                <Form.Check  type="checkbox" defaultChecked id="custom-checkbox"/>
                            </div>           
                        </div>
                    </div>
                    <div className='item-box d-flex align-items-center gap-2 justify-content-between'>
                        <div className='left-box d-flex align-items-center gap-1'>
                            <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.574712" y="1.04737" width="14.9053" height="14.9053" rx="2.82105" stroke="#20A66A" strokeWidth="1.09474"/><circle cx="8.02727" cy="8.50004" r="3.78947" fill="#20A66A"/></svg>
                            <span>Dragon Fruit Juice</span>
                        </div>
                        <div className='right-box d-flex align-items-center gap-2'>
                             <span>+₵40</span>
                            <div className="customise-status">
                                <Form.Check  type="checkbox"  id="custom-checkbox"/>
                            </div>           
                        </div>
                    </div>
                    <div className='more-item'>+9 more</div>
                </div>
            </div>

        </div> 
    </Modal.Body>
    <Modal.Footer className='w-100'>
        <div className='footer-bottom w-100 d-flex justify-content-between gap-2 align-items-center'>
            <div className='left-footer-details'>
                <h6>₵60.00</h6>
                <span>No Customisations</span>
            </div>
            <div className='right-footer-details'>
                <Link href="" className='btn btn-primary'>Continue</Link>
            </div>
        </div>
    </Modal.Footer>
</Modal>

  )
}

export default SquchFoodDeliveryOrderItem