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


const SeatingPlanPricing = () => {
      const [time1, setTime1] = useState<Date | null>(null);
      const [time2, setTime2] = useState<Date | null>(null);
    
      const timePickerRef = useRef<HTMLDivElement>(null);
    

  return (
    <div className='basic-info-sec form-box-sec bg-gray pt-4'>
        <div className='inner-info-sec'>
            <Form className='position-relative'>    
                <div className='row'> 
                    
                    <div className='col-lg-6 col-md-6'>
                        <div className='left-box row'>
                             <div className='col-md-12'>
                                <div className="form-group mb-24 position-relative">
                                    <Form.Label className='d-flex gap-1'>Mileage</Form.Label>
                                    <div className='form-input-box position-relative'>
                                        <Form.Control className='kmpl' type="text" placeholder="Enter value"  aria-label="Enter Group name here" />
                                        <span className='right-icons button'>Kmpl</span>
                                    </div>
                                </div>
                            </div> 

                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Fuel Type</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>-- Select Value --</option>
                                        <option value="1">Fuel Type</option>
                                        <option value="2">Fuel Type</option>
                                    </Form.Select>
                                </div>
                            </div>  

                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Transmission</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>-- Select Value --</option>
                                        <option value="1">Automatic</option>
                                        <option value="2">Manual</option>
                                    </Form.Select>
                                </div>
                            </div> 

                             <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Condition</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>-- Select Value --</option>
                                        <option value="1">Condition</option>
                                        <option value="2">Used</option>
                                        <option value="2">Excellent Condition</option>
                                        <option value="2">Fair Condition</option>
                                        <option value="2">Fair Condition</option>
                                    </Form.Select>
                                </div>
                            </div> 

                             <div className='col-md-12'>
                                <div className='position-relative location-lung-box'>
                                    <div className="form-group mb-24">
                                        <Form.Label >Currency</Form.Label>
                                        <LanguageSwitcherCountryName  paramKey="lang1"/>
                                    </div>
                                </div>
                            </div> 


                             <div className='col-md-12'>
                                <div className="form-group form-group-rent-montly-year-hour mb-24 position-relative">
                                    <div className='row'>
                                        <div className='col-md-6'>
                                            <div className='d-flex justify-content-between gap-2'>
                                                <div className='left'>
                                                    <Form.Label >Hourly Rent</Form.Label>
                                                    <div className='swithc-toggle'>
                                                        <div className="form-check form-switch">
                                                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='right'>
                                                    <div className='form-input-box position-relative'>
                                                        <span className='left-icons sembol text-black border-0'>₦</span>
                                                        <Form.Control type="text" placeholder="---"  aria-label="Enter Group name here"  />
                                                        <span className="right-icons button bg-transparent text-muted opacity-50">/Hour</span>
                                                    </div>
                                                </div>
                                            </div>
                                            
                                        </div>
                                        <div className='col-md-6'>
                                            <div className='d-flex justify-content-between gap-2'>
                                                <div className='left'>
                                                    <Form.Label >Daily Rent</Form.Label>
                                                    <div className='swithc-toggle'>
                                                        <div className="form-check form-switch">
                                                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='right'>
                                                    <div className='form-input-box position-relative'>
                                                        <span className='left-icons sembol text-black border-0'>₦</span>
                                                        <Form.Control type="text" placeholder="---"  aria-label="Enter Group name here"  />
                                                        <span className="right-icons button bg-transparent text-muted opacity-50">/Day</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='col-md-12 mt-2'>
                                            <div className='d-flex justify-content-between gap-2'>
                                                <div className='left'>
                                                    <Form.Label >Monthly Rent</Form.Label>
                                                    <div className='swithc-toggle'>
                                                        <div className="form-check form-switch">
                                                        <input className="form-check-input" type="checkbox" id="flexSwitchCheckDefault" />
                                                        </div>
                                                    </div>
                                                </div>
                                                <div className='right'>
                                                    <div className='form-input-box position-relative'>
                                                        <span className='left-icons sembol text-black border-0'>₦</span>
                                                        <Form.Control type="text" placeholder="---"  aria-label="Enter Group name here"  />
                                                        <span className="right-icons button bg-transparent text-muted opacity-50">/Month</span>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    
                                    
                                </div>
                            </div> 

                        </div>
                    </div>
                    <div className='col-lg-6 col-md-6 mb-0'>
                        <div className='row'>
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