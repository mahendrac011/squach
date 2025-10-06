'use client'; 
import React, { useRef, useState } from 'react';
import Modal from 'react-bootstrap/Modal';
import Button from 'react-bootstrap/Button';
import Image from 'next/image';
import '../../../app/flags.css'
import { Form } from 'react-bootstrap';
import { DatePicker } from "rsuite";
import "rsuite/dist/rsuite.min.css";
import LanguageSwitcherCountryName from '@/app/LanguageSwitcherCountryName'
import LocationRadiusPicker from './LocationRadiusPicker';
import '../../../app/flags.css'
import LanguageSwitcher  from './LanguageSwitcher';
import '../../../app/flags.css'

const SeatingPlanPricing = () => {

  const rangePickerRef = useRef<HTMLDivElement>(null);
  const [time1, setTime1] = useState<Date | null>(null);
  const timePickerRef = useRef<HTMLDivElement>(null);
    

  return (
    <div className='basic-info-sec form-box-sec bg-gray pt-4'>
        <div className='inner-info-sec'>
            <Form className='position-relative'>    
                <div className='row'> 
                    
                    <div className='col-lg-6 col-md-6'>
                        <div className='left-box row'>
                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label className='d-flex gap-1'>Date</Form.Label>
                                    <div
                                    ref={rangePickerRef}
                                    style={{ display: "block" }}
                                    className="time-date-picker-bg w-100"
                                    >
                                    <DatePicker placeholder="Select Date" className="date-time-picker" />
                                    </div>
                                </div>
                            </div>
                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label className='d-flex gap-1'>Time</Form.Label>
                                    <DatePicker
                                        className="w-100 date-time-picker"
                                        format="HH:mm:ss"
                                        value={time1}
                                        placeholder="-- : -- --"
                                        allowClear={false}
                                        showHour
                                        showMinute
                                        showSecond
                                        onChange={(value) => setTime1(value)}
                                        shouldDisableHour={(hour) => hour < 8 || hour > 18}
                                        shouldDisableMinute={(minute) => minute % 15 !== 0}
                                        shouldDisableSecond={(second) => second % 30 !== 0}
                                    />
                                </div>
                            </div>
                            
                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <div className='d-flex justify-content-between align-items-center mb-1'>
                                        <Form.Label className='d-flex gap-1'>Fund Rising</Form.Label>
                                        <div className='swithc-toggle'>
                                            <div className="form-check form-switch">
                                            <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                            </div>
                                        </div>
                                    </div>                                    
                                    <Form.Control type="text" placeholder="Fund rising Details"  aria-label="Enter Group name here" />
                                    <p className='small my-1'>Enter how much money is needed and what it will be used for ?</p>
                                </div>
                            </div> 

                             <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <div className='d-flex justify-content-between align-items-center mb-1'>
                                        <Form.Label className='d-flex gap-1'>Assets Donation</Form.Label>
                                        <div className='swithc-toggle'>
                                            <div className="form-check form-switch">
                                            <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                            </div>
                                        </div>
                                    </div>                                    
                                    <Form.Control type="text" placeholder="Assets Donation details"  aria-label="Enter Group name here" />
                                    <p className='small my-1'>List the items you need and how you will be used ?</p>
                                </div>
                            </div> 

                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <div className='d-flex justify-content-between align-items-center mb-1'>
                                        <Form.Label className='d-flex gap-1'>Volunteer Required</Form.Label>
                                        <div className='swithc-toggle'>
                                            <div className="form-check form-switch">
                                            <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                            </div>
                                        </div>
                                    </div>                                    
                                    <Form.Control className='mb-1' type="text" placeholder="How much volunteer required"  aria-label="Enter Group name here" />
                                    <Form.Control type="text" placeholder="Work Details"  aria-label="Enter Group name here" />
                                    <p className='small my-1'>Specify the number of volunteers and their responsibilities.</p>
                                </div>
                            </div> 
                            <div className='col-md-12 '>
                                <div className="form-group mb-24">
                                    <Form.Label className='d-flex gap-1'>Contact details</Form.Label>                                        
                                    <Form.Control className='mb-1' type="text" placeholder="Enter Full Name"  aria-label="Enter Group name here" />
                                    
                                    <div className="form-group flag-box mb-24 ">
                                            <div className="d-flex border-outer">
                                            <LanguageSwitcher />
                                            <div className="flex-grow-1">
                                            <input className='form-control h-100 border-0 rounded-0' type="text" aria-describedby="" placeholder='1234567890' />
                                            </div>
                                        </div>
                                    </div>
                                    
                                </div>
                            </div>
                           


                        </div>
                    </div>
                    <div className='col-lg-6 col-md-6 mb-0'>
                        <div className='row'>
                            <div className='col-lg-12 col-md-12 details-electronic-sec'>
                                <h2>Payment Options</h2>
                                <div className='specification-box mb-24 bg-white'>
                                    <h5 className='heading02 font-14 mb-2'>Account Details</h5>
                                    <div className='opacity-75'>
                                        <h6><strong>Account Holder Name:</strong> ABC Charity Foundation</h6>
                                        <h6><strong>Account Number:</strong> 123456789012</h6>
                                        <h6><strong>Sort Code:</strong>  011151003</h6>
                                        <h6><strong>Bank Name:</strong> First Bank of Nigeria</h6>
                                        <h6><strong>Branch:</strong> Ikeja, Lagos</h6>
                                        <hr className='border-dashed-grey-hr' />
                                    </div>
                                    <h5>Squch Wallet</h5>
                                    <h6><strong>Wallet Number:</strong> 9988776655</h6>
                                </div>
                                </div>
                            <div className='col-md-12'>
                                <LocationRadiusPicker />
                            </div>
                        </div>
                    </div>
                </div>
            </Form>
        </div>
    </div>

  )
}

export default SeatingPlanPricing