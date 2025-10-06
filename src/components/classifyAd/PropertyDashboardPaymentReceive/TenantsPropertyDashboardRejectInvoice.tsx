'use client';
import React from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import { Form } from 'react-bootstrap';

const TenantsPropertyDashboardRejectInvoice  = ({ show, onClose }: any) => {
    return (
        <Modal
            show={show}
            onHide={onClose}
            centered
            className="host-profile-modal w-500 common-modal-sec modal-small-box pt-4"
        >
            <Modal.Header className='border-0'>
                <Button variant="close-btn" onClick={onClose}>
                    <Image src={CloseModal} alt="Close" />
                </Button>
            </Modal.Header>
            <Modal.Body className="common-modal-body p-0 text-left">
                <div className='modal-box-from'>
                        <div className="modal-block-header mb-0 mb-0 pb-2 border-bottom p-4" >
                            <h2 className="modal-title text-start text-capitalize">Reject Invoice</h2>
                        </div>
                        <div className='form-box-modal p-4'>
                            <p className='mb-3'>Are you sure you want to reject this invoice for settlement?</p>
                            <div className="form-group mt-3">
                            <p className="mb-1">Message (If any)</p>
                            <Form>
                                <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                                <Form.Control as="textarea" rows={4} placeholder="Message" />
                                </Form.Group>
                            </Form>
                            </div>
                        </div>
                    </div>
            </Modal.Body>
            <Modal.Footer className="footer-step-form p-4 pb-3 modal-footer-box d-flex align-items-center gap-2 pt-1 justify-content-md-end justify-content-center mt-0">
                <Button variant="light" onClick={onClose}>No</Button>
                <Button variant="danger" className='btn btn-primary'>Yes</Button>
            </Modal.Footer>
        </Modal>
  )
}

export default TenantsPropertyDashboardRejectInvoice