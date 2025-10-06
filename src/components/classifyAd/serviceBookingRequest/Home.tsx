"use client";
import React, { useRef, useState } from 'react'
import GetAppsDownload from '../GetAppsDownload'
import SearchBar from './SearchBar'
import Link from 'next/link'
import { Form } from 'react-bootstrap'
import { DateRangePicker, DatePicker } from "rsuite";
import "rsuite/dist/rsuite.min.css";

const Home = () => {
  const [time1, setTime1] = useState<Date | null>(null);

  const timePickerRef = useRef<HTMLDivElement>(null);
  const rangePickerRef = useRef<HTMLDivElement>(null);
    return (
        <div className='wrapper-main '>
            <div className='container bg-gray px-0 min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='gradient-1 px-40'>
                        <SearchBar />
                    </div>
                    <div className='banner-slider emergency-booking-sec position-relative bg-gray px-40 pt-4 pb-4'>
                        <div className='row'>
                            <div className='col-md-6'>
                                <Form.Label className="d-block">Location</Form.Label>
                                <div className='box-card p-12'>
                                    <div className='about-text'>
                                        <div className='location-map'>
                                            <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14716.571912243953!2d75.86775039999999!3d22.7600746!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!4m3!3e6!4m0!4m0!5e0!3m2!1sen!2sin!4v1752494780029!5m2!1sen!2sin" width="600" height="265"></iframe>
                                        </div>
                                        <div className='location-text'> 
                                            <div className="search-box d-flex align-items-center gap-3 ">
                                                <div className='searchbar w-100'>
                                                    <div className="position-relative">
                                                        <button className="icon-button icon-search position-absolute start-0">
                                                            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.58268 17.4998C13.9549 17.4998 17.4993 13.9554 17.4993 9.58317C17.4993 5.21092 13.9549 1.6665 9.58268 1.6665C5.21043 1.6665 1.66602 5.21092 1.66602 9.58317C1.66602 13.9554 5.21043 17.4998 9.58268 17.4998Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M18.3327 18.3332L16.666 16.6665" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                        </button>
                                                        <input type="email" className="form-control ps-5" placeholder="Search Location" />
                                                        
                                                        <div className="position-absolute detect-sec">
                                                            <button className="icon-button icon-micro">
                                                                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M9.375 2.525V1.25H10.625V2.525C12.3924 2.67255 14.0502 3.44164 15.3043 4.6957C16.5584 5.94975 17.3274 7.60764 17.475 9.375H18.75V10.625H17.475C17.3274 12.3924 16.5584 14.0502 15.3043 15.3043C14.0502 16.5584 12.3924 17.3274 10.625 17.475V18.75H9.375V17.475C7.60764 17.3274 5.94975 16.5584 4.6957 15.3043C3.44164 14.0502 2.67255 12.3924 2.525 10.625H1.25V9.375H2.525C2.67255 7.60764 3.44164 5.94975 4.6957 4.6957C5.94975 3.44164 7.60764 2.67255 9.375 2.525ZM9.375 3.78125C7.94051 3.92541 6.59996 4.56106 5.58051 5.58051C4.56106 6.59996 3.92541 7.94051 3.78125 9.375H5V10.625H3.78125C3.92541 12.0595 4.56106 13.4 5.58051 14.4195C6.59996 15.4389 7.94051 16.0746 9.375 16.2188V15H10.625V16.2188C12.0595 16.0746 13.4 15.4389 14.4195 14.4195C15.4389 13.4 16.0746 12.0595 16.2188 10.625H15V9.375H16.2188C16.0746 7.94051 15.4389 6.59996 14.4195 5.58051C13.4 4.56106 12.0595 3.92541 10.625 3.78125V5H9.375V3.78125Z" fill="#B0B0B0"/><path d="M7.5 10C7.5 9.33696 7.76339 8.70107 8.23223 8.23223C8.70107 7.76339 9.33696 7.5 10 7.5C10.663 7.5 11.2989 7.76339 11.7678 8.23223C12.2366 8.70107 12.5 9.33696 12.5 10C12.5 10.663 12.2366 11.2989 11.7678 11.7678C11.2989 12.2366 10.663 12.5 10 12.5C9.33696 12.5 8.70107 12.2366 8.23223 11.7678C7.76339 11.2989 7.5 10.663 7.5 10Z" fill="#B0B0B0"/></svg>
                                                                <span>Detect</span>
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>

                                    </div>
                                </div>
                            </div>
                            
                            <div className='col-md-6 mt-md-0 mt-4'>
                                <div className="d-flex align-items-end gap-3 flex-md-nowrap flex-wrap justify-content-between mb-3">
                                    <div ref={rangePickerRef} style={{ display: "block" }} className=" time-date-picker-bg w-100">
                                        <Form.Label className="d-block">Start Time</Form.Label>
                                        <DatePicker placeholder="Select Date" className=" date-time-picker"/>
                                    </div>
                                    <div className="form-group time-date-picker-bg w-100 " ref={timePickerRef}>
                                        <DatePicker className="w-100 date-time-picker " format="HH:mm:ss" value={time1} placeholder="-- : -- --" allowClear={false} showHour showMinute showSecond onChange={(value) => setTime1(value)} shouldDisableHour={(hour) => hour < 8 || hour > 18} shouldDisableMinute={(minute) => minute % 15 !== 0} shouldDisableSecond={(second) => second % 30 !== 0}/>
                                    </div>
                                </div>

                                 <Form>
                                    <Form.Group className="mb-3" controlId="exampleForm.ControlTextarea1">
                                        <Form.Label className="d-block">Description</Form.Label>
                                        <Form.Control as="textarea" rows={9} placeholder='Description'/>
                                    </Form.Group>
                                </Form>
                            </div>
                            <div className='col-md-12 mt-4'>
                                <div className='d-flex align-items-center justify-content-md-end justify-content-center gap-2'>
                                    <Link href="" className='btn btn-primary bg-white text-black border-white'>Cancel</Link>
                                    <Link href="" className='btn btn-primary'>Confirm Booking</Link>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                </div>
            </div>
        </div>
    )
}

export default Home
