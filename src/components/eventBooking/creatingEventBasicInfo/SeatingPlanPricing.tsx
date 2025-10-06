import Link from 'next/link'
import React, { useRef, useState } from 'react'
import '../../../app/flags.css'
import { Dropdown, Form } from 'react-bootstrap'
import LanguageSwitcherCountryName from '@/app/LanguageSwitcherCountryName'


const SeatingPlanPricing = () => {
  return (
    <div className='basic-info-sec form-box-sec bg-gray pt-4'>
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
                                                <h6>Sitting Spaces</h6>
                                                <span>(multiple spaces with seats to choose from)</span>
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

                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label className='d-flex gap-1'>Venue Name </Form.Label>
                                    <Form.Control type="text" placeholder="Enter Group name here"  aria-label="Arcca" />
                                </div>
                            </div> 

                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Venue Type</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>Odditorium/Theater</option>
                                        <option value="1">Odditorium/Theater 1</option>
                                        <option value="2">Odditorium/Theater 2</option>
                                    </Form.Select>
                                </div>
                            </div> 

                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label className='d-flex gap-1'>Enter Full Address <span><svg width="13" height="14" viewBox="0 0 13 14" fill="none" xmlns="http://www.w3.org/2000/svg"><path opacity="0.4" d="M6.50065 12.4173C9.49219 12.4173 11.9173 9.99219 11.9173 7.00065C11.9173 4.00911 9.49219 1.58398 6.50065 1.58398C3.50911 1.58398 1.08398 4.00911 1.08398 7.00065C1.08398 9.99219 3.50911 12.4173 6.50065 12.4173Z" fill="#B0B0B0"/><path d="M6.5 7.94857C6.72208 7.94857 6.90625 7.7644 6.90625 7.54232V4.83398C6.90625 4.6119 6.72208 4.42773 6.5 4.42773C6.27792 4.42773 6.09375 4.6119 6.09375 4.83398V7.54232C6.09375 7.7644 6.27792 7.94857 6.5 7.94857Z" fill="#B0B0B0"/><path d="M6.99898 8.96008C6.9719 8.89508 6.93398 8.83549 6.88523 8.78133C6.83107 8.73258 6.77148 8.69466 6.70648 8.66758C6.57648 8.61341 6.42482 8.61341 6.29482 8.66758C6.22982 8.69466 6.17023 8.73258 6.11607 8.78133C6.06732 8.83549 6.0294 8.89508 6.00232 8.96008C5.97523 9.02508 5.95898 9.09549 5.95898 9.16591C5.95898 9.23633 5.97523 9.30674 6.00232 9.37174C6.0294 9.44216 6.06732 9.49633 6.11607 9.55049C6.17023 9.59924 6.22982 9.63716 6.29482 9.66424C6.35982 9.69133 6.43023 9.70758 6.50065 9.70758C6.57107 9.70758 6.64148 9.69133 6.70648 9.66424C6.77148 9.63716 6.83107 9.59924 6.88523 9.55049C6.93398 9.49633 6.9719 9.44216 6.99898 9.37174C7.02607 9.30674 7.04232 9.23633 7.04232 9.16591C7.04232 9.09549 7.02607 9.02508 6.99898 8.96008Z" fill="#B0B0B0"/></svg></span></Form.Label>
                                    <Form.Control as="textarea" placeholder="Write Description here..." className="height-box-min"/>
                                </div>
                            </div>

                        </div>
                    </div>

                    <div className='col-lg-8 col-md-7 mb-0'>
                        <div className='row'>
                            <div className='col-md-6'>
                                <div className='position-relative location-lung-box'>
                                    <div className="form-group mb-24">
                                        <Form.Label >Country</Form.Label>
                                        <LanguageSwitcherCountryName  paramKey="lang1"/>
                                    </div>
                                </div>
                            </div>
                            <div className='col-md-6'>
                                <div className="form-group mb-24">
                                    <Form.Label >City</Form.Label>
                                    <Form.Select aria-label="Default select example">
                                        <option>Arcca</option>
                                        <option value="1">Arcca1</option>
                                        <option value="2">Arcca2</option>
                                    </Form.Select>
                                </div>
                            </div> 

                            <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    <Form.Label >Create Floor Plan</Form.Label>
                                    <div className='floor-plan-box d-flex gap-2 mb-2'>
                                        <div className='form-left-box p-16 box-card'>
                                            <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap'>
                                                <div className='floor-box-left'>
                                                    <h2>Ground Floor</h2>
                                                    <h3>Floor 1</h3>
                                                </div>
                                                <div className='floor-box-right'>
                                                    <ul className='d-flex gap-2 list-unstyled'>
                                                        <li className='text-center'>12<span className='d-block'>Total Rows</span></li>
                                                        <li className='text-center'>350<span className='d-block'>Total Seats</span></li>
                                                        <li className='text-center'>4<span className='d-block'>Sections</span></li>
                                                    </ul>
                                                </div>
                                            </div>
                                            <div className='bottom-body-box'>
                                                <div className='list-floor d-flex align-items-center gap-2 justify-content-between'>
                                                    <p className='m-0 p-0'>classic</p>
                                                    <ul className='d-flex align-items-center gap-2 p-0 m-0 list-unstyled'>
                                                        <li>4 Rows</li>
                                                        <li>60 Seats</li>
                                                        <li>$140</li>
                                                    </ul>
                                                </div>
                                                <div className='list-floor d-flex align-items-center gap-2 justify-content-between'>
                                                    <p className='m-0 p-0'>Executive</p>
                                                    <ul className='d-flex align-items-center gap-2 p-0 m-0 list-unstyled'>
                                                        <li>2 Rows</li>
                                                        <li>30 Seats</li>
                                                        <li>$190</li>
                                                    </ul>
                                                </div>
                                                <div className='list-floor d-flex align-items-center gap-2 justify-content-between'>
                                                    <p className='m-0 p-0'>Premium</p>
                                                    <ul className='d-flex align-items-center gap-2 p-0 m-0 list-unstyled'>
                                                        <li>2 Rows</li>
                                                        <li>30 Seats</li>
                                                        <li>$220</li>
                                                    </ul>
                                                </div>
                                                <div className='list-floor d-flex align-items-center gap-2 justify-content-between'>
                                                    <p className='m-0 p-0'>Front Seats</p>
                                                    <ul className='d-flex align-items-center gap-2 p-0 m-0 list-unstyled'>
                                                        <li>2 Rows</li>
                                                        <li>30 Seats</li>
                                                        <li>$120</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='right-box-delete position-relative d-flex flex-column'>
                                            <Link href="" className='delete-box'>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.25 4.5H16.5V3.75C16.5 3.15326 16.2629 2.58097 15.841 2.15901C15.419 1.73705 14.8467 1.5 14.25 1.5H9.75C9.15326 1.5 8.58097 1.73705 8.15901 2.15901C7.73705 2.58097 7.5 3.15326 7.5 3.75V4.5H3.75C3.55109 4.5 3.36032 4.57902 3.21967 4.71967C3.07902 4.86032 3 5.05109 3 5.25C3 5.44891 3.07902 5.63968 3.21967 5.78033C3.36032 5.92098 3.55109 6 3.75 6H4.5V19.5C4.5 19.8978 4.65804 20.2794 4.93934 20.5607C5.22064 20.842 5.60218 21 6 21H18C18.3978 21 18.7794 20.842 19.0607 20.5607C19.342 20.2794 19.5 19.8978 19.5 19.5V6H20.25C20.4489 6 20.6397 5.92098 20.7803 5.78033C20.921 5.63968 21 5.44891 21 5.25C21 5.05109 20.921 4.86032 20.7803 4.71967C20.6397 4.57902 20.4489 4.5 20.25 4.5ZM9 3.75C9 3.55109 9.07902 3.36032 9.21967 3.21967C9.36032 3.07902 9.55109 3 9.75 3H14.25C14.4489 3 14.6397 3.07902 14.7803 3.21967C14.921 3.36032 15 3.55109 15 3.75V4.5H9V3.75ZM18 19.5H6V6H18V19.5ZM10.5 9.75V15.75C10.5 15.9489 10.421 16.1397 10.2803 16.2803C10.1397 16.421 9.94891 16.5 9.75 16.5C9.55109 16.5 9.36032 16.421 9.21967 16.2803C9.07902 16.1397 9 15.9489 9 15.75V9.75C9 9.55109 9.07902 9.36032 9.21967 9.21967C9.36032 9.07902 9.55109 9 9.75 9C9.94891 9 10.1397 9.07902 10.2803 9.21967C10.421 9.36032 10.5 9.55109 10.5 9.75ZM15 9.75V15.75C15 15.9489 14.921 16.1397 14.7803 16.2803C14.6397 16.421 14.4489 16.5 14.25 16.5C14.0511 16.5 13.8603 16.421 13.7197 16.2803C13.579 16.1397 13.5 15.9489 13.5 15.75V9.75C13.5 9.55109 13.579 9.36032 13.7197 9.21967C13.8603 9.07902 14.0511 9 14.25 9C14.4489 9 14.6397 9.07902 14.7803 9.21967C14.921 9.36032 15 9.55109 15 9.75Z" fill="#E03C22"/></svg>
                                            </Link>
                                            <Link href="" className='drag-box'>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.125 5.625C10.125 5.92167 10.037 6.21168 9.87221 6.45836C9.70738 6.70503 9.47312 6.89729 9.19903 7.01082C8.92494 7.12435 8.62334 7.15406 8.33237 7.09618C8.04139 7.0383 7.77412 6.89544 7.56434 6.68566C7.35456 6.47588 7.2117 6.20861 7.15382 5.91764C7.09594 5.62666 7.12565 5.32506 7.23918 5.05098C7.35271 4.77689 7.54497 4.54262 7.79165 4.3778C8.03832 4.21297 8.32833 4.125 8.625 4.125C9.02283 4.125 9.40436 4.28304 9.68566 4.56434C9.96697 4.84565 10.125 5.22718 10.125 5.625ZM15.375 7.125C15.6717 7.125 15.9617 7.03703 16.2084 6.87221C16.455 6.70738 16.6473 6.47311 16.7608 6.19903C16.8744 5.92494 16.9041 5.62334 16.8462 5.33237C16.7883 5.04139 16.6454 4.77412 16.4357 4.56434C16.2259 4.35456 15.9586 4.2117 15.6676 4.15382C15.3767 4.09594 15.0751 4.12565 14.801 4.23918C14.5269 4.35271 14.2926 4.54497 14.1278 4.79165C13.963 5.03832 13.875 5.32833 13.875 5.625C13.875 6.02283 14.033 6.40436 14.3143 6.68566C14.5956 6.96697 14.9772 7.125 15.375 7.125ZM8.625 10.5C8.32833 10.5 8.03832 10.588 7.79165 10.7528C7.54497 10.9176 7.35271 11.1519 7.23918 11.426C7.12565 11.7001 7.09594 12.0017 7.15382 12.2926C7.2117 12.5836 7.35456 12.8509 7.56434 13.0607C7.77412 13.2704 8.04139 13.4133 8.33237 13.4712C8.62334 13.5291 8.92494 13.4994 9.19903 13.3858C9.47312 13.2723 9.70738 13.08 9.87221 12.8334C10.037 12.5867 10.125 12.2967 10.125 12C10.125 11.6022 9.96697 11.2206 9.68566 10.9393C9.40436 10.658 9.02283 10.5 8.625 10.5ZM15.375 10.5C15.0783 10.5 14.7883 10.588 14.5416 10.7528C14.295 10.9176 14.1027 11.1519 13.9892 11.426C13.8757 11.7001 13.8459 12.0017 13.9038 12.2926C13.9617 12.5836 14.1046 12.8509 14.3143 13.0607C14.5241 13.2704 14.7914 13.4133 15.0824 13.4712C15.3733 13.5291 15.6749 13.4994 15.949 13.3858C16.2231 13.2723 16.4574 13.08 16.6222 12.8334C16.787 12.5867 16.875 12.2967 16.875 12C16.875 11.6022 16.717 11.2206 16.4357 10.9393C16.1544 10.658 15.7728 10.5 15.375 10.5ZM8.625 16.875C8.32833 16.875 8.03832 16.963 7.79165 17.1278C7.54497 17.2926 7.35271 17.5269 7.23918 17.801C7.12565 18.0751 7.09594 18.3767 7.15382 18.6676C7.2117 18.9586 7.35456 19.2259 7.56434 19.4357C7.77412 19.6454 8.04139 19.7883 8.33237 19.8462C8.62334 19.9041 8.92494 19.8744 9.19903 19.7608C9.47312 19.6473 9.70738 19.455 9.87221 19.2084C10.037 18.9617 10.125 18.6717 10.125 18.375C10.125 17.9772 9.96697 17.5956 9.68566 17.3143C9.40436 17.033 9.02283 16.875 8.625 16.875ZM15.375 16.875C15.0783 16.875 14.7883 16.963 14.5416 17.1278C14.295 17.2926 14.1027 17.5269 13.9892 17.801C13.8757 18.0751 13.8459 18.3767 13.9038 18.6676C13.9617 18.9586 14.1046 19.2259 14.3143 19.4357C14.5241 19.6454 14.7914 19.7883 15.0824 19.8462C15.3733 19.9041 15.6749 19.8744 15.949 19.7608C16.2231 19.6473 16.4574 19.455 16.6222 19.2084C16.787 18.9617 16.875 18.6717 16.875 18.375C16.875 17.9772 16.717 17.5956 16.4357 17.3143C16.1544 17.033 15.7728 16.875 15.375 16.875Z" fill="#6D6D6D"/></svg>
                                            </Link>
                                        </div>
                                    </div>
                                    
                                    <div className='floor-plan-box d-flex gap-2 mb-2'>
                                        <div className='form-left-box p-16 box-card'>
                                            <div className='top-head-box d-flex align-items-center gap-2 justify-content-between  flex-md-nowrap flex-wrap'>
                                                <div className='floor-box-left'>
                                                    <h2>Balcony</h2>
                                                    <h3>Floor 2</h3>
                                                </div>
                                                <div className='floor-box-right'>
                                                    <ul className='d-flex gap-2 list-unstyled'>
                                                        <li className='text-center'>4<span className='d-block'>Total Rows</span></li>
                                                        <li className='text-center'>30<span className='d-block'>Total Seats</span></li>
                                                        <li className='text-center'>2<span className='d-block'>Sections</span></li>
                                                    </ul>
                                                </div>
                                            </div>
                                            <div className='bottom-body-box'>
                                                <div className='list-floor d-flex align-items-center gap-2 justify-content-between'>
                                                    <p className='m-0 p-0'>Vip Box</p>
                                                    <ul className='d-flex align-items-center gap-2 p-0 m-0 list-unstyled'>
                                                        <li>2 Rows</li>
                                                        <li>18 Seats</li>
                                                        <li>$240</li>
                                                    </ul>
                                                </div>
                                                <div className='list-floor d-flex align-items-center gap-2 justify-content-between'>
                                                    <p className='m-0 p-0'>VVip Box</p>
                                                    <ul className='d-flex align-items-center gap-2 p-0 m-0 list-unstyled'>
                                                        <li>2 Rows</li>
                                                        <li>12 Seats</li>
                                                        <li>$320</li>
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                        <div className='right-box-delete position-relative d-flex flex-column'>
                                            <Link href="" className='delete-box'>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.25 4.5H16.5V3.75C16.5 3.15326 16.2629 2.58097 15.841 2.15901C15.419 1.73705 14.8467 1.5 14.25 1.5H9.75C9.15326 1.5 8.58097 1.73705 8.15901 2.15901C7.73705 2.58097 7.5 3.15326 7.5 3.75V4.5H3.75C3.55109 4.5 3.36032 4.57902 3.21967 4.71967C3.07902 4.86032 3 5.05109 3 5.25C3 5.44891 3.07902 5.63968 3.21967 5.78033C3.36032 5.92098 3.55109 6 3.75 6H4.5V19.5C4.5 19.8978 4.65804 20.2794 4.93934 20.5607C5.22064 20.842 5.60218 21 6 21H18C18.3978 21 18.7794 20.842 19.0607 20.5607C19.342 20.2794 19.5 19.8978 19.5 19.5V6H20.25C20.4489 6 20.6397 5.92098 20.7803 5.78033C20.921 5.63968 21 5.44891 21 5.25C21 5.05109 20.921 4.86032 20.7803 4.71967C20.6397 4.57902 20.4489 4.5 20.25 4.5ZM9 3.75C9 3.55109 9.07902 3.36032 9.21967 3.21967C9.36032 3.07902 9.55109 3 9.75 3H14.25C14.4489 3 14.6397 3.07902 14.7803 3.21967C14.921 3.36032 15 3.55109 15 3.75V4.5H9V3.75ZM18 19.5H6V6H18V19.5ZM10.5 9.75V15.75C10.5 15.9489 10.421 16.1397 10.2803 16.2803C10.1397 16.421 9.94891 16.5 9.75 16.5C9.55109 16.5 9.36032 16.421 9.21967 16.2803C9.07902 16.1397 9 15.9489 9 15.75V9.75C9 9.55109 9.07902 9.36032 9.21967 9.21967C9.36032 9.07902 9.55109 9 9.75 9C9.94891 9 10.1397 9.07902 10.2803 9.21967C10.421 9.36032 10.5 9.55109 10.5 9.75ZM15 9.75V15.75C15 15.9489 14.921 16.1397 14.7803 16.2803C14.6397 16.421 14.4489 16.5 14.25 16.5C14.0511 16.5 13.8603 16.421 13.7197 16.2803C13.579 16.1397 13.5 15.9489 13.5 15.75V9.75C13.5 9.55109 13.579 9.36032 13.7197 9.21967C13.8603 9.07902 14.0511 9 14.25 9C14.4489 9 14.6397 9.07902 14.7803 9.21967C14.921 9.36032 15 9.55109 15 9.75Z" fill="#E03C22"/></svg>
                                            </Link>
                                            <Link href="" className='drag-box'>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.125 5.625C10.125 5.92167 10.037 6.21168 9.87221 6.45836C9.70738 6.70503 9.47312 6.89729 9.19903 7.01082C8.92494 7.12435 8.62334 7.15406 8.33237 7.09618C8.04139 7.0383 7.77412 6.89544 7.56434 6.68566C7.35456 6.47588 7.2117 6.20861 7.15382 5.91764C7.09594 5.62666 7.12565 5.32506 7.23918 5.05098C7.35271 4.77689 7.54497 4.54262 7.79165 4.3778C8.03832 4.21297 8.32833 4.125 8.625 4.125C9.02283 4.125 9.40436 4.28304 9.68566 4.56434C9.96697 4.84565 10.125 5.22718 10.125 5.625ZM15.375 7.125C15.6717 7.125 15.9617 7.03703 16.2084 6.87221C16.455 6.70738 16.6473 6.47311 16.7608 6.19903C16.8744 5.92494 16.9041 5.62334 16.8462 5.33237C16.7883 5.04139 16.6454 4.77412 16.4357 4.56434C16.2259 4.35456 15.9586 4.2117 15.6676 4.15382C15.3767 4.09594 15.0751 4.12565 14.801 4.23918C14.5269 4.35271 14.2926 4.54497 14.1278 4.79165C13.963 5.03832 13.875 5.32833 13.875 5.625C13.875 6.02283 14.033 6.40436 14.3143 6.68566C14.5956 6.96697 14.9772 7.125 15.375 7.125ZM8.625 10.5C8.32833 10.5 8.03832 10.588 7.79165 10.7528C7.54497 10.9176 7.35271 11.1519 7.23918 11.426C7.12565 11.7001 7.09594 12.0017 7.15382 12.2926C7.2117 12.5836 7.35456 12.8509 7.56434 13.0607C7.77412 13.2704 8.04139 13.4133 8.33237 13.4712C8.62334 13.5291 8.92494 13.4994 9.19903 13.3858C9.47312 13.2723 9.70738 13.08 9.87221 12.8334C10.037 12.5867 10.125 12.2967 10.125 12C10.125 11.6022 9.96697 11.2206 9.68566 10.9393C9.40436 10.658 9.02283 10.5 8.625 10.5ZM15.375 10.5C15.0783 10.5 14.7883 10.588 14.5416 10.7528C14.295 10.9176 14.1027 11.1519 13.9892 11.426C13.8757 11.7001 13.8459 12.0017 13.9038 12.2926C13.9617 12.5836 14.1046 12.8509 14.3143 13.0607C14.5241 13.2704 14.7914 13.4133 15.0824 13.4712C15.3733 13.5291 15.6749 13.4994 15.949 13.3858C16.2231 13.2723 16.4574 13.08 16.6222 12.8334C16.787 12.5867 16.875 12.2967 16.875 12C16.875 11.6022 16.717 11.2206 16.4357 10.9393C16.1544 10.658 15.7728 10.5 15.375 10.5ZM8.625 16.875C8.32833 16.875 8.03832 16.963 7.79165 17.1278C7.54497 17.2926 7.35271 17.5269 7.23918 17.801C7.12565 18.0751 7.09594 18.3767 7.15382 18.6676C7.2117 18.9586 7.35456 19.2259 7.56434 19.4357C7.77412 19.6454 8.04139 19.7883 8.33237 19.8462C8.62334 19.9041 8.92494 19.8744 9.19903 19.7608C9.47312 19.6473 9.70738 19.455 9.87221 19.2084C10.037 18.9617 10.125 18.6717 10.125 18.375C10.125 17.9772 9.96697 17.5956 9.68566 17.3143C9.40436 17.033 9.02283 16.875 8.625 16.875ZM15.375 16.875C15.0783 16.875 14.7883 16.963 14.5416 17.1278C14.295 17.2926 14.1027 17.5269 13.9892 17.801C13.8757 18.0751 13.8459 18.3767 13.9038 18.6676C13.9617 18.9586 14.1046 19.2259 14.3143 19.4357C14.5241 19.6454 14.7914 19.7883 15.0824 19.8462C15.3733 19.9041 15.6749 19.8744 15.949 19.7608C16.2231 19.6473 16.4574 19.455 16.6222 19.2084C16.787 18.9617 16.875 18.6717 16.875 18.375C16.875 17.9772 16.717 17.5956 16.4357 17.3143C16.1544 17.033 15.7728 16.875 15.375 16.875Z" fill="#6D6D6D"/></svg>
                                            </Link>
                                        </div>
                                    </div>

                                    <Link href="" className='btn btn-more-floor'>+ Add More Floor</Link>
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

export default SeatingPlanPricing