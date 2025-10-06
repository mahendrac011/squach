"use client";
import React, { useRef, useState } from 'react';
import Image from "next/image";
import { Modal, Button, Form } from 'react-bootstrap';
import CloseModal from "../../../../public/images/close-modal.png";
import FreepikVehicle from '../../../../public/images/freepik-vehicle.png';

const SelectNoOfAttendeesModal = ({ show, handleClose }: any) => {
  const [adults, setAdults] = useState(1);
  const pickerRef = useRef();

  const openPicker = () => {
    const input = pickerRef.current?.querySelector('input');
    input?.click();
  };

  const increment = (setter, value) => {
    setter(value + 1);
  };

  const decrement = (setter, value) => {
    if (value > 1) {
      setter(value - 1);
    }
  };

  return (
    <>
      <Modal show={show} onHide={handleClose} centered className="common-modal-sec select-update-modal w-500 pt-4">
        <Modal.Header className="border-0">
          <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
            <Image src={CloseModal} alt="Close" />
          </Button>
        </Modal.Header>

        <Modal.Body className="common-modal-body p-md-4 p-2 pb-0">
          <div className='select-no-modal-box'>
            <h2>How Many Seats?</h2>
            <p>Select number of attendees.</p>
            <div className='select-box-modal'>
              <div className='modal-img-box w-100 text-center'>
                <Image src={FreepikVehicle} alt='' />
              </div>
              <div className='txet-box w-100 d-flex align-items-center justify-content-between gap-2'>
                <div className='txet-left-box'>
                  <span className='d-block text-purple'>₵ 20 </span>
                  <span className='text'>Per Guest</span>
                </div>
                <div className='text-right-box d-flex align-items-center gap-2'>
                  <span className='d-block text'>Select <span className='d-block'>Guest Count</span></span>

                  <form className="add-remove-btn">
                    <div className="d-flex align-items-center justify-content-between gap-2 position-relative text-center">
                      <button type="button" onClick={() => decrement(setAdults, adults)} className="btn-remove">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                          <path d="M9.93294 18.3337C14.5163 18.3337 18.2663 14.5837 18.2663 10.0003C18.2663 5.41699 14.5163 1.66699 9.93294 1.66699C5.34961 1.66699 1.59961 5.41699 1.59961 10.0003C1.59961 14.5837 5.34961 18.3337 9.93294 18.3337Z" stroke="#652669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M6.59961 10H13.2663" stroke="#652669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                      <input type="text" value={adults} readOnly className="text-center border-0 w-25" />
                      <button type="button" onClick={() => increment(setAdults, adults)} className="btn-add">
                        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                          <path d="M9.99935 18.3337C14.5827 18.3337 18.3327 14.5837 18.3327 10.0003C18.3327 5.41699 14.5827 1.66699 9.99935 1.66699C5.41602 1.66699 1.66602 5.41699 1.66602 10.0003C1.66602 14.5837 5.41602 18.3337 9.99935 18.3337Z" stroke="#652669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M6.66602 10H13.3327" stroke="#652669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                          <path d="M10 13.3337V6.66699" stroke="#652669" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </button>
                    </div>
                  </form>

                </div>
              </div>
            </div>
          </div>
        </Modal.Body>

        <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-md-4 p-2 pt-3 m-0">
          <Button type='button' className='btn btn-primary w-100'>
            Proceed to checkout (₵{adults * 20})
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default SelectNoOfAttendeesModal;
