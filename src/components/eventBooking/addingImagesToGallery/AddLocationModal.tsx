"use client";
import React from 'react';
import Image from "next/image";
import { Modal, Button, Form } from 'react-bootstrap';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';


const AddLocationModal = ({ show, handleClose }: any) => {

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
          <h2>Add Location</h2>
          <p>attach a location pin to your post.</p>
          <Form className="mt-4">
            <div className="mb-3">
                <div className='set-search-location position-relative'>
                    <Button type='button' className='btn-search p-0 m-0 bg-transparent border-0'>
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.58464 17.5003C13.9569 17.5003 17.5013 13.9559 17.5013 9.58366C17.5013 5.2114 13.9569 1.66699 9.58464 1.66699C5.21238 1.66699 1.66797 5.2114 1.66797 9.58366C1.66797 13.9559 5.21238 17.5003 9.58464 17.5003Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.3346 18.3337L16.668 16.667" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </Button>
                    <Form.Control type="text" placeholder="La" />
                    <Button type='button' className='mic p-0 m-0 bg-transparent border-0'>
                        <svg width="42" height="28" viewBox="0 0 42 28" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M22.0013 16.917C23.843 16.917 25.3346 15.4253 25.3346 13.5837V9.00033C25.3346 7.15866 23.843 5.66699 22.0013 5.66699C20.1596 5.66699 18.668 7.15866 18.668 9.00033V13.5837C18.668 15.4253 20.1596 16.917 22.0013 16.917Z" stroke="#FF8211" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.625 12.042V13.4587C15.625 16.9753 18.4833 19.8337 22 19.8337C25.5167 19.8337 28.375 16.9753 28.375 13.4587V12.042" stroke="#FF8211" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M20.8398 9.35859C21.5898 9.08359 22.4065 9.08359 23.1565 9.35859" stroke="#FF8211" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M21.332 11.1246C21.7737 11.0079 22.232 11.0079 22.6737 11.1246" stroke="#FF8211" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M22 19.833V22.333" stroke="#FF8211" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                    </Button>
                </div>
            </div>
            <ul className='p-0 m-0 list-unstyled text-location-box'>
                <li>La Palm Royal Beach Hote, Arrac, Ghana</li>
                <li>Labadi Beach Hotel, Arrac, Ghana</li>
                <li>The African Regent Hotel, Arrac, Ghana</li>
                <li>Villa Monticello Boutique Hotel, Arrac, Ghana</li>
            </ul>
          </Form>
        </div>
      </Modal.Body>
      <hr className='light-grey-border' />
      <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-0 m-0">
        <Button type='button' className="btn btn-grey m-0" onClick={handleClose}> Cancel </Button>
        <Button type='button' className='btn btn-primary'> Add location </Button>
      </Modal.Footer>
    </Modal>
    </>
  )
}

export default AddLocationModal