"use client";
import React from 'react';
import Image from "next/image";
import { Modal, Button, Form } from 'react-bootstrap';
import CloseModal from "../../../../public/images/close-modal.png";

const EndingLiveConfirmationModal = ({ show, handleClose }: any) => {
  return (
    <>
    <Modal show={show} onHide={handleClose} centered className="send-request-massage common-modal-sec w-500 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-0">
        <div className="modal-content-inner">
          <h2>End Live Stream</h2>
          <p>are you sure you want to end live stream? On confirming the live stream will be closed and people no longer interact with you using this portal.</p>
        </div>
      </Modal.Body>
        <hr className='light-grey-border'/>
      <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-0 m-0">
        <Button type='button' className="btn btn-grey w-auto" onClick={handleClose}> Cancel </Button>
        <Button type='button' className='btn btn-primary btn-red'> End Stream </Button>
      </Modal.Footer>
    </Modal>
    </>
  )
}

export default EndingLiveConfirmationModal