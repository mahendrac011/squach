'use client';
import React, { useState, useEffect } from 'react';
import Modal from 'react-bootstrap/Modal';

const CongratulationModal = ({ show, onClose }: { show: boolean, onClose: () => void }) => {
    useEffect(() => {
        if (show) {
            const timer = setTimeout(onClose, 2500); 
            return () => clearTimeout(timer);
        }
    }, [show, onClose]);

    return (
        <Modal show={show} onHide={onClose} centered className="host-profile-modal  bg-green common-modal-sec modal-small-box">
            <Modal.Body className="common-modal-body text-center add-modal-padding-box p-5 ">
                <div className='modal-box-from p-55'>
                    <p className='m-0 p-0'>“ Congratulation your item is mark as sold “</p>
                </div>
            </Modal.Body>
        </Modal>
  )
}

export default CongratulationModal