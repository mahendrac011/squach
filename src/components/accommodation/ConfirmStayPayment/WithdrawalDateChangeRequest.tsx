"use client";
import React from 'react'
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';

import ImageStore from "../../../../public/images/store-image.jpg";

const WithdrawalDateChangeRequest = ({ show, handleClose }: any) => {
    return (
        <div>
            <Modal show={show} onHide={handleClose} centered className="modal-filter withdrawal-date-modal pt-4 ">
                <Modal.Header>
                    <Button variant="close-btn" onClick={handleClose}>
                        <Image src={CloseModal} alt="" />
                    </Button>
                </Modal.Header>
                <Modal.Body>
                   <h4 className='text-center'>Withdrawal Date Change Request</h4>
                   <p>Are you sure you want to withdrawal date change request ?</p>
                   <label className='label-pink'>Note:- If you withdraw the date change request, you will not be able to proceed again</label>
                </Modal.Body>
                <Modal.Footer>
                                <button className='btn btn-primary btn-light'>
                                    No
                                </button>
                                <button className='btn btn-primary'>
                                    yes
                                </button>
                </Modal.Footer>

            </Modal>
        </div>
    )
}

export default WithdrawalDateChangeRequest
