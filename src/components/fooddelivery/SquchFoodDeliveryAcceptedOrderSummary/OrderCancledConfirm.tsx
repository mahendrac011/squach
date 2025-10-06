"use client";
import React from 'react'
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";
import OrderedCancledConfirm from "../../../../public/images/ordered-cancled-confirm.png";

const OrderCancledConfirm = ({ show, handleClose }: any) => {

    
  return (
    <div>
      <Modal show={show} onHide={handleClose} centered className="modal-filter review-modal-sec pt-4 Order-Cancled-Confirm-modal">
            <Modal.Header>
                <Button variant="close-btn" onClick={handleClose}>
                    <Image src={CloseModal} alt="" />
                </Button>
            </Modal.Header>
            <Modal.Body className="p-5 pb-0">
                  <div className='text-center'>
                    <div className='ordered-cancled-confirm-img mb-3'>
                      <Image src={OrderedCancledConfirm} alt=""  />
                    </div>
                    <h5>Order Cancelled</h5>
                    <p className='mb-0'>If payment was made, your refund will be processed shortly and credited as per our policy.</p>
                  </div>
            </Modal.Body>
            <Modal.Footer className='d-flex justify-content-center'>
              <button className='btn btn-primary btn-light' onClick={handleClose}>Back to Home</button>
            </Modal.Footer>
        </Modal>           
    </div>
  )
}

export default OrderCancledConfirm