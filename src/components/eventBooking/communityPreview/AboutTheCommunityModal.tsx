"use client";
import React from 'react';
import Image from "next/image";
import { Modal, Button, Form } from 'react-bootstrap';
import CloseModal from "../../../../public/images/close-modal.png";

const AboutTheCommunityModal = ({ show, handleClose }: any) => {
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
          <h2>About The Community</h2>
          <p>Add group info/bio to the group. it will be public and visible to all users.</p>
          <Form className="mt-4">
            <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
              <Form.Label className="d-block">Write about the community</Form.Label>
              <Form.Control
                as="textarea"
                rows={3}
                placeholder="Get ready for an unforgettable day of connection, fun, and good vibes! 🎉 Join us for a high-energy social event where meeting new people is just the beginning. Whether you're here to make friends, network, or just unwind — we’ve got something for everyone."
              />
            </Form.Group>
          </Form>
        </div>
      </Modal.Body>

      <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-0 m-0">
        {/* <Button type='button' className="btn btn-grey m-0" onClick={handleClose}> Cancel </Button> */}
        <Button type='button' className='btn btn-primary w-100'> Save Details </Button>
      </Modal.Footer>
    </Modal>
    </>
  )
}

export default AboutTheCommunityModal