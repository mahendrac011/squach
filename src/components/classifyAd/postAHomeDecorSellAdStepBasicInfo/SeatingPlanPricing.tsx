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
                             {/* <div className='col-md-12'>
                                <div className="form-group mb-24 position-relative">
                                    <Form.Label className='d-flex gap-1'>Mileage</Form.Label>
                                    <div className='form-input-box position-relative'>
                                        <Form.Control className='kmpl' type="text" placeholder="Enter value"  aria-label="Enter Group name here" />
                                        <span className='right-icons button'>Kmpl</span>
                                    </div>
                                </div>
                            </div>  */}

                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Dimension / Size</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>-- Select Value --</option>
                                        <option value="1">M</option>
                                        <option value="2">S</option>
                                    </Form.Select>
                                </div>
                            </div>  

                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Condition</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>-- Select Value --</option>
                                        <option value="1">Automatic</option>
                                        <option value="2">Manual</option>
                                    </Form.Select>
                                </div>
                            </div> 

                             <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Delivery</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>-- Select Value --</option>
                                        <option value="1">No</option>
                                        <option value="2">Yes</option>
                                        <option value="3">Available at extra cost</option>
                                    </Form.Select>
                                </div>
                            </div> 

                             <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Assembly</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>-- Select Value --</option>
                                        <option value="1">No, ready to use</option>
                                        <option value="2">Yes, assembly required</option>
                                        <option value="3">Assembly available</option>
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
                                <div className="form-group mb-24 position-relative">
                                    <Form.Label className='d-flex gap-1'>Price </Form.Label>
                                    <div className='form-input-box position-relative'>
                                        <span className='left-icons sembol'>₦</span>
                                        <Form.Control type="text" placeholder=""  aria-label="Enter Group name here" className='pr-14' />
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