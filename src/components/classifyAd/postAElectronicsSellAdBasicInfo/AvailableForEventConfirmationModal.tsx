'use client'; 
import React, { useRef, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import { Form } from 'react-bootstrap';
import { DatePicker } from "rsuite";
import "rsuite/dist/rsuite.min.css";
import AvailableForEventBookingDetailsModal from './AvailableForEventBookingDetailsModal';
import AvailabelImg from '../../../../public/images/AvailabelForRentImg.png'


const AvailableForEventConfirmationModal  = ({ show, handleClose, onConfirm }: any) => {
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
                <Modal.Body className="common-modal-body p-4 text-left">
                     <div className='modal-box-from'>
                        <div className='modal-availabel-box text-center'>
                            <div className='img-box pb-4'>
                                <Image src={AvailabelImg} alt=''></Image>
                            </div>
                            <h6 className='mb-2'>Available For Event</h6>
                            <p>Are you open to providing service for events? Enabling this will allow event organizers to reach out to you directly.</p>
                        </div>
                    </div>
                </Modal.Body>
                <Modal.Footer className="footer-step-form  p-4 pb-3 modal-footer-box d-flex align-items-center gap-2 pt-1 justify-content-center mt-0">
                    <Button variant="light" className='btn btn-grey' onClick={handleClose}>Skip For Now</Button>
                    <Button variant="danger" className='btn btn-primary' onClick={handleConfirm}>Available for Events</Button>
                </Modal.Footer>
            </Modal>

            <AvailableForEventBookingDetailsModal show={showSuccess} onClose={handleSuccessClose} />
        </>
  )
}

export default AvailableForEventConfirmationModal