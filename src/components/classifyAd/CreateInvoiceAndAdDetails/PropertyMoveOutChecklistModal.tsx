'use client';
import React, { useRef, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import { Form } from 'react-bootstrap';

const PropertyMoveOutChecklistModal = ({ show, onClose }: any) => {

  return (
    <Modal
       show={show}
       onHide={onClose}
      centered
      keyboard={true}
      className="host-profile-modal w-500 common-modal-sec modal-small-box pt-4"
    >
      <Modal.Header className="border-0">
        <Button variant="close-btn" className=' border-0' onClick={onClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>
      <Modal.Body className="common-modal-body p-0 text-left">
        <div className="modal-box-from">
          <div className="modal-block-header mb-0 pb-2 border-bottom p-4">
            <h2 className="modal-title text-start text-capitalize">
              Property Move Out Checklist
            </h2>
          </div>
          <div className="form-box-modal p-4">
            <ul className='p-0  m-0 '>
                <li className='d-flex align-items-center justify-content-between gap-2 mb-2 pb-2 border-bottom'>
                  <span>Property cleaned thoroughly</span>
                  <span><Form.Check aria-label="option 1" checked/> </span>
                </li>
                <li className='d-flex align-items-center justify-content-between gap-2 mb-2 pb-2 border-bottom'>
                  <span>All personal items removed</span>
                  <span><Form.Check aria-label="option 1" /> </span>
                </li>
                <li className='d-flex align-items-center justify-content-between gap-2 mb-2 pb-2 border-bottom'>
                  <span>Minor repairs completed (if needed)</span>
                  <span><Form.Check aria-label="option 1" /> </span>
                </li>
                <li className='d-flex align-items-center justify-content-between gap-2 mb-2 pb-2 border-bottom'>
                  <span>Final meter readings recorded</span>
                  <span><Form.Check aria-label="option 1" /> </span>
                </li>
                <li className='d-flex align-items-center justify-content-between gap-2 mb-2 pb-2 border-bottom'>
                  <span>All keys and remotes returned</span>
                  <span><Form.Check aria-label="option 1" /> </span>
                </li>
                <li className='d-flex align-items-center justify-content-between gap-2 mb-2 pb-2 border-bottom'>
                  <span>Final inspection completed with tenant</span>
                  <span><Form.Check aria-label="option 1" /> </span>
                </li>
                <li className='d-flex align-items-center justify-content-between gap-2 mb-2 pb-2 border-bottom'>
                  <span>Settle final dues before releasing deposit</span>
                  <span><Form.Check aria-label="option 1" /> </span>
                </li>
            </ul>
          </div>
        </div>
      </Modal.Body>
      <Modal.Footer className="footer-step-form p-4 pb-3 modal-footer-box d-flex align-items-center gap-2 pt-1 justify-content-md-end justify-content-center mt-0">
        <Button variant="light" className='btn btn-grey' onClick={onClose}>
          Cancel
        </Button>
        <Button variant="danger" className="btn btn-primary">
          Submit
        </Button>
      </Modal.Footer>
    </Modal>
  )
}

export default PropertyMoveOutChecklistModal