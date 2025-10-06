import React, { useState } from 'react'
import Image from "next/image";
import { Accordion, Button, Form } from 'react-bootstrap';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";

const SendingMessageRequestModal = ({ show, handleClose }: any) => {
  return ( 
    <Modal show={show} onHide={handleClose} centered className="send-request-massage common-modal-sec w-500">
        <Modal.Header className='border-0'>
            <Button variant="close-btn" onClick={handleClose}>
                <Image src={CloseModal} alt="" />
            </Button>
        </Modal.Header>
        <Modal.Body className="common-modal-body p-0 ">
          <div className='modal-content-inner'>
            <h2>Send Message Request</h2>
            <p>You're about to send a message request to <strong>mike_showi12.</strong> They’ll need to accept it before you can chat.</p>
            <Form className='mt-4'> 
              <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                <Form.Label>Write a message</Form.Label>
                <Form.Control as="textarea" rows={3} placeholder='Your message here' />
              </Form.Group>
            </Form>
          </div>
        </Modal.Body>
        <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-0 justify-content-center w-100 m-0 p-0 mt-4 ">
            <button className='btn btn-primary w-100' >Send Request</button>
        </Modal.Footer>
    </Modal>
  )
}

export default SendingMessageRequestModal