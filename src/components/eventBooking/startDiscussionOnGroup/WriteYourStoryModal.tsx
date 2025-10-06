"use client";
import React from 'react';
import Image from "next/image";
import { Modal, Button, Form } from 'react-bootstrap';
import CloseModal from "../../../../public/images/close-modal.png";

const WriteYourStoryModal = ({ show, handleClose }: any) => {
  return (
    <>
    <Modal show={show} onHide={handleClose} centered className="send-request-massage common-modal-sec w-800 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-0">
        <div className="modal-content-inner">
          <h2>Write your Story</h2>
          <p>Write whatever you want to post through the discussion thread.</p>
          <Form className="mt-4">
            <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
              <Form.Label className="d-none">Write a message</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Please describe your issue"
              />
            </Form.Group>
          </Form>
        </div>
      </Modal.Body>

      <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-0 m-0">
        <Button type='button' className="btn btn-grey m-0" onClick={handleClose}> Cancel </Button>
        <Button type='button' className='btn btn-primary'> Save Message </Button>
      </Modal.Footer>
    </Modal>
    </>
  )
}

export default WriteYourStoryModal;