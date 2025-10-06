"use client";
import React, { useState } from 'react'
import Image from "next/image";
import Modal from 'react-bootstrap/Modal';
import Link from 'next/link';
import CloseModal from "../../../../public/images/close-modal.png";
import DriverDp from "../../../../public/images/driver-img.jpg";
import { Button } from 'react-bootstrap';
import { DateRangePicker } from 'rsuite';


const BusChangeDatesModal  = ({ show, handleClose }: any) => {
    const [dateRange, setDateRange] = useState<[Date?, Date?] | null>(null);
  return (
     
    <Modal show={show} onHide={handleClose} centered className="modal-filter review-modal-sec pt-4 modal-filters-history">
        <Modal.Header>
            <Button variant="close-btn" onClick={handleClose}>
                <Image src={CloseModal} alt="" />
            </Button>
        </Modal.Header>
        <Modal.Body className="review-modal-body">
            <div className="modal-block-header mb-3 border-bottom pb-2">
                <div className='d-flex justify-content-between align-items-center'>
                    <h2 className="modal-title text-capitalize">Date Change</h2>
                    <div className='right-date-travel-details'>
                        <p className='small m-0'>
                            <strong>30 Dec, 2024</strong>
                        </p>
                        <p className='small m-0'>
                            <span>Kumasi</span>
                            <span className='mx-2'>
                                <svg width="19" height="13" viewBox="0 0 19 13" fill="none" xmlns="http://www.w3.org/2000/svg">
                                <path d="M13.6147 3.46484L16.6497 6.49984L13.6147 9.53484" stroke="#6D6D6D" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                <path d="M2.7998 6.5L16.5998 6.5" stroke="#6D6D6D" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                </svg>
                            </span>
                            <span>Tamale</span>
                        </p>
                    </div>
                </div>
                
            </div>
            <div className='filters-short-list'>
                {/* <div className='filters-short-list-item'>
                    <div className='calendy-box'>
                        <div className="d-flex align-items-center gap-2">

                            <input type="date" />
                        </div>

                    </div>
                   
                </div> */}

                <div className='row d-flex align-items-center'>
                    <div className='col-md-6 date-change-left'>
                        <h5>Date Change Charges ₵0</h5>
                        <div className='form-group mb-3'>
                            <label>Enter New Date of Journey</label>
                            <input type="text" className='form-control' placeholder='DD / MM / YYY' />
                        </div>
                        <h3>How it Works?</h3>
                        <ul className='list-unstyled list-number'>
                            <li>
                                <p className='m-0 small'><strong>Select New Date</strong></p> 
                                <p className='m-0 small'>Don’t Forget to carry water bottle for your journey ahead.</p>     
                            </li>
                            <li>
                                <p className='m-0 small'><strong>Choose From Available busses</strong></p> 
                                <p className='m-0 small'>Don’t Forget to carry water bottle for your journey ahead.</p>
                            </li>
                            <li>
                                <p className='m-0 small'><strong>Date Change fee will be applicable</strong></p> 
                                <p className='m-0 small'>Don’t Forget to carry water bottle for your journey ahead.</p>                                
                            </li>
                        </ul>
                    </div>
                    <div className='col-md-6 date-change-right'>
                        <div className='card card-travel-date-change'>
                            <div className='card-header border-0 bg-transparent'>
                                <p className='m-0'>You are changing the travel date for</p>
                            </div>
                            <div className='card-body'>
                                <ul className='list-unstyled user-img-detail-list'>
                                    <li>
                                        <div className='d-flex'>
                                            <div className='user-img'>
                                                <Image src={DriverDp} alt="driver profile" className='profile-img'/> 
                                            </div>
                                            <div className='user-img-text-details'>
                                                <h6 className='m-0'>John Doe (You)</h6>
                                                <p className='m-0 small'> Male, 30 Yrs</p>
                                            </div>
                                        </div>
                                    </li>
                                    <li>
                                        <div className='d-flex'>
                                            <div className='user-img-text'>
                                                M
                                            </div>
                                            <div className='user-img-text-details'>
                                                <h6 className='m-0'>Mufasa</h6>
                                                <p className='m-0 small'>Male, 23 Yrs</p>
                                            </div>
                                        </div>
                                    </li>
                                </ul>
                            </div>
                            <div className='card-footer'>
                                <p className='small m-0'>
                                    Note : Once you change the date for this ticket, you will note be able to cancel or change the date again.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </Modal.Body>

        <Modal.Footer className="modal-footer-box">
            <div className='w-100'>
                <button className='btn btn-primary w-100'>Search Buses</button>
            </div>
        </Modal.Footer>

    </Modal>

  )
}

export default BusChangeDatesModal