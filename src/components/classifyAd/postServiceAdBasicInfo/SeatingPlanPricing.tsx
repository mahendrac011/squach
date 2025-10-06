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
                            <div className="col-md-12">
                                <div className="form-group mb-24">
                                <Form.Label>Mark Availability</Form.Label>
                                <ul className="list-discount-days d-flex align-items-center gap-1 justify-content-between list-unstyled p-0 m-0">
                                    <li><span>Sun</span></li>
                                    <li><span className="active-day">Mon</span></li>
                                    <li><span>Tue</span></li>
                                    <li><span className="active-day">Wed</span></li>
                                    <li><span>Thu</span></li>
                                    <li><span className="active-day">Fri</span></li>
                                    <li><span>Sat</span></li>
                                </ul>
                                </div>
                            </div>
                            
                            <div className="col-md-6">
                                <div className="d-flex align-items-end gap-3 justify-content-between w-100 mb-24">
                                    <div
                                    className="form-group time-date-picker-bg w-100"
                                    ref={timePickerRef}
                                    >
                                    <Form.Label className="d-block">Contac Hours</Form.Label>
                                    <DatePicker
                                        className="w-100 date-time-picker "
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
                            </div>

                            <div className="col-md-6">
                                <div className="d-flex align-items-end gap-3 justify-content-between mb-24 space-manage">
                                    <div
                                    className="form-group time-date-picker-bg w-100"
                                    ref={timePickerRef}
                                    >
                                    <Form.Label className="d-block"></Form.Label>
                                    <DatePicker
                                        className="w-100 date-time-picker "
                                        format="HH:mm:ss"
                                        value={time2}
                                        placeholder="-- : -- --"
                                        allowClear={false}
                                        showHour
                                        showMinute
                                        showSecond
                                        onChange={(value) => setTime2(value)}
                                        shouldDisableHour={(hour) => hour < 8 || hour > 18}
                                        shouldDisableMinute={(minute) => minute % 15 !== 0}
                                        shouldDisableSecond={(second) => second % 30 !== 0}
                                    />
                                    </div>
                                </div>
                            </div>
                                                        
                            <div className='col-md-12'>
                                <div className="form-group mb-24 position-relative">
                                    <Form.Label className='d-flex gap-1'>Price/Rate </Form.Label>
                                    <div className='form-input-box position-relative'>
                                        <span className='left-icons sembol'>₦</span>
                                        <Form.Control type="text" placeholder=""  aria-label="Enter Group name here" />
                                        <span className='right-icons button'>per Hour</span>
                                    </div>
                                    <span className='error-massage-box'>“Most providers in Lagos charge ₦8,000 – ₦12,000/hr”</span>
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