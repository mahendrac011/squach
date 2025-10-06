"use client";
import React, { useEffect, useState } from 'react';
import Image from "next/image";
import Modal from 'react-bootstrap/Modal';

import { Form, Button, Dropdown } from 'react-bootstrap';
import LanguageSwitcherCountryName from '@/app/LanguageSwitcherCountryName';
import LanguageSwitcher  from './LanguageSwitcher';
import '../../../app/flags.css'


import CloseModal from "../../../../public/images/close-modal.png";



const AddRecipientInformation = ({ show, handleClose }: any) => {
    

    return (
        <Modal show={show} onHide={handleClose} centered className="text-center modal-filter cancel-confirmation-sec details pt-4 select-delivery-time add-recipient-information-modal">
            <Modal.Header>
                <Button variant="close-btn" onClick={handleClose}>
                    <Image src={CloseModal} alt="" />
                </Button>
            </Modal.Header>
            <Modal.Body className="cancel-modal-body">
                <div className='modal-ttl text-start'>Add Recipient Information</div>
                <div className='form-group mb-2'>
                    <label>Full Name</label>
                    <input type="text" className="form-control" placeholder="Mufasa" />
                </div>
                <div className='form-group mb-2'>
                    <label>Email id</label>
                    <input type="text" className="form-control" placeholder="Mufasa@gmail.com" />
                </div>
                <div className='form-group flag-box  mb-2'>
                    <label>Number</label>
                    <div className="d-flex border-outer">
                        <LanguageSwitcher />
                        <div className="flex-grow-1">
                        <input className='form-control' type="text" aria-describedby="" placeholder='1234567890' />
                        </div>
                    </div>
                </div>
            </Modal.Body>
            <Modal.Footer className="modal-footer-box justify-content-end">
                <button className='btn btn-primary btn-light'>Cancel</button>
                <button className='btn btn-primary'>Confirm</button>
            </Modal.Footer>
        </Modal>
    );
};

export default AddRecipientInformation;
