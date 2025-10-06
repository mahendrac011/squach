import React from 'react'
import Image from "next/image";
import {  Button } from 'react-bootstrap';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";
import FromAddContact from './FromAddContact';


const AddContactModal = ({ show, handleClose }: any) => {
    return (

        <Modal show={show} onHide={handleClose} centered className="fade modal-filter pt-4 modal modal-interest">
            <Modal.Header>
                <Button variant="close-btn" onClick={handleClose}>
                    <Image src={CloseModal} alt="" />
                </Button>
            </Modal.Header>
            <Modal.Body className="filter-modal-body">
                <div className='modal-box'>
                    <div className='top-filter-modal'>
                        <h2>Add Emergency Contact</h2>
                    </div>
                    <div className="sec-platformpoints">
                <FromAddContact/>                  
                    </div>
                </div>
            </Modal.Body>
            <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-3 justify-content-end">
                 <div className="footer-step-form d-flex justify-content-center mt-3">
                                            <Button className="btn btn-primary">
                                                Save Preference
                                            </Button>
                                        </div>  
            </Modal.Footer>

        </Modal>

    )
}

export default AddContactModal