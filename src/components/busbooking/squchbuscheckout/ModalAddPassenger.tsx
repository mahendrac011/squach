"use client";
import React from 'react'
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';


const ModalAddPassenger = ({ show, handleClose }: any) => {
  return (
    <Modal show={show} onHide={handleClose} centered className="modal-filter review-modal-sec pt-4 modal-filters-history">
      <Modal.Header>
        <Button variant="close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="" />
        </Button>
      </Modal.Header>
      <Modal.Body className="filter-modal-body sec-add-passenger-modal">

        <div className='modal-block-header text-center'>
          <h2 className='modal-title'>Add Passenger</h2>
          <p>Please provide additional information about the travellers</p>
        </div>

        <div className='row'>
          <div className='col-md-4'>
            <div className='form-group modal-form-group'>
              <div className='flex-grow-1'>
                <label className='label'>Passenger Name</label>
              </div>
              <div className='form-fild'>
                <input type="text" className="form-control" placeholder="Johnsmith1001@gmail.com" />
              </div>
            </div>
          </div>
          <div className='col-md-4'>
            <div className='form-group modal-form-group filed-passenger-name'>
              <div className='flex-grow-1'>
                <label className='label'>Passenger Age</label>
              </div>
              <div className='form-fild'>
                <input type="text" className="form-control" placeholder="25" />
                <span className='filed-wedge'>Adult</span>
              </div>
            </div>
          </div>
          <div className='col-md-4'>
            <div className='form-group modal-form-group filed-passenger-name'>
              <div className='flex-grow-1'>
                <label className='label'>Passenger Gender</label>
              </div>
              <div className='form-fild'>
                <select className='form-select form-control'>
                  <option>Male</option>
                  <option>Female</option>
                </select>
              </div>
            </div>
          </div>
          <div className='col-md-4'>
            <div className='form-group modal-form-group filed-passenger-name'>
              <div className='flex-grow-1'>
                <label className='label'>Needs Special Care</label>
              </div>
              <div className='form-fild'>
                <select className='form-select form-control'>
                  <option>Yes</option>
                  <option>Yes</option>
                </select>
              </div>
            </div>
          </div>
          <div className='col-md-8'>
            <div className='form-group modal-form-group filed-passenger-name'>
              <div className='flex-grow-1'>
                <label className='label'>Select Which Applies</label>
              </div>
              <div className='form-fild'>
                <select className='form-select form-control'>
                  <option>People With Wheelchair</option>
                </select>
              </div>
            </div>
          </div>
        </div>

      </Modal.Body>
      <Modal.Footer className="modal-footer-box">
        <button className='btn btn-primary w-100'>Save Details</button>
      </Modal.Footer>

    </Modal>

  )
}

export default ModalAddPassenger
