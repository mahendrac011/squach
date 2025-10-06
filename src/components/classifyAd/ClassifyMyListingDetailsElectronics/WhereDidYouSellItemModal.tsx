"use client";

import React, { useState } from 'react';
import { Modal, Button, Form, Dropdown, Accordion } from 'react-bootstrap';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';
import ConfirmRemoveModal from './ConfirmRemoveModal';

import EventsRecommended01 from '../../../../public/images/events-recommended-01.png'
import EventsRecommended02 from '../../../../public/images/events-recommended-02.png'
import EventsRecommended03 from '../../../../public/images/events-recommended-03.png'
import EventsRecommended04 from '../../../../public/images/events-recommended-04.png'
import EventsRecommended05 from '../../../../public/images/events-recommended-05.png'
import SoldOutsideAppModal from './SoldOutsideAppModal';


const WhereDidYouSellItemModal = ({ show, handleClose }: any) => {
  const [showRemove, setShowRemove] = useState(false);

  const handleRemove = () => {
    handleClose(); 
    setTimeout(() => {
      setShowRemove(true);
    }, 300);
  };

  const handleCloseAll = () => {
    setShowRemove(false);
  };

    

  return (
    <>
    <Modal show={show}  onHide={handleClose} centered className="settle-payment-modal common-modal-sec w-500 pt-4">
      <Modal.Header className="border-0 ">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-0">
        <div className="modal-content-inner p-0">
          <div className='d-flex align-items-center gap-2 p-24 pb-0'>
            <h5 className='m-0'>Where did you sell this item?</h5>
          </div>
          <hr className='light-grey-border'/>
          <div className='madal-offer-sec mb-0 p-24 pt-0 pb-0'>
            <p>Select the buyer from your contacted users list</p>
            <div className='modal-list-users'>
                <div className='list-useroffer d-flex align-items-center justify-content-between gap-2 active'>
                    <div className='left-box d-flex align-items-center gap-2'>
                        <div className='img-box'>
                            <Image src={EventsRecommended01} alt=''></Image>
                        </div>
                        <div className='text-box'>
                            <h6>Kwame</h6>
                        </div>
                    </div>
                    <p className='m-0 p-0'>Today</p>
                </div>
                <div className='list-useroffer d-flex align-items-center justify-content-between gap-2'>
                    <div className='left-box d-flex align-items-center gap-2'>
                        <div className='img-box'>
                            <Image src={EventsRecommended02} alt=''></Image>
                        </div>
                        <div className='text-box'>
                            <h6>John</h6>
                        </div>
                    </div>
                    <p className='m-0 p-0'>Yesterday</p>
                </div>
                <div className='list-useroffer d-flex align-items-center justify-content-between gap-2'>
                    <div className='left-box d-flex align-items-center gap-2'>
                        <div className='img-box'>
                            <Image src={EventsRecommended03} alt=''></Image>
                        </div>
                        <div className='text-box'>
                            <h6>John</h6>
                        </div>
                    </div>
                    <p className='m-0 p-0'>2 days ago</p>
                </div>
                <div className='list-useroffer d-flex align-items-center justify-content-between gap-2'>
                    <div className='left-box d-flex align-items-center gap-2'>
                        <div className='img-box'>
                            <Image src={EventsRecommended04} alt=''></Image>
                        </div>
                        <div className='text-box'>
                            <h6>John</h6>
                        </div>
                    </div>
                    <p className='m-0 p-0'>3 days ago</p>
                </div>
                <div className='list-useroffer d-flex align-items-center justify-content-between gap-2 mb-0'>
                    <div className='left-box d-flex align-items-center gap-2'>
                        <div className='img-box'>
                            <Image src={EventsRecommended05} alt=''></Image>
                        </div>
                        <div className='text-box'>
                            <h6>John</h6>
                        </div>
                    </div>
                    <p className='m-0 p-0'>5 days ago</p>
                </div>
            </div>
          </div>
        </div>
        <div className='btn-or-box text-center p-24'>
            <h6 className='m-0 p-0'>Or</h6>
        </div>
      </Modal.Body>
        <Modal.Footer className="footer-step-form modal-footer-box p-0 m-0">
            <div className='d-flex flex-wrap align-items-center gap-2 justify-content-center p-24 pt-0 w-100'>
                <Button type='button' className="btn btn-grey m-0 btn-light-purple w-100"> I didn’t sell this item using the Squch app</Button>
                <Button type='button' className='btn btn-primary w-100' onClick={handleRemove}> Proceed For Agreement </Button>
            </div>
        </Modal.Footer>
    </Modal>

    <SoldOutsideAppModal show={showRemove} handleClose={handleCloseAll} />
    </>
  )
}

export default WhereDidYouSellItemModal