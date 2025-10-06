"use client";
import React, { useRef, useState } from 'react';
import { Modal, Button, Form, Dropdown } from 'react-bootstrap';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import UserPic1 from '../../../../public/images/user-pic1.png'
import UserPic2 from '../../../../public/images/user-pic2.png'
import UserPic3 from '../../../../public/images/user-pic3.png'
import UserPic4 from '../../../../public/images/user-pic4.png'

const EventWaitingListUsersModal = ({ show, handleClose }: any) => {
  return (
    
    <Modal show={show} onHide={handleClose} centered className="common-modal-sec select-update-modal w-500 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-24 pb-0">
        <div className="modal-content-inner">
          <h2>Event’s Waitinglist</h2>
          <p>List of people in waitinglist, and setas will be alloted based on booking time and seat count avilability</p>
          <div className='list-waitingUser mt-4'>
            <div className='list-waiting-box d-flex align-items-center gap-2 justify-content-between'>
                <div className='left-waiting d-flex align-items-center gap-2'>
                    <span className='counter'>
                        1
                    </span>
                    <span className='img'>
                        <Image src={UserPic1} alt=''></Image>
                    </span>
                </div>
                <div className='right-waiting d-flex align-items-center gap-2'>
                    <span className='seats'>7 Seats</span>
                    <div className='dropdown-box-bottom'>
                        <Dropdown className="cust-dropdown-box">
                            <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.834 4.58333C12.834 3.575 12.009 2.75 11.0007 2.75C9.99232 2.75 9.16732 3.575 9.16732 4.58333C9.16732 5.59167 9.99232 6.41667 11.0007 6.41667C12.009 6.41667 12.834 5.59167 12.834 4.58333Z" fill="#262626"/><path d="M12.834 17.4163C12.834 16.408 12.009 15.583 11.0007 15.583C9.99232 15.583 9.16732 16.408 9.16732 17.4163C9.16732 18.4247 9.99232 19.2497 11.0007 19.2497C12.009 19.2497 12.834 18.4247 12.834 17.4163Z" fill="#262626"/><path d="M12.834 11.0003C12.834 9.99199 12.009 9.16699 11.0007 9.16699C9.99232 9.16699 9.16732 9.99199 9.16732 11.0003C9.16732 12.0087 9.99232 12.8337 11.0007 12.8337C12.009 12.8337 12.834 12.0087 12.834 11.0003Z" fill="#262626"/></svg>
                            </Dropdown.Toggle>

                            <Dropdown.Menu align="end">
                                <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>
            </div>
            <div className='list-waiting-box d-flex align-items-center gap-2 justify-content-between'>
                <div className='left-waiting d-flex align-items-center gap-2'>
                    <span className='counter'>
                        2
                    </span>
                    <span className='img'>
                        <Image src={UserPic2} alt=''></Image>
                    </span>
                </div>
                <div className='right-waiting d-flex align-items-center gap-2'>
                    <span className='seats'>7 Seats</span>
                    <div className='dropdown-box-bottom'>
                        <Dropdown className="cust-dropdown-box">
                            <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.834 4.58333C12.834 3.575 12.009 2.75 11.0007 2.75C9.99232 2.75 9.16732 3.575 9.16732 4.58333C9.16732 5.59167 9.99232 6.41667 11.0007 6.41667C12.009 6.41667 12.834 5.59167 12.834 4.58333Z" fill="#262626"/><path d="M12.834 17.4163C12.834 16.408 12.009 15.583 11.0007 15.583C9.99232 15.583 9.16732 16.408 9.16732 17.4163C9.16732 18.4247 9.99232 19.2497 11.0007 19.2497C12.009 19.2497 12.834 18.4247 12.834 17.4163Z" fill="#262626"/><path d="M12.834 11.0003C12.834 9.99199 12.009 9.16699 11.0007 9.16699C9.99232 9.16699 9.16732 9.99199 9.16732 11.0003C9.16732 12.0087 9.99232 12.8337 11.0007 12.8337C12.009 12.8337 12.834 12.0087 12.834 11.0003Z" fill="#262626"/></svg>
                            </Dropdown.Toggle>

                            <Dropdown.Menu align="end">
                                <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>
            </div>
            <div className='list-waiting-box d-flex align-items-center gap-2 justify-content-between'>
                <div className='left-waiting d-flex align-items-center gap-2'>
                    <span className='counter'>
                        3
                    </span>
                    <span className='img'>
                        <Image src={UserPic3} alt=''></Image>
                    </span>
                </div>
                <div className='right-waiting d-flex align-items-center gap-2'>
                    <span className='seats'>7 Seats</span>
                    <div className='dropdown-box-bottom'>
                        <Dropdown className="cust-dropdown-box">
                            <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.834 4.58333C12.834 3.575 12.009 2.75 11.0007 2.75C9.99232 2.75 9.16732 3.575 9.16732 4.58333C9.16732 5.59167 9.99232 6.41667 11.0007 6.41667C12.009 6.41667 12.834 5.59167 12.834 4.58333Z" fill="#262626"/><path d="M12.834 17.4163C12.834 16.408 12.009 15.583 11.0007 15.583C9.99232 15.583 9.16732 16.408 9.16732 17.4163C9.16732 18.4247 9.99232 19.2497 11.0007 19.2497C12.009 19.2497 12.834 18.4247 12.834 17.4163Z" fill="#262626"/><path d="M12.834 11.0003C12.834 9.99199 12.009 9.16699 11.0007 9.16699C9.99232 9.16699 9.16732 9.99199 9.16732 11.0003C9.16732 12.0087 9.99232 12.8337 11.0007 12.8337C12.009 12.8337 12.834 12.0087 12.834 11.0003Z" fill="#262626"/></svg>
                            </Dropdown.Toggle>

                            <Dropdown.Menu align="end">
                                <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>
            </div>
            <div className='list-waiting-box d-flex align-items-center gap-2 justify-content-between'>
                <div className='left-waiting d-flex align-items-center gap-2'>
                    <span className='counter'>
                        4
                    </span>
                    <span className='img'>
                        <Image src={UserPic4} alt=''></Image>
                    </span>
                </div>
                <div className='right-waiting d-flex align-items-center gap-2'>
                    <span className='seats'>7 Seats</span>
                    <div className='dropdown-box-bottom'>
                        <Dropdown className="cust-dropdown-box">
                            <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                    <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.834 4.58333C12.834 3.575 12.009 2.75 11.0007 2.75C9.99232 2.75 9.16732 3.575 9.16732 4.58333C9.16732 5.59167 9.99232 6.41667 11.0007 6.41667C12.009 6.41667 12.834 5.59167 12.834 4.58333Z" fill="#262626"/><path d="M12.834 17.4163C12.834 16.408 12.009 15.583 11.0007 15.583C9.99232 15.583 9.16732 16.408 9.16732 17.4163C9.16732 18.4247 9.99232 19.2497 11.0007 19.2497C12.009 19.2497 12.834 18.4247 12.834 17.4163Z" fill="#262626"/><path d="M12.834 11.0003C12.834 9.99199 12.009 9.16699 11.0007 9.16699C9.99232 9.16699 9.16732 9.99199 9.16732 11.0003C9.16732 12.0087 9.99232 12.8337 11.0007 12.8337C12.009 12.8337 12.834 12.0087 12.834 11.0003Z" fill="#262626"/></svg>
                            </Dropdown.Toggle>

                            <Dropdown.Menu align="end">
                                <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </div>
                </div>
            </div>
          </div>
        </div>
      </Modal.Body>
        <hr className='light-grey-border'/>
        <Modal.Footer className="footer-step-form d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-24 pt-0 m-0">
            <Button type='button' className="btn btn-grey w-auto" onClick={handleClose}> Close </Button>
            <Button type='button' className='btn btn-primary'> Join Waitlist </Button>
        </Modal.Footer>
    </Modal>
  )
}

export default EventWaitingListUsersModal