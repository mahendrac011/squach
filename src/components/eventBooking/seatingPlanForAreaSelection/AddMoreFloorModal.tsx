"use client";
import React from 'react';
import Image from "next/image";
import { Modal, Button, Form, Dropdown } from 'react-bootstrap';
import CloseModal from "../../../../public/images/close-modal.png";


const AddMoreFloorModal = ({ show, handleClose }: any) => {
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
          <h2>Create New Area</h2>
            <Form className="mt-4">
            
                <div className='col-md-12'>
                    <div className="form-group mb-24">
                        <Form.Label className='d-flex gap-1'>Section Title </Form.Label>
                        <Form.Control type="text" placeholder="Girl Power"  aria-label="Arcca" />
                    </div>
                </div> 

                <div className='col-md-12'>
                    <div className="form-group mb-24 dropdown-card-box">
                        <Form.Label>Specify Audience</Form.Label>
                        <Dropdown className="cust-dropdown-box">
                            <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0 d-flex align-items-center  justify-content-between w-100 gap-2">
                                <div className='left-text'>
                                    <h6>Girls Only</h6>
                                    <span>(Only Female Guests are allowed to this area)</span>
                                </div>
                                <span className='right-icons'>
                                    <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect y="32" width="32" height="32" rx="16" transform="rotate(-90 0 32)" fill="white"/><path d="M21 14L16 19L11 14" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                </span>
                            </Dropdown.Toggle>

                            <Dropdown.Menu align="start" className='w-100'>
                                <Dropdown.Item href="#/action-1">
                                    <div className='d-flex align-items-center'>
                                        <div className='left-text'>
                                            <h6>Sitting Spaces</h6>
                                            <span>(multiple spaces with seats to choose from)</span>
                                        </div>
                                    </div>
                                </Dropdown.Item>
                                <Dropdown.Item href="#/action-2">
                                    <div className='d-flex align-items-center'>
                                        <div className='left-text'>
                                            <h6>Sitting Spaces</h6>
                                            <span>(multiple spaces with seats to choose from)</span>
                                        </div>
                                    </div>
                                </Dropdown.Item>
                                <Dropdown.Item href="#/action-5">
                                    <div className='d-flex align-items-center'>
                                        <div className='left-text'>
                                            <h6>Sitting Spaces</h6>
                                            <span>(multiple spaces with seats to choose from)</span>
                                        </div>
                                    </div>
                                </Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>

                <div className='col-md-12'>
                    <div className="form-group mb-24">
                        <Form.Label className='d-flex gap-1'>Booking Price </Form.Label>
                        <Form.Control type="text" placeholder="$ 60"  aria-label="Arcca" />
                    </div>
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

                <div className='col-md-12'>
                    <div className="form-group mb-24">
                        <Form.Label className='d-flex gap-1'>Max. No. of Attendies Allowed </Form.Label>
                        <Form.Control type="text" placeholder="60"  aria-label="Arcca" />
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

export default AddMoreFloorModal