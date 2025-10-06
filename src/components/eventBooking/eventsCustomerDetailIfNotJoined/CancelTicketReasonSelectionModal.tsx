'use client';
import React, { useState, useEffect } from 'react';
import Image from "next/image";
import '../../../app/flags.css';
import { Button, Form } from 'react-bootstrap';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";
import Confirmation from "../../../../public/images/confirmation.png"

const CancelTicketReasonSelectionModal = ({ show, handleClose, onFinalClose }: any) => {
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  const handleRejectOrder = () => {
    setShowSuccessModal(true);

    setTimeout(() => {
      setShowSuccessModal(false);
      handleClose();
      if (onFinalClose) onFinalClose(); 
    }, 2500);
  };

  return (
    <>
      <Modal show={show && !showSuccessModal} onHide={handleClose} centered className="host-profile-modal select-update-modal common-modal-sec w-500 pt-4">
        <Modal.Header className='border-0 p-24'>
          <Button variant="close-btn" onClick={handleClose}>
            <Image src={CloseModal} alt="Close" />
          </Button>
        </Modal.Header>
        <Modal.Body className="common-modal-body p-24">
          <div className='modal-box'>
             <div className='select-no-modal-box pb-0'>
                <h2>Why are you Canceling?</h2>
                <p className='m-0 p-0'>Please select whichever feels right about the community</p>
              </div>
            <div className='modal-body-box pt-4'>
              <div className="col-md-12">
                <div className="checkbox-inline">
                  <div className="customise-status w-100">
                    <Form.Check type="checkbox" id="custom-switch4" label="Don’t need this option anymore"/>
                  </div>
                  <div className="customise-status">
                    <Form.Check type="checkbox" id="custom-switch5" label="What help with location"/>
                  </div>
                  <div className="customise-status">
                    <Form.Check type="checkbox" id="custom-switch6" label="Found a better price"/>
                  </div>
                  <div className="customise-status">
                    <Form.Check type="checkbox" id="custom-switch7" label="Incorrect booking"/>
                  </div>
                  <div className="customise-status">
                    <Form.Check type="checkbox" id="custom-switch8" label="Better deals elsewhere"/>
                  </div>
                  <div className="customise-status">
                    <Form.Check type="checkbox" id="custom-switch9" label="Change of plans"/>
                  </div>
                  <div className="customise-status">
                    <Form.Check type="checkbox" id="custom-switch10" label="The community name or description doesn’t match its actual content."/>
                  </div>
                  <div className="customise-status">
                    <Form.Check type="checkbox" id="custom-switch11" label="Had a different issue" checked/>
                  </div>
                </div>
                <div className="form-group">
                  <Form.Label className='d-none'>Please Describe your issue</Form.Label>
                  <Form.Control as="textarea" placeholder="Please Describe your issue" style={{ height: '120px' }}/>
                </div>
              </div>
            </div>
          </div>
        </Modal.Body>
        <Modal.Footer className="footer-step-form pt-0 d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-24">
          <button type='button' className='btn btn-btn btn-primary btn-light' onClick={handleClose}>
            Skpi For Now
          </button>
          <button className='btn btn-primary btn-red' onClick={handleRejectOrder}>
            Submit & Cancle
          </button>
        </Modal.Footer>
      </Modal>

      {/* Success Modal */}

      <Modal show={showSuccessModal} onHide={() => {}} centered className="host-profile-modal common-modal-sec modal-small-box pt-0">
        <Modal.Body className="text-center p-4">
          <div className="mb-3">
            <div className="success-icon mx-auto mb-3" >
                <Image src={Confirmation} alt=''></Image>
            </div>
            <h5 className="font-text mt-3 mb-3">Ticket Cancelled!</h5>
            <p>Your booking has been cancelled & the refund has been initiated. the refund amount will reflected tou your wallet under 7 working days.</p>
          </div>
        </Modal.Body>
      </Modal>
    </>
  );
};

export default CancelTicketReasonSelectionModal;
