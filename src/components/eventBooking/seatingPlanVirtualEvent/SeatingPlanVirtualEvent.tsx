import Link from 'next/link'
import React, { useRef, useState } from 'react'
import '../../../app/flags.css'
import { Dropdown, Form } from 'react-bootstrap'
import LanguageSwitcherCountryName from '@/app/LanguageSwitcherCountryName'

const SeatingPlanVirtualEvent = () => {
  return (
    <div className='basic-info-sec form-box-sec bg-gray pt-4 group-setting-sec pb-4'>
        <div className='inner-info-sec'>
            <Form className='position-relative'>    
                <div className='row'> 
                    <div className='col-lg-4 col-md-5'>
                        <div className='left-box row'>
                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Event Type</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>Psychical/On site</option>
                                        <option value="1">Psychical/On site</option>
                                        <option value="2">Psychical/Off site</option>
                                    </Form.Select>
                                </div>
                            </div> 
                            <div className='col-md-12'>
                                <div className="form-group mb-24 dropdown-card-box">
                                    <Form.Label>Arrangement type</Form.Label>
                                    <Dropdown className="cust-dropdown-box">
                                        <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0 d-flex align-items-center  justify-content-between w-100 gap-2">
                                           <div className='left-text'>
                                                <h6>Exploring</h6>
                                                <span>(Just entry ticket required to explore the Event)</span>
                                           </div>
                                           <span className='right-icons'>
                                                <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect y="32" width="32" height="32" rx="16" transform="rotate(-90 0 32)" fill="white"/><path d="M21 14L16 19L11 14" stroke="black" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                           </span>
                                        </Dropdown.Toggle>

                                        <Dropdown.Menu align="start" className='w-100'>
                                            <Dropdown.Item href="#/action-1">
                                                <div className='d-flex align-items-center'>
                                                    <div className='left-text'>
                                                        <h6>Sitting Spaces</h6>
                                                        <span>(multiple spaces with seats to choose from)</span>
                                                    </div>
                                                </div>
                                            </Dropdown.Item>
                                            <Dropdown.Item href="#/action-2">
                                                <div className='d-flex align-items-center'>
                                                    <div className='left-text'>
                                                        <h6>Sitting Spaces</h6>
                                                        <span>(multiple spaces with seats to choose from)</span>
                                                    </div>
                                                </div>
                                            </Dropdown.Item>
                                            <Dropdown.Item href="#/action-5">
                                                <div className='d-flex align-items-center'>
                                                    <div className='left-text'>
                                                        <h6>Sitting Spaces</h6>
                                                        <span>(multiple spaces with seats to choose from)</span>
                                                    </div>
                                                </div>
                                            </Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </div>
                            </div>  

                        </div>
                    </div>

                    <div className='col-lg-8 col-md-7 mb-0'>
                        <div className='row'>
                            <div className='col-lg-6'>
                                <div className='position-relative location-lung-box'>
                                    <div className="form-group mb-24">
                                        <Form.Label >Select Platform</Form.Label>
                                        <Form.Select aria-label="Default select example">
                                            <option>Google meet</option>
                                            <option value="1">Google meet</option>
                                            <option value="2">Google meet</option>
                                        </Form.Select>
                                    </div>
                                </div>
                            </div>
                            
                            <div className='col-lg-6'>
                                <div className="form-group mb-24">
                                    <Form.Label className='d-flex gap-1'>Enter Meeting link <span><svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.4" d="M6.50065 12.4173C9.49219 12.4173 11.9173 9.99219 11.9173 7.00065C11.9173 4.00911 9.49219 1.58398 6.50065 1.58398C3.50911 1.58398 1.08398 4.00911 1.08398 7.00065C1.08398 9.99219 3.50911 12.4173 6.50065 12.4173Z" fill="#B0B0B0"/><path d="M6.5 7.94857C6.72208 7.94857 6.90625 7.7644 6.90625 7.54232V4.83398C6.90625 4.6119 6.72208 4.42773 6.5 4.42773C6.27792 4.42773 6.09375 4.6119 6.09375 4.83398V7.54232C6.09375 7.7644 6.27792 7.94857 6.5 7.94857Z" fill="#B0B0B0"/><path d="M6.99898 8.96008C6.9719 8.89508 6.93398 8.83549 6.88523 8.78133C6.83107 8.73258 6.77148 8.69466 6.70648 8.66758C6.57648 8.61341 6.42482 8.61341 6.29482 8.66758C6.22982 8.69466 6.17023 8.73258 6.11607 8.78133C6.06732 8.83549 6.0294 8.89508 6.00232 8.96008C5.97523 9.02508 5.95898 9.09549 5.95898 9.16591C5.95898 9.23633 5.97523 9.30674 6.00232 9.37174C6.0294 9.44216 6.06732 9.49633 6.11607 9.55049C6.17023 9.59924 6.22982 9.63716 6.29482 9.66424C6.35982 9.69133 6.43023 9.70758 6.50065 9.70758C6.57107 9.70758 6.64148 9.69133 6.70648 9.66424C6.77148 9.63716 6.83107 9.59924 6.88523 9.55049C6.93398 9.49633 6.9719 9.44216 6.99898 9.37174C7.02607 9.30674 7.04232 9.23633 7.04232 9.16591C7.04232 9.09549 7.02607 9.02508 6.99898 8.96008Z" fill="#B0B0B0"/></svg></span></Form.Label>
                                    <Form.Control type="text" placeholder="https://www.googlemeet.com"  aria-label="Arcca" />
                                </div>
                            </div> 

                            <div className='col-md-12'>
                                 <div className='ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4'>
                                    <div className='text-box'>
                                        <h6>Set Attendee Limit</h6>
                                        <p>while this option is enabled you can set the maximum attendees allowed for the event.</p>
                                    </div>
                                    <div className='right-box'>
                                        <Form.Group className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2" controlId="exampleForm.ControlTextarea1">
                                            <Form.Label className="d-none">Allow Multiple Selection</Form.Label>
                                            <Form.Check type="switch" id="custom-switch" label="" />
                                        </Form.Group>
                                    </div>
                                </div>
                            </div>
                            
                            <div className='col-lg-6'>
                                <div className='ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4 w-100'>
                                    <div className='text-box w-100'>
                                        <div className='btn-prise w-100 mw-100 m-0'>
                                            <h5>Max. No. of Attendies Allowed</h5>
                                            <span>120</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className='col-lg-6'>
                                <div className='ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4 w-100'>
                                    <div className='text-box w-100'>
                                        <div className='btn-prise w-100 mw-100 m-0'>
                                            <h5>Reserved Seats for Group Members</h5>
                                            <span>5</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className='col-md-12'>
                                 <div className='ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4'>
                                    <div className='text-box'>
                                        <h6>Entry fee</h6>
                                        <p>Enable the option to set Entry fee for joining the event</p>
                                    </div>
                                    <div className='right-box'>
                                        <Form.Group className="checkbox-bottom-box mb-3 d-flex align-items-center justify-content-between gap-2" controlId="exampleForm.ControlTextarea1">
                                            <Form.Label className="d-none">Allow Multiple Selection</Form.Label>
                                            <Form.Check type="switch" id="custom-switch" label="" />
                                        </Form.Group>
                                    </div>
                                </div>
                            </div>
                            
                            <div className='col-lg-6'>
                                <div className='ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4 w-100'>
                                    <div className='text-box w-100'>
                                        <div className='btn-prise w-100 mw-100 m-0'>
                                            <h5>General Entry fee</h5>
                                            <span>$ 10</span>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            
                            <div className='col-lg-6'>
                                <div className='ordinators-sec d-flex align-items-center justify-content-between gap-2 mb-4 w-100'>
                                    <div className='text-box w-100'>
                                        <div className='btn-prise w-100 mw-100 m-0'>
                                            <h5>Group Member Entry Fee</h5>
                                            <span>$ 0.00</span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                        </div>
                    </div>
                </div>
            </Form>
        </div>
    </div>

  )
}

export default SeatingPlanVirtualEvent