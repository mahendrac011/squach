"use client";
import Link from "next/link";
import React from 'react'
import { Form } from 'react-bootstrap'

const CollectionSettings = () => {
  return (
     <div className='collection-setting-sec mt-0'>
        <div className="heading-head d-flex justify-content-between  align-items-center gap-2 border-bottom pb-2">
            <h2 className="mb-0">Collection Settings</h2>
        </div>
        <div className='collection-setting-details mt-3'>
            <div className='whatsapp-updates callection-switch-box bg-light-pink mb-3'>
                 <div className='d-flex align-items-center '>
                    <div className='flex-grow-1 ps-0'>
                        <span>Rent Collection Notification</span>
                    </div>
                    <div className='swithc-toggle ms-auto'>
                        <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                        </div>
                    </div>
                </div>
            </div>
            <div className='whatsapp-updates callection-switch-box bg-light-yellow mb-3'>
                 <div className='d-flex align-items-center '>
                    <div className='flex-grow-1 ps-0'>
                        <span>Maintenance Request Notification</span>
                    </div>
                    <div className='swithc-toggle ms-auto'>
                        <div className="form-check form-switch">
                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                        </div>
                    </div>
                </div>
            </div>
            <div className='whatsapp-updates callection-switch-box bg-purple-yellow mb-3'>
                 <div className='d-flex align-items-center mb-3'>
                    <div className='flex-grow-1 ps-0'>
                        <span>Rent Increment In Specific Duration</span>
                    </div>
                    <div className='swithc-toggle ms-auto'>
                        <div className="form-check form-switch">
                            <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                        </div>
                    </div>
                </div>
                <div className='from-box-bottom'>
                    <Form>
                        <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
                            <Form.Label className='d-flex align-items-center gap-1'>
                                <span>Rent Increment Period (Monthly/yearly)</span>
                                <svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.4" d="M6.50065 12.4173C9.49219 12.4173 11.9173 9.99219 11.9173 7.00065C11.9173 4.00911 9.49219 1.58398 6.50065 1.58398C3.50911 1.58398 1.08398 4.00911 1.08398 7.00065C1.08398 9.99219 3.50911 12.4173 6.50065 12.4173Z" fill="#B0B0B0"/><path d="M6.5 7.94857C6.72208 7.94857 6.90625 7.7644 6.90625 7.54232V4.83398C6.90625 4.6119 6.72208 4.42773 6.5 4.42773C6.27792 4.42773 6.09375 4.6119 6.09375 4.83398V7.54232C6.09375 7.7644 6.27792 7.94857 6.5 7.94857Z" fill="#B0B0B0"/><path d="M6.99898 8.96008C6.9719 8.89508 6.93398 8.83549 6.88523 8.78133C6.83107 8.73258 6.77148 8.69466 6.70648 8.66758C6.57648 8.61341 6.42482 8.61341 6.29482 8.66758C6.22982 8.69466 6.17023 8.73258 6.11607 8.78133C6.06732 8.83549 6.0294 8.89508 6.00232 8.96008C5.97523 9.02508 5.95898 9.09549 5.95898 9.16591C5.95898 9.23633 5.97523 9.30674 6.00232 9.37174C6.0294 9.44216 6.06732 9.49633 6.11607 9.55049C6.17023 9.59924 6.22982 9.63716 6.29482 9.66424C6.35982 9.69133 6.43023 9.70758 6.50065 9.70758C6.57107 9.70758 6.64148 9.69133 6.70648 9.66424C6.77148 9.63716 6.83107 9.59924 6.88523 9.55049C6.93398 9.49633 6.9719 9.44216 6.99898 9.37174C7.02607 9.30674 7.04232 9.23633 7.04232 9.16591C7.04232 9.09549 7.02607 9.02508 6.99898 8.96008Z" fill="#B0B0B0"/></svg>
                            </Form.Label>
                            <Form.Control type="text" placeholder="No of months" />
                        </Form.Group>
                        <Form.Group className="mb-0" controlId="exampleForm.ControlInput1">
                            <Form.Label className='d-flex align-items-center gap-1'>
                                <span>Increment Type (Percentage/Fixed Amount)</span>
                                <svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.4" d="M6.50065 12.4173C9.49219 12.4173 11.9173 9.99219 11.9173 7.00065C11.9173 4.00911 9.49219 1.58398 6.50065 1.58398C3.50911 1.58398 1.08398 4.00911 1.08398 7.00065C1.08398 9.99219 3.50911 12.4173 6.50065 12.4173Z" fill="#B0B0B0"/><path d="M6.5 7.94857C6.72208 7.94857 6.90625 7.7644 6.90625 7.54232V4.83398C6.90625 4.6119 6.72208 4.42773 6.5 4.42773C6.27792 4.42773 6.09375 4.6119 6.09375 4.83398V7.54232C6.09375 7.7644 6.27792 7.94857 6.5 7.94857Z" fill="#B0B0B0"/><path d="M6.99898 8.96008C6.9719 8.89508 6.93398 8.83549 6.88523 8.78133C6.83107 8.73258 6.77148 8.69466 6.70648 8.66758C6.57648 8.61341 6.42482 8.61341 6.29482 8.66758C6.22982 8.69466 6.17023 8.73258 6.11607 8.78133C6.06732 8.83549 6.0294 8.89508 6.00232 8.96008C5.97523 9.02508 5.95898 9.09549 5.95898 9.16591C5.95898 9.23633 5.97523 9.30674 6.00232 9.37174C6.0294 9.44216 6.06732 9.49633 6.11607 9.55049C6.17023 9.59924 6.22982 9.63716 6.29482 9.66424C6.35982 9.69133 6.43023 9.70758 6.50065 9.70758C6.57107 9.70758 6.64148 9.69133 6.70648 9.66424C6.77148 9.63716 6.83107 9.59924 6.88523 9.55049C6.93398 9.49633 6.9719 9.44216 6.99898 9.37174C7.02607 9.30674 7.04232 9.23633 7.04232 9.16591C7.04232 9.09549 7.02607 9.02508 6.99898 8.96008Z" fill="#B0B0B0"/></svg>
                            </Form.Label>
                            <Form.Control type="text" placeholder="Enter Value" />
                        </Form.Group>
                    </Form>
                </div>
            </div>
        </div>
    </div>
  )
}

export default CollectionSettings