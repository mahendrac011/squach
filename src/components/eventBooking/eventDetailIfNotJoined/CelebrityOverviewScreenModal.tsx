"use client";
import React from 'react';
import Image from "next/image";
import { Modal, Button, Form } from 'react-bootstrap';
import CloseModal from "../../../../public/images/close-modal.png";
import EventTopOrgnaigation from '../../../../public/images/event-top-orgnaigation01.png'

const CelebrityOverviewScreenModal = ({ show, handleClose }: any) => {
  return (
    <>
    <Modal show={show} onHide={handleClose} centered className="common-modal-sec profile-update-modal w-800 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-4 pb-0">
        <div className='row align-items-center'>
          <div className='col-md-6'>
            <div className='img-box'>
              <Image src={EventTopOrgnaigation} alt=''></Image>
            </div>
          </div>
          <div className='col-md-6'>
            <div className='text-box mt-md-0 mt-4'>
              <h3>Yvonne Nelson</h3>
              <h4>Ghanaian actress and model</h4>
              <p>Yvonne Nelson is a celebrated Ghanaian actress, producer, and model known for her impactful roles in African cinema. With standout performances in films like Princess Tyra and House of Gold, she has earned a loyal fanbase across the continent. Beyond acting, Yvonne is passionate about storytelling and has produced several successful films and a TV series, all aimed at entertaining and inspiring her audience. Her dedication to her craft and her fans continues to shape her as one of Ghana’s most influential entertainers.</p>
            </div>
          </div>
        </div>
      </Modal.Body>
        <hr className='light-grey-border'/>
      <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-4 pt-0 m-0">
        <Button type='button' className="btn btn-grey w-auto" onClick={handleClose}> View Profile </Button>
        <Button type='button' className='btn btn-primary'> Follow </Button>
      </Modal.Footer>
    </Modal>
    </>
  )
}

export default CelebrityOverviewScreenModal