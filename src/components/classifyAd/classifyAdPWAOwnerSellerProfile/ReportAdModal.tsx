"use client";
import React, { useRef, useState } from 'react';
import { Modal, Button, Form, Dropdown } from 'react-bootstrap';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";


const ReportAdModal = ({ show, handleClose }: any) => {
  return (
    
    <Modal show={show} onHide={handleClose} centered className="common-modal-sec report-modal-classify w-500 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-0">
        <div className="modal-content-inner">
         <div className="modal-block-header mb-0 border-bottom rounded-0 p-24 pb-3">
            <h2 className="modal-title text-start text-capitalize">
              Report User
            </h2>
          </div>
          <div className="accordion-body ">
            <div className="bus-sorting-options-list p-24">
              <div className="bus-sorting-options-list-item">
                <label>
                  <input type="radio" name="busradio" />
                  <b className="d-block">Inappropriate profile picture</b>
                </label>
              </div>
              <div className="bus-sorting-options-list-item">
                <label>
                  <input type="radio" name="busradio" />
                  <b className="d-block">This user is threatening me</b>
                </label>
              </div>
              <div className="bus-sorting-options-list-item">
                <label>
                  <input type="radio" name="busradio" />
                  <b className="d-block">Fraud</b>
                </label>
              </div>
              <div className="bus-sorting-options-list-item">
                <label>
                  <input type="radio" name="busradio" />
                  <b className="d-block">Spam</b>
                </label>
              </div>
              <div className="bus-sorting-options-list-item">
                <label>
                  <input type="radio" name="busradio" />
                  <b className="d-block">Other</b>
                </label>
              </div>
            <Form className='mt-4'>
                <Form.Group className="mb-0" controlId="exampleForm.ControlTextarea1">
                    <Form.Control as="textarea" rows={3} placeholder="Message"  />
                </Form.Group>
            </Form>
            </div>
          </div>
        </div>
      </Modal.Body>
        <hr className='light-grey-border'/>
        <Modal.Footer className="footer-step-form d-flex flex-nowrap align-items-center gap-2 justify-content-md-end justify-content-center p-24 pt-0 m-0">
            <Button type='button' className="btn btn-grey w-100" onClick={handleClose}> Cancel </Button>
            <Button type='button' className='btn btn-primary w-100'> Submit </Button>
        </Modal.Footer>
    </Modal>
  )
}

export default ReportAdModal