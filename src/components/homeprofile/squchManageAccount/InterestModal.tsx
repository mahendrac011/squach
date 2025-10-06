import React from 'react'
import Image from "next/image";
import {  Button } from 'react-bootstrap';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";
import SearchBar from './SearchBar';
import InterestsPoints from './InterestsPoints';

const InterestModal = ({ show, handleClose }: any) => {
    return (

        <Modal show={show} onHide={handleClose} centered className="fade modal-filter pt-4 modal modal-interest">
            <Modal.Header>
                <Button variant="close-btn" onClick={handleClose}>
                    <Image src={CloseModal} alt="" />
                </Button>
            </Modal.Header>
            <Modal.Body className="filter-modal-body">
                <div className='modal-box'>
                    <div className='top-filter-modal'>
                        <h2>Select Interests</h2>
                    </div>
                    <div className="sec-languagechange">
                    <SearchBar/>
                    <InterestsPoints/>
                    </div>
                </div>
            </Modal.Body>
            <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-3 justify-content-end">
                 <div className="footer-step-form d-flex justify-content-center mt-3">
                                            <Button className="btn btn-primary">
                                                Save Preference
                                            </Button>
                                        </div>  
            </Modal.Footer>

        </Modal>

    )
}

export default InterestModal