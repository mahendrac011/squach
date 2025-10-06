"use client";
import React, { useState } from 'react';
import Image from "next/image";
import { Modal, Button, Form } from 'react-bootstrap';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';

const SetPrivacyModal = ({ show, handleClose }: any) => {
        const [selected, setSelected] = useState('Public');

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
          <h2>Set Privacy</h2>
          <p>Control who can see your thread in a community.</p>
          <Form className="mt-5">
            <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                <div className='set-box-privacy'>
                    <div className='radio-checkbox-box d-flex align-items-start gap-2'>
                        <div className='btn-checkbox'>
                            <label>
                                <input type='radio' name='busradio' checked={selected === 'Public'} onChange={() => setSelected('Public')}/>
                                <b className='d-block'></b>
                            </label>
                        </div>
                        <div className='text-squch'>
                            <span className='heading-text'>Public</span>
                            <span className='sub-text w-100 d-block'>Your thread will be visible to all the members of community/ attendees of the event.</span>
                        </div>
                    </div>
                    <hr className='light-grey-border' />
                    <div className='radio-checkbox-box d-flex align-items-start gap-2'>
                        <div className='btn-checkbox'>
                            <label>
                                <input type='radio' name='busradio' checked={selected === 'Followers'} onChange={() => setSelected('Followers')}/>
                                <b className='d-block'></b>
                            </label>
                        </div>
                        <div className='text-squch'>
                            <span className='heading-text'>Followers Only</span>
                            <span className='sub-text w-100 d-block'>Your thread will be visible to your follows on the community / attendees of the event.</span>
                        </div>
                    </div>
                    <hr className='light-grey-border' />
                    <div className='radio-checkbox-box d-flex align-items-start gap-2'>
                        <div className='btn-checkbox'>
                            <label>
                                <input type='radio' name='busradio' checked={selected === 'Follows'} onChange={() => setSelected('Follows')}/>
                                <b className='d-block'></b>
                            </label>
                        </div>
                        <div className='text-squch'>
                            <span className='heading-text'>Follows of Followers</span>
                            <span className='sub-text w-100 d-block'>Your thread will be visible to your follows & their followers on the community / attendees of the event.</span>
                        </div>
                    </div>
                    <hr className='light-grey-border' />
                </div>
            </Form.Group>
          </Form>
        </div>
      </Modal.Body>
      <hr className='light-grey-border' />
      <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-0 m-0">
        <Button type='button' className="btn btn-grey m-0" onClick={handleClose}> Cancel </Button>
        <Button type='button' className='btn btn-primary'> Set Preferance </Button>
      </Modal.Footer>
    </Modal>
    </>
  )
}

export default SetPrivacyModal