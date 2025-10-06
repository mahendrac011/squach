'use client';
import React, { useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import SuccessModal from './SuccessModal';
import CongratulationModal from './CongratulationModal';
// import WhereDidYouSellItemModal from './WhereDidYouSellItemModal';

const SoldOutsideAppModal = ({ show, handleClose, onConfirm }: any) => {
    const [showSuccess, setShowSuccess] = useState(false);

    const handleConfirm = () => {
        handleClose(); 
        setShowSuccess(true);
        onConfirm(); 
    };

    const handleSuccessClose = () => setShowSuccess(false);

    return (
        <>
            <Modal show={show} onHide={handleClose} centered className="host-profile-modal w-500 common-modal-sec modal-small-box pt-4">
                <Modal.Header className='border-0'>
                    <Button variant="close-btn" onClick={handleClose}>
                        <Image src={CloseModal} alt="Close" />
                    </Button>
                </Modal.Header>
                <Modal.Body className="common-modal-body p-0 text-left">
                    <div className="modal-content-inner p-0">
                        <div className='d-flex align-items-center gap-2 p-24 pb-0'>
                            <h5 className='m-0'>Item Sold Outside the App</h5>
                        </div>
                        <hr className='light-grey-border'/>
                        <div className='madal-offer-sec mb-0 p-24 pt-0 pb-0'>
                            <p>This action can’t be undone. Please go back & select a buyer if you sold it on squch app.</p>
                        </div>
                    </div>
                </Modal.Body>
                <Modal.Footer className="footer-step-form modal-footer-box p-0 m-0">
                    <div className='d-flex flex-wrap align-items-center gap-2 justify-content-center p-24 pt-4 w-100'>
                        <Button type='button' className="btn btn-grey m-0 w-100"  onClick={handleClose}> Go Back</Button>
                        <Button type='button' className='btn btn-primary w-100' onClick={handleConfirm}> Yes, I sold it outside squch app </Button>
                    </div>
                </Modal.Footer>
            </Modal>

            <CongratulationModal show={showSuccess} onClose={handleSuccessClose} />
            {/* <WhereDidYouSellItemModal show={showYouSell} handleClose={handleCloseAll} /> */}
        </>
  )
}

export default SoldOutsideAppModal