"use client";
import React from 'react';
import Image from "next/image";
import { Modal, Button, Form, Dropdown } from 'react-bootstrap';
import CloseModal from "../../../../public/images/close-modal.png";


const CreateNewSectionModal = ({ show, handleClose }: any) => {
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
          <h2>Create New Section</h2>
            <Form className="mt-4 row">
            
                <div className='col-md-12'>
                    <div className="form-group mb-24">
                        <Form.Label className='d-flex gap-1'>Section Title </Form.Label>
                        <Form.Control type="text" placeholder="VVIP Box"  aria-label="Arcca" />
                    </div>
                </div> 
                
                <div className='col-lg-12'>
                    <div className="form-group mb-24">
                        <Form.Label >Seats Alignments</Form.Label>
                        <Form.Select aria-label="Default select example">
                            <option>From Center</option>
                            <option value="1">From Center</option>
                            <option value="2">From Center </option>
                        </Form.Select>
                    </div>
                </div>
                
                <div className='col-lg-12'>
                    <div className="form-group mb-24">
                        <Form.Label >Entry Fee</Form.Label>
                        <Form.Select aria-label="Default select example">
                            <option>None (Free)</option>
                            <option value="1">None (Free)</option>
                            <option value="2">None (Free) </option>
                        </Form.Select>
                    </div>
                </div>

                <div className='col-md-6'>
                    <div className="form-group mb-24">
                        <Form.Label className='d-flex gap-1'>Seats on Row 1 </Form.Label>
                        <Form.Control type="text" placeholder="5"  aria-label="Arcca" />
                    </div>
                </div> 

                <div className='col-md-6'>
                    <div className="form-group mb-24">
                        <Form.Label className='d-flex gap-1'>Seats on Row 2</Form.Label>
                        <Form.Control type="text" placeholder="7"  aria-label="Arcca" />
                    </div>
                </div> 
                
                <div className='col-md-12 mb-24'>
                    <Button type='button' className='btn btn-more-floor mt-0'>+ Add More</Button>
                </div>

                <div className='col-md-12'>
                        <div className='ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4'>
                        <div className='text-box'>
                            <h6>Set Attendee Limit</h6>
                            <p>while this option is enabled you can set the maximum attendees allowed for the event.</p>
                        </div>
                        <div className='right-box'>
                            <Form.Group className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2" controlId="exampleForm.ControlTextarea1">
                                <Form.Label className="d-none"></Form.Label>
                                <Form.Check type="switch" id="custom-switch" label="" />
                            </Form.Group>
                        </div>
                    </div>
                </div>
                

                <div className='col-md-6'>
                    <div className="form-group mb-24">
                        <Form.Label className='d-flex gap-1'>Min Ticket /User</Form.Label>
                        <Form.Control type="text" placeholder="2"  aria-label="Arcca" />
                    </div>
                </div> 

                <div className='col-md-6'>
                    <div className="form-group mb-24">
                        <Form.Label className='d-flex gap-1'>Max Ticket /User</Form.Label>
                        <Form.Control type="text" placeholder="Not Set"  aria-label="Arcca" />
                    </div>
                </div> 
                
                
            </Form>
        </div>
      </Modal.Body>

      <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-0 m-0">
        {/* <Button type='button' className="btn btn-grey m-0" onClick={handleClose}> Cancel </Button> */}
        <Button type='button' className='btn btn-primary w-100'> Save Section Details </Button>
      </Modal.Footer>
    </Modal>
    </>
  )
}

export default CreateNewSectionModal