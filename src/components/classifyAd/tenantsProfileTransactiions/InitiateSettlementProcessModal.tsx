'use client'; 
import React, { useRef, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import { Form } from 'react-bootstrap';
import { DatePicker } from "rsuite";
import "rsuite/dist/rsuite.min.css";
import SettlementConfirmationModal from './SettlementConfirmationModal';

const InitiateSettlementProcessModal = ({ show, handleClose, onConfirm }: any) => {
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
            <Modal show={show} onHide={handleClose} centered className="host-profile-modal w-500 common-modal-sec modal-small-box pt-4">
                <Modal.Header className='border-0'>
                    <Button variant="close-btn" onClick={handleClose}>
                        <Image src={CloseModal} alt="Close" />
                    </Button>
                </Modal.Header>
                <Modal.Body className="common-modal-body p-0 text-left">
                    <div className='modal-box-from'>
                        <div className="modal-block-header mb-0 mb-0 pb-2 border-bottom p-4" >
                            <h2 className="modal-title text-start text-capitalize"> Initiate Settlement Process </h2>
                        </div>
                        <div className='form-box-modal p-4'>
                            
                            <div className="form-group mb-24 mt-3">
                                 <p className='mb-1'>Date of Reliving</p>
                                <div
                                ref={rangePickerRef}
                                style={{ display: "block" }}
                                className=" time-date-picker-bg w-100"
                                >
                                <DatePicker
                                    placeholder="Select Date"
                                    className=" date-time-picker"
                                />
                                </div>
                            </div>
                            <div className='form-group mt-3'>
                                 <p className='mb-1'>Message (If any)</p>
                                <Form>
                                <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                                    <Form.Control as="textarea" rows={4} placeholder='Message'/>
                                </Form.Group>
                            </Form>
                            </div>
                        </div>
                    </div>
                </Modal.Body>
                    <hr className='light-grey-border w-100'/>
                <Modal.Footer className="footer-step-form  p-4 pb-3 modal-footer-box d-flex align-items-center gap-2 pt-1 justify-content-md-end justify-content-center mt-0">
                    <Button variant="light" onClick={handleClose}>Cancel</Button>
                    <Button variant="danger" className='btn btn-primary' onClick={handleConfirm}>Submit</Button>
                </Modal.Footer>
            </Modal>

            <SettlementConfirmationModal show={showSuccess} onClose={handleSuccessClose} />
        </>
  )
}

export default InitiateSettlementProcessModal