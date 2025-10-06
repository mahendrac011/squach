"use client";
import React from 'react';
import Image from "next/image";
import { Modal, Button, Form } from 'react-bootstrap';
import CloseModal from "../../../../public/images/close-modal.png";

const YouAlmostThereModal = ({ show, handleClose }: any) => {
  return (
    <>
    <Modal show={show} onHide={handleClose} centered className="send-request-massage modal-small-sec common-modal-sec w-500 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-0">
        <div className="modal-content-inner">
          <h2>You're Almost There!</h2>
          <p>"Your group is in review! We value your contribution, and it will go public shortly after admin approval—just a little patience, and you're all set!" 🚀</p>
        </div>
      </Modal.Body>

      <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-0 m-0 mt-3">
        {/* <Button type='button' className="btn btn-grey m-0" onClick={handleClose}> Cancel </Button> */}
        <Button type='button' className='btn btn-primary w-100'> View Group Details </Button>
      </Modal.Footer>
    </Modal>
    </>
  )
}

export default YouAlmostThereModal