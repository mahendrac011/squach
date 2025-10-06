"use client";
import Link from 'next/link'
import React, { useState } from 'react'
import Image from "next/image";
import { Button } from 'react-bootstrap'
import { Dropdown } from "react-bootstrap";
import { DatePicker } from "rsuite";
import "rsuite/dist/rsuite.min.css";
import EventsRecommended01 from '../../../../public/images/events-recommended-01.png'

const DonationTracking = () => {
  const [fromDate, setFromDate] = useState(null);
  const [toDate, setToDate] = useState(null);

  return (
    <>
      <div className='box-card address-box mt-md-0 mt-4 p-16 details-electronic-sec p-3'>
        <div className='events-booking-sec'>
          <div className='settlement-alert-sec'>
            <div className="heading-head d-flex justify-content-between  align-items-center gap-2 border-bottom pb-2 mb-4">
              <h2 className="mb-0">Donation Tracking (20)</h2>
            </div>
            <div className='center-box-settlement-box py-4 pb-3'>
              <div className='d-flex justify-content-between align-items-center mb-24'>
                 <div className='calendar-box'>
                   <div className="d-flex gap-3">
                    {/* From Date */}
                    <div style={{ flex: 1 }}>
                      <label className="mb-1 d-block">From</label>
                      <DatePicker
                        format="dd / MM / yyyy"
                        value={fromDate}
                        onChange={setFromDate}
                        placeholder="DD / MM / YYYY"
                        className="date-time-picker"
                        appearance="subtle"
                        placement="bottomStart"  // ✅ Forces calendar to open below
                        oneTap
                      />
                    </div>

                    {/* To Date */}
                    <div style={{ flex: 1 }}>
                      <label className="mb-1 d-block">To</label>
                      <DatePicker
                        format="dd / MM / yyyy"
                        value={toDate}
                        onChange={setToDate}
                        placeholder="DD / MM / YYYY"
                        className="date-time-picker"
                        appearance="subtle"
                        placement="bottomStart"  // ✅ Forces calendar to open below
                        oneTap
                      />
                    </div>
                  </div>
                 </div>
                 <div className='drop-filter-box position-relative'>
                    <div className="location">
                      <Dropdown align={'end'}>
                          <Dropdown.Toggle variant="light" className=' bg-transparent remove-icons'>
                          <span className="d-flex align-items-center gap-2">
                              <span className="m-0">Sort By</span>
                                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><mask id="path-1-inside-1_16773_41621" fill="white"><path d="M13.279 5.46727C13.1524 5.46727 13.0257 5.51393 12.9257 5.61393L8.57904 9.9606C8.25904 10.2806 7.73904 10.2806 7.41904 9.9606L3.07237 5.61393C2.87904 5.4206 2.55904 5.4206 2.3657 5.61393C2.17237 5.80727 2.17237 6.12726 2.3657 6.3206L6.71237 10.6673C7.41904 11.3739 8.57237 11.3739 9.2857 10.6673L13.6324 6.3206C13.8257 6.12726 13.8257 5.80727 13.6324 5.61393C13.5324 5.5206 13.4057 5.46727 13.279 5.46727Z"/></mask><path d="M13.279 5.46727C13.1524 5.46727 13.0257 5.51393 12.9257 5.61393L8.57904 9.9606C8.25904 10.2806 7.73904 10.2806 7.41904 9.9606L3.07237 5.61393C2.87904 5.4206 2.55904 5.4206 2.3657 5.61393C2.17237 5.80727 2.17237 6.12726 2.3657 6.3206L6.71237 10.6673C7.41904 11.3739 8.57237 11.3739 9.2857 10.6673L13.6324 6.3206C13.8257 6.12726 13.8257 5.80727 13.6324 5.61393C13.5324 5.5206 13.4057 5.46727 13.279 5.46727Z" fill="#292D32"/><path d="M12.9257 5.61393L12.2186 4.90683L12.9257 5.61393ZM8.57904 9.9606L9.28614 10.6677V10.6677L8.57904 9.9606ZM7.41904 9.9606L8.12614 9.25349L7.41904 9.9606ZM3.07237 5.61393L2.36526 6.32104H2.36526L3.07237 5.61393ZM2.3657 6.3206L3.07281 5.61349L2.3657 6.3206ZM6.71237 10.6673L6.00526 11.3744V11.3744L6.71237 10.6673ZM9.2857 10.6673L9.99282 11.3744L9.98948 11.3777L9.2857 10.6673ZM13.6324 6.3206L12.9253 5.61349L13.6324 6.3206ZM13.6324 5.61393L14.3147 4.88288L14.3273 4.89464L14.3395 4.90683L13.6324 5.61393ZM13.279 5.46727V6.46727C13.4033 6.46727 13.5354 6.41846 13.6328 6.32104L12.9257 5.61393L12.2186 4.90683C12.516 4.60941 12.9015 4.46727 13.279 4.46727V5.46727ZM12.9257 5.61393L13.6328 6.32104L9.28614 10.6677L8.57904 9.9606L7.87193 9.25349L12.2186 4.90683L12.9257 5.61393ZM8.57904 9.9606L9.28614 10.6677C8.57562 11.3782 7.42245 11.3782 6.71193 10.6677L7.41904 9.9606L8.12614 9.25349C8.05562 9.18297 7.94245 9.18297 7.87193 9.25349L8.57904 9.9606ZM7.41904 9.9606L6.71193 10.6677L2.36526 6.32104L3.07237 5.61393L3.77948 4.90683L8.12614 9.25349L7.41904 9.9606ZM3.07237 5.61393L2.36526 6.32104C2.56245 6.51823 2.87562 6.51823 3.07281 6.32104L2.3657 5.61393L1.6586 4.90683C2.24245 4.32297 3.19562 4.32297 3.77948 4.90683L3.07237 5.61393ZM2.3657 5.61393L3.07281 6.32104C3.27 6.12385 3.27 5.81068 3.07281 5.61349L2.3657 6.3206L1.6586 7.02771C1.07474 6.44385 1.07474 5.49068 1.6586 4.90683L2.3657 5.61393ZM2.3657 6.3206L3.07281 5.61349L7.41948 9.96016L6.71237 10.6673L6.00526 11.3744L1.6586 7.02771L2.3657 6.3206ZM6.71237 10.6673L7.41948 9.96016C7.7338 10.2745 8.2565 10.2792 8.58192 9.95685L9.2857 10.6673L9.98948 11.3777C8.88824 12.4686 7.10428 12.4734 6.00526 11.3744L6.71237 10.6673ZM9.2857 10.6673L8.5786 9.96016L12.9253 5.61349L13.6324 6.3206L14.3395 7.02771L9.99281 11.3744L9.2857 10.6673ZM13.6324 6.3206L12.9253 5.61349C12.7281 5.81068 12.7281 6.12385 12.9253 6.32104L13.6324 5.61393L14.3395 4.90683C14.9233 5.49068 14.9233 6.44385 14.3395 7.02771L13.6324 6.3206ZM13.6324 5.61393L12.9501 6.34499C13.0145 6.40512 13.1254 6.46727 13.279 6.46727V5.46727V4.46727C13.686 4.46727 14.0503 4.63608 14.3147 4.88288L13.6324 5.61393Z" fill="#292D32" mask="url(#path-1-inside-1_16773_41621)"/></svg>
                          </span>
                          </Dropdown.Toggle>
                          <Dropdown.Menu>
                              <Dropdown.Item href="#/action-1">Most Recent</Dropdown.Item>
                              <Dropdown.Item href="#/action-2">Oldest First</Dropdown.Item>
                              <Dropdown.Item href="#/action-3">Highest Rating</Dropdown.Item>
                              <Dropdown.Item href="#/action-3">Lowest Rating</Dropdown.Item>
                          </Dropdown.Menu>
                      </Dropdown>
                    </div>
                 </div>
              </div>
              <div className='row mb-4'>
                  <div className='col-xl-4 col-md-6'>
                    <div className='card card-volunteer p-3 rounded-4'>
                          <div className='box-card p-0'> 
                              <div className='event-hosts-details mb-3'>
                                  <div className="event-host-box d-flex align-items-center justify-content-between gap-2">
                                      <div className='left-img-box d-flex align-items-center gap-2'>
                                          <div className='img bg-white border p-1' style={{ width: '50px', height: '50px' }}>
                                              <Image src={EventsRecommended01} alt=""></Image>
                                          </div>
                                          <div className='text'>
                                              <h6>Esther Howard</h6>
                                              <h4>Abuja, Nigeria</h4>
                                          </div>
                                      </div>
                                      <div className="right-text-box txet-end">
                                          <ul className="d-flex align-items-center gap-2 p-0 m-0 list-unstyled">
                                              
                                              <li>
                                                  <Dropdown className="cust-dropdown-box">
                                                    <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent m-0 btn btn-border border-0 p-0 d-flex align-items-center">
                                                            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="32" height="32" rx="16" fill="white"/><path d="M17.9297 16.0004C17.9294 17.0614 17.0611 17.9291 16 17.9291C14.9394 17.9288 14.0715 17.0804 14.0713 16.0004C14.0713 14.9201 14.9392 14.0709 16 14.0707C17.0613 14.0707 17.9297 14.9391 17.9297 16.0004Z" fill="#652669" stroke="#652669" stroke-width="0.0941176"/><path d="M17.9297 21.6473C17.9294 22.7084 17.0611 23.576 16 23.576C14.9394 23.5758 14.0715 22.7274 14.0713 21.6473C14.0713 20.5671 14.9392 19.7179 16 19.7177C17.0613 19.7177 17.9297 20.5861 17.9297 21.6473Z" fill="#652669" stroke="#652669" stroke-width="0.0941176"/><path d="M17.9297 10.3533C17.9294 11.4143 17.0611 12.282 16 12.282C14.9394 12.2817 14.0715 11.4333 14.0713 10.3533C14.0713 9.27301 14.9392 8.42383 16 8.42358C17.0613 8.42358 17.9297 9.29199 17.9297 10.3533Z" fill="#652669" stroke="#652669" stroke-width="0.0941176"/></svg>
                                                    </Dropdown.Toggle>

                                                    <Dropdown.Menu align="end">

                                                        <Dropdown.Item href="#/action-1" className="d-flex align-items-center gap-2 py-2">
                                                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                          <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M3.41016 22C3.41016 18.13 7.26015 15 12.0002 15C12.9602 15 13.8902 15.13 14.7602 15.37" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M22 18C22 18.75 21.79 19.46 21.42 20.06C21.21 20.42 20.94 20.74 20.63 21C19.93 21.63 19.01 22 18 22C16.54 22 15.27 21.22 14.58 20.06C14.21 19.46 14 18.75 14 18C14 16.74 14.58 15.61 15.5 14.88C16.19 14.33 17.06 14 18 14C20.21 14 22 15.79 22 18Z" stroke="#262626" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M16.4395 17.9995L17.4294 18.9895L19.5594 17.0195" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          </svg>
                                                          <span>Assign</span>
                                                        </Dropdown.Item>
                                                        
                                                        <Dropdown.Item href="#/action-2" className="d-flex align-items-center gap-2 py-2">
                                                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                          <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M3.41016 22C3.41016 18.13 7.26015 15 12.0002 15C12.9602 15 13.8902 15.13 14.7602 15.37" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M22 18C22 18.32 21.96 18.63 21.88 18.93C21.79 19.33 21.63 19.72 21.42 20.06C20.73 21.22 19.46 22 18 22C16.97 22 16.04 21.61 15.34 20.97C15.04 20.71 14.78 20.4 14.58 20.06C14.21 19.46 14 18.75 14 18C14 16.92 14.43 15.93 15.13 15.21C15.86 14.46 16.88 14 18 14C19.18 14 20.25 14.51 20.97 15.33C21.61 16.04 22 16.98 22 18Z" stroke="#292D32" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M19.0299 16.9414L16.9199 19.0514" stroke="#292D32" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M16.9395 16.9609L19.0594 19.0709" stroke="#292D32" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                          </svg>
                                                          <span>Reject</span>
                                                        </Dropdown.Item>
                                                        
                                                        <Dropdown.Item href="#/action-3" className="d-flex align-items-center gap-2 red-color py-2">
                                                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M21 5.98047C17.67 5.65047 14.32 5.48047 10.98 5.48047C9 5.48047 7.02 5.58047 5.04 5.78047L3 5.98047" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                            <path d="M8.5 4.97L8.72 3.66C8.88 2.71 9 2 10.69 2H13.31C15 2 15.13 2.75 15.28 3.67L15.5 4.97" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                            <path d="M18.8504 9.14062L18.2004 19.2106C18.0904 20.7806 18.0004 22.0006 15.2104 22.0006H8.79039C6.00039 22.0006 5.91039 20.7806 5.80039 19.2106L5.15039 9.14062" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                            <path d="M10.3301 16.5H13.6601" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                            <path d="M9.5 12.5H14.5" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          </svg>
                                                          <span>Delete</span>
                                                        </Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                              </li>
                                          </ul>
                                      </div>
                                  </div>
                              </div>
                              <div className='d-flex align-items-center gap-1 justify-content-between'>
                                <div className='left'>
                                  <div className='details-electronic-sec'>
                                    <div className="specification-box border-0 p-0">
                                      <h5 className='d-flex mb-1'>Phone Number</h5>
                                      <h6 className='d-flex gap-2'>
                                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                          <path d="M14.6473 12.5156C14.6473 12.7556 14.594 13.0022 14.4807 13.2422C14.3673 13.4822 14.2207 13.7089 14.0273 13.9222C13.7007 14.2822 13.3407 14.5422 12.934 14.7089C12.534 14.8756 12.1007 14.9622 11.634 14.9622C10.954 14.9622 10.2273 14.8022 9.46065 14.4756C8.69398 14.1489 7.92732 13.7089 7.16732 13.1556C6.40065 12.5956 5.67398 11.9756 4.98065 11.2889C4.29398 10.5956 3.67398 9.86891 3.12065 9.10891C2.57398 8.34891 2.13398 7.58891 1.81398 6.83557C1.49398 6.07557 1.33398 5.34891 1.33398 4.65557C1.33398 4.20224 1.41398 3.76891 1.57398 3.36891C1.73398 2.96224 1.98732 2.58891 2.34065 2.25557C2.76732 1.83557 3.23398 1.62891 3.72732 1.62891C3.91398 1.62891 4.10065 1.66891 4.26732 1.74891C4.44065 1.82891 4.59398 1.94891 4.71398 2.12224L6.26065 4.30224C6.38065 4.46891 6.46732 4.62224 6.52732 4.76891C6.58732 4.90891 6.62065 5.04891 6.62065 5.17557C6.62065 5.33557 6.57398 5.49557 6.48065 5.64891C6.39398 5.80224 6.26732 5.96224 6.10732 6.12224L5.60065 6.64891C5.52732 6.72224 5.49398 6.80891 5.49398 6.91557C5.49398 6.96891 5.50065 7.01557 5.51398 7.06891C5.53398 7.12224 5.55398 7.16224 5.56732 7.20224C5.68732 7.42224 5.89398 7.70891 6.18732 8.05557C6.48732 8.40224 6.80732 8.75557 7.15398 9.10891C7.51398 9.46224 7.86065 9.78891 8.21398 10.0889C8.56065 10.3822 8.84732 10.5822 9.07398 10.7022C9.10732 10.7156 9.14732 10.7356 9.19398 10.7556C9.24732 10.7756 9.30065 10.7822 9.36065 10.7822C9.47398 10.7822 9.56065 10.7422 9.63398 10.6689L10.1407 10.1689C10.3073 10.0022 10.4673 9.87557 10.6207 9.79557C10.774 9.70224 10.9273 9.65557 11.094 9.65557C11.2207 9.65557 11.354 9.68224 11.5007 9.74224C11.6473 9.80224 11.8007 9.88891 11.9673 10.0022L14.174 11.5689C14.3473 11.6889 14.4673 11.8289 14.5407 11.9956C14.6073 12.1622 14.6473 12.3289 14.6473 12.5156Z" stroke="#262626" stroke-width="1.2" stroke-miterlimit="10"/>
                                          <path d="M12.3333 6.29818C12.3333 5.89818 12.02 5.28484 11.5533 4.78484C11.1267 4.32484 10.56 3.96484 10 3.96484" stroke="#262626" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                                          <path d="M14.6667 6.29557C14.6667 3.71557 12.58 1.62891 10 1.62891" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        +234 805 678 1234
                                      </h6>
                                    </div>
                                  </div>
                                </div>
                                <div className='right label-box'>
                                  <div className='details-electronic-sec'>
                                    <div className="specification-box border-0 p-0">
                                      <h5 className='d-flex mb-1'>Donation Amount</h5>
                                      <h6 className='d-flex gap-2'>
                                        <span className='text-success'>₦2,05,000</span>                                        
                                        
                                      </h6>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              
                              
                          </div>
                    </div>
                  </div>
                  <div className='col-xl-4 col-md-6'>
                    <div className='card card-volunteer p-3 rounded-4'>
                          <div className='box-card p-0'> 
                              <div className='event-hosts-details mb-3'>
                                  <div className="event-host-box d-flex align-items-center justify-content-between gap-2">
                                      <div className='left-img-box d-flex align-items-center gap-2'>
                                          <div className='img bg-white border p-1' style={{ width: '50px', height: '50px' }}>
                                              <Image src={EventsRecommended01} alt=""></Image>
                                          </div>
                                          <div className='text'>
                                              <h6>Esther Howard</h6>
                                              <h4>Abuja, Nigeria</h4>
                                          </div>
                                      </div>
                                      <div className="right-text-box txet-end">
                                          <ul className="d-flex align-items-center gap-2 p-0 m-0 list-unstyled">
                                              
                                              <li>
                                                  <Dropdown className="cust-dropdown-box">
                                                    <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent m-0 btn btn-border border-0 p-0 d-flex align-items-center">
                                                            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="32" height="32" rx="16" fill="white"/><path d="M17.9297 16.0004C17.9294 17.0614 17.0611 17.9291 16 17.9291C14.9394 17.9288 14.0715 17.0804 14.0713 16.0004C14.0713 14.9201 14.9392 14.0709 16 14.0707C17.0613 14.0707 17.9297 14.9391 17.9297 16.0004Z" fill="#652669" stroke="#652669" stroke-width="0.0941176"/><path d="M17.9297 21.6473C17.9294 22.7084 17.0611 23.576 16 23.576C14.9394 23.5758 14.0715 22.7274 14.0713 21.6473C14.0713 20.5671 14.9392 19.7179 16 19.7177C17.0613 19.7177 17.9297 20.5861 17.9297 21.6473Z" fill="#652669" stroke="#652669" stroke-width="0.0941176"/><path d="M17.9297 10.3533C17.9294 11.4143 17.0611 12.282 16 12.282C14.9394 12.2817 14.0715 11.4333 14.0713 10.3533C14.0713 9.27301 14.9392 8.42383 16 8.42358C17.0613 8.42358 17.9297 9.29199 17.9297 10.3533Z" fill="#652669" stroke="#652669" stroke-width="0.0941176"/></svg>
                                                    </Dropdown.Toggle>

                                                    <Dropdown.Menu align="end">

                                                        <Dropdown.Item href="#/action-1" className="d-flex align-items-center gap-2 py-2">
                                                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                          <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M3.41016 22C3.41016 18.13 7.26015 15 12.0002 15C12.9602 15 13.8902 15.13 14.7602 15.37" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M22 18C22 18.75 21.79 19.46 21.42 20.06C21.21 20.42 20.94 20.74 20.63 21C19.93 21.63 19.01 22 18 22C16.54 22 15.27 21.22 14.58 20.06C14.21 19.46 14 18.75 14 18C14 16.74 14.58 15.61 15.5 14.88C16.19 14.33 17.06 14 18 14C20.21 14 22 15.79 22 18Z" stroke="#262626" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M16.4395 17.9995L17.4294 18.9895L19.5594 17.0195" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          </svg>
                                                          <span>Assign</span>
                                                        </Dropdown.Item>
                                                        
                                                        <Dropdown.Item href="#/action-2" className="d-flex align-items-center gap-2 py-2">
                                                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                          <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M3.41016 22C3.41016 18.13 7.26015 15 12.0002 15C12.9602 15 13.8902 15.13 14.7602 15.37" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M22 18C22 18.32 21.96 18.63 21.88 18.93C21.79 19.33 21.63 19.72 21.42 20.06C20.73 21.22 19.46 22 18 22C16.97 22 16.04 21.61 15.34 20.97C15.04 20.71 14.78 20.4 14.58 20.06C14.21 19.46 14 18.75 14 18C14 16.92 14.43 15.93 15.13 15.21C15.86 14.46 16.88 14 18 14C19.18 14 20.25 14.51 20.97 15.33C21.61 16.04 22 16.98 22 18Z" stroke="#292D32" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M19.0299 16.9414L16.9199 19.0514" stroke="#292D32" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M16.9395 16.9609L19.0594 19.0709" stroke="#292D32" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                          </svg>
                                                          <span>Reject</span>
                                                        </Dropdown.Item>
                                                        
                                                        <Dropdown.Item href="#/action-3" className="d-flex align-items-center gap-2 red-color py-2">
                                                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M21 5.98047C17.67 5.65047 14.32 5.48047 10.98 5.48047C9 5.48047 7.02 5.58047 5.04 5.78047L3 5.98047" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                            <path d="M8.5 4.97L8.72 3.66C8.88 2.71 9 2 10.69 2H13.31C15 2 15.13 2.75 15.28 3.67L15.5 4.97" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                            <path d="M18.8504 9.14062L18.2004 19.2106C18.0904 20.7806 18.0004 22.0006 15.2104 22.0006H8.79039C6.00039 22.0006 5.91039 20.7806 5.80039 19.2106L5.15039 9.14062" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                            <path d="M10.3301 16.5H13.6601" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                            <path d="M9.5 12.5H14.5" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          </svg>
                                                          <span>Delete</span>
                                                        </Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                              </li>
                                          </ul>
                                      </div>
                                  </div>
                              </div>
                             <div className='d-flex align-items-center gap-1 justify-content-between'>
                                <div className='left'>
                                  <div className='details-electronic-sec'>
                                    <div className="specification-box border-0 p-0">
                                      <h5 className='d-flex mb-1'>Phone Number</h5>
                                      <h6 className='d-flex gap-2'>
                                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                          <path d="M14.6473 12.5156C14.6473 12.7556 14.594 13.0022 14.4807 13.2422C14.3673 13.4822 14.2207 13.7089 14.0273 13.9222C13.7007 14.2822 13.3407 14.5422 12.934 14.7089C12.534 14.8756 12.1007 14.9622 11.634 14.9622C10.954 14.9622 10.2273 14.8022 9.46065 14.4756C8.69398 14.1489 7.92732 13.7089 7.16732 13.1556C6.40065 12.5956 5.67398 11.9756 4.98065 11.2889C4.29398 10.5956 3.67398 9.86891 3.12065 9.10891C2.57398 8.34891 2.13398 7.58891 1.81398 6.83557C1.49398 6.07557 1.33398 5.34891 1.33398 4.65557C1.33398 4.20224 1.41398 3.76891 1.57398 3.36891C1.73398 2.96224 1.98732 2.58891 2.34065 2.25557C2.76732 1.83557 3.23398 1.62891 3.72732 1.62891C3.91398 1.62891 4.10065 1.66891 4.26732 1.74891C4.44065 1.82891 4.59398 1.94891 4.71398 2.12224L6.26065 4.30224C6.38065 4.46891 6.46732 4.62224 6.52732 4.76891C6.58732 4.90891 6.62065 5.04891 6.62065 5.17557C6.62065 5.33557 6.57398 5.49557 6.48065 5.64891C6.39398 5.80224 6.26732 5.96224 6.10732 6.12224L5.60065 6.64891C5.52732 6.72224 5.49398 6.80891 5.49398 6.91557C5.49398 6.96891 5.50065 7.01557 5.51398 7.06891C5.53398 7.12224 5.55398 7.16224 5.56732 7.20224C5.68732 7.42224 5.89398 7.70891 6.18732 8.05557C6.48732 8.40224 6.80732 8.75557 7.15398 9.10891C7.51398 9.46224 7.86065 9.78891 8.21398 10.0889C8.56065 10.3822 8.84732 10.5822 9.07398 10.7022C9.10732 10.7156 9.14732 10.7356 9.19398 10.7556C9.24732 10.7756 9.30065 10.7822 9.36065 10.7822C9.47398 10.7822 9.56065 10.7422 9.63398 10.6689L10.1407 10.1689C10.3073 10.0022 10.4673 9.87557 10.6207 9.79557C10.774 9.70224 10.9273 9.65557 11.094 9.65557C11.2207 9.65557 11.354 9.68224 11.5007 9.74224C11.6473 9.80224 11.8007 9.88891 11.9673 10.0022L14.174 11.5689C14.3473 11.6889 14.4673 11.8289 14.5407 11.9956C14.6073 12.1622 14.6473 12.3289 14.6473 12.5156Z" stroke="#262626" stroke-width="1.2" stroke-miterlimit="10"/>
                                          <path d="M12.3333 6.29818C12.3333 5.89818 12.02 5.28484 11.5533 4.78484C11.1267 4.32484 10.56 3.96484 10 3.96484" stroke="#262626" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                                          <path d="M14.6667 6.29557C14.6667 3.71557 12.58 1.62891 10 1.62891" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        +234 805 678 1234
                                      </h6>
                                    </div>
                                  </div>
                                </div>
                                <div className='right label-box'>
                                  <div className='details-electronic-sec'>
                                    <div className="specification-box border-0 p-0">
                                      <h5 className='d-flex mb-1'>Donation Amount</h5>
                                      <h6 className='d-flex gap-2'>
                                        <span className='text-success'>₦2,05,000</span>                                        
                                        
                                      </h6>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              
                              
                          </div>
                    </div>
                  </div>
                  <div className='col-xl-4 col-md-6'>
                    <div className='card card-volunteer p-3 rounded-4'>
                          <div className='box-card p-0'> 
                              <div className='event-hosts-details mb-3'>
                                  <div className="event-host-box d-flex align-items-center justify-content-between gap-2">
                                      <div className='left-img-box d-flex align-items-center gap-2'>
                                          <div className='img bg-white border p-1' style={{ width: '50px', height: '50px' }}>
                                              <Image src={EventsRecommended01} alt=""></Image>
                                          </div>
                                          <div className='text'>
                                              <h6>Esther Howard</h6>
                                              <h4>Abuja, Nigeria</h4>
                                          </div>
                                      </div>
                                      <div className="right-text-box txet-end">
                                          <ul className="d-flex align-items-center gap-2 p-0 m-0 list-unstyled">
                                              
                                              <li>
                                                  <Dropdown className="cust-dropdown-box">
                                                    <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent m-0 btn btn-border border-0 p-0 d-flex align-items-center">
                                                            <svg width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="32" height="32" rx="16" fill="white"/><path d="M17.9297 16.0004C17.9294 17.0614 17.0611 17.9291 16 17.9291C14.9394 17.9288 14.0715 17.0804 14.0713 16.0004C14.0713 14.9201 14.9392 14.0709 16 14.0707C17.0613 14.0707 17.9297 14.9391 17.9297 16.0004Z" fill="#652669" stroke="#652669" stroke-width="0.0941176"/><path d="M17.9297 21.6473C17.9294 22.7084 17.0611 23.576 16 23.576C14.9394 23.5758 14.0715 22.7274 14.0713 21.6473C14.0713 20.5671 14.9392 19.7179 16 19.7177C17.0613 19.7177 17.9297 20.5861 17.9297 21.6473Z" fill="#652669" stroke="#652669" stroke-width="0.0941176"/><path d="M17.9297 10.3533C17.9294 11.4143 17.0611 12.282 16 12.282C14.9394 12.2817 14.0715 11.4333 14.0713 10.3533C14.0713 9.27301 14.9392 8.42383 16 8.42358C17.0613 8.42358 17.9297 9.29199 17.9297 10.3533Z" fill="#652669" stroke="#652669" stroke-width="0.0941176"/></svg>
                                                    </Dropdown.Toggle>

                                                    <Dropdown.Menu align="end">

                                                        <Dropdown.Item href="#/action-1" className="d-flex align-items-center gap-2 py-2">
                                                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                          <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M3.41016 22C3.41016 18.13 7.26015 15 12.0002 15C12.9602 15 13.8902 15.13 14.7602 15.37" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M22 18C22 18.75 21.79 19.46 21.42 20.06C21.21 20.42 20.94 20.74 20.63 21C19.93 21.63 19.01 22 18 22C16.54 22 15.27 21.22 14.58 20.06C14.21 19.46 14 18.75 14 18C14 16.74 14.58 15.61 15.5 14.88C16.19 14.33 17.06 14 18 14C20.21 14 22 15.79 22 18Z" stroke="#262626" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M16.4395 17.9995L17.4294 18.9895L19.5594 17.0195" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          </svg>
                                                          <span>Assign</span>
                                                        </Dropdown.Item>
                                                        
                                                        <Dropdown.Item href="#/action-2" className="d-flex align-items-center gap-2 py-2">
                                                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                          <path d="M12 12C14.7614 12 17 9.76142 17 7C17 4.23858 14.7614 2 12 2C9.23858 2 7 4.23858 7 7C7 9.76142 9.23858 12 12 12Z" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M3.41016 22C3.41016 18.13 7.26015 15 12.0002 15C12.9602 15 13.8902 15.13 14.7602 15.37" stroke="#292D32" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M22 18C22 18.32 21.96 18.63 21.88 18.93C21.79 19.33 21.63 19.72 21.42 20.06C20.73 21.22 19.46 22 18 22C16.97 22 16.04 21.61 15.34 20.97C15.04 20.71 14.78 20.4 14.58 20.06C14.21 19.46 14 18.75 14 18C14 16.92 14.43 15.93 15.13 15.21C15.86 14.46 16.88 14 18 14C19.18 14 20.25 14.51 20.97 15.33C21.61 16.04 22 16.98 22 18Z" stroke="#292D32" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M19.0299 16.9414L16.9199 19.0514" stroke="#292D32" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                          <path d="M16.9395 16.9609L19.0594 19.0709" stroke="#292D32" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/>
                                                          </svg>
                                                          <span>Reject</span>
                                                        </Dropdown.Item>
                                                        
                                                        <Dropdown.Item href="#/action-3" className="d-flex align-items-center gap-2 red-color py-2">
                                                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                                            <path d="M21 5.98047C17.67 5.65047 14.32 5.48047 10.98 5.48047C9 5.48047 7.02 5.58047 5.04 5.78047L3 5.98047" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                            <path d="M8.5 4.97L8.72 3.66C8.88 2.71 9 2 10.69 2H13.31C15 2 15.13 2.75 15.28 3.67L15.5 4.97" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                            <path d="M18.8504 9.14062L18.2004 19.2106C18.0904 20.7806 18.0004 22.0006 15.2104 22.0006H8.79039C6.00039 22.0006 5.91039 20.7806 5.80039 19.2106L5.15039 9.14062" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                            <path d="M10.3301 16.5H13.6601" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                            <path d="M9.5 12.5H14.5" stroke="#E03C22" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/>
                                                          </svg>
                                                          <span>Delete</span>
                                                        </Dropdown.Item>
                                                    </Dropdown.Menu>
                                                </Dropdown>
                                              </li>
                                          </ul>
                                      </div>
                                  </div>
                              </div>
                              <div className='d-flex align-items-center gap-1 justify-content-between'>
                                <div className='left'>
                                  <div className='details-electronic-sec'>
                                    <div className="specification-box border-0 p-0">
                                      <h5 className='d-flex mb-1'>Phone Number</h5>
                                      <h6 className='d-flex gap-2'>
                                        <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg">
                                          <path d="M14.6473 12.5156C14.6473 12.7556 14.594 13.0022 14.4807 13.2422C14.3673 13.4822 14.2207 13.7089 14.0273 13.9222C13.7007 14.2822 13.3407 14.5422 12.934 14.7089C12.534 14.8756 12.1007 14.9622 11.634 14.9622C10.954 14.9622 10.2273 14.8022 9.46065 14.4756C8.69398 14.1489 7.92732 13.7089 7.16732 13.1556C6.40065 12.5956 5.67398 11.9756 4.98065 11.2889C4.29398 10.5956 3.67398 9.86891 3.12065 9.10891C2.57398 8.34891 2.13398 7.58891 1.81398 6.83557C1.49398 6.07557 1.33398 5.34891 1.33398 4.65557C1.33398 4.20224 1.41398 3.76891 1.57398 3.36891C1.73398 2.96224 1.98732 2.58891 2.34065 2.25557C2.76732 1.83557 3.23398 1.62891 3.72732 1.62891C3.91398 1.62891 4.10065 1.66891 4.26732 1.74891C4.44065 1.82891 4.59398 1.94891 4.71398 2.12224L6.26065 4.30224C6.38065 4.46891 6.46732 4.62224 6.52732 4.76891C6.58732 4.90891 6.62065 5.04891 6.62065 5.17557C6.62065 5.33557 6.57398 5.49557 6.48065 5.64891C6.39398 5.80224 6.26732 5.96224 6.10732 6.12224L5.60065 6.64891C5.52732 6.72224 5.49398 6.80891 5.49398 6.91557C5.49398 6.96891 5.50065 7.01557 5.51398 7.06891C5.53398 7.12224 5.55398 7.16224 5.56732 7.20224C5.68732 7.42224 5.89398 7.70891 6.18732 8.05557C6.48732 8.40224 6.80732 8.75557 7.15398 9.10891C7.51398 9.46224 7.86065 9.78891 8.21398 10.0889C8.56065 10.3822 8.84732 10.5822 9.07398 10.7022C9.10732 10.7156 9.14732 10.7356 9.19398 10.7556C9.24732 10.7756 9.30065 10.7822 9.36065 10.7822C9.47398 10.7822 9.56065 10.7422 9.63398 10.6689L10.1407 10.1689C10.3073 10.0022 10.4673 9.87557 10.6207 9.79557C10.774 9.70224 10.9273 9.65557 11.094 9.65557C11.2207 9.65557 11.354 9.68224 11.5007 9.74224C11.6473 9.80224 11.8007 9.88891 11.9673 10.0022L14.174 11.5689C14.3473 11.6889 14.4673 11.8289 14.5407 11.9956C14.6073 12.1622 14.6473 12.3289 14.6473 12.5156Z" stroke="#262626" stroke-width="1.2" stroke-miterlimit="10"/>
                                          <path d="M12.3333 6.29818C12.3333 5.89818 12.02 5.28484 11.5533 4.78484C11.1267 4.32484 10.56 3.96484 10 3.96484" stroke="#262626" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                                          <path d="M14.6667 6.29557C14.6667 3.71557 12.58 1.62891 10 1.62891" stroke="#262626" stroke-linecap="round" stroke-linejoin="round"/>
                                        </svg>
                                        +234 805 678 1234
                                      </h6>
                                    </div>
                                  </div>
                                </div>
                                <div className='right label-box'>
                                  <div className='details-electronic-sec'>
                                    <div className="specification-box border-0 p-0">
                                      <h5 className='d-flex mb-1'>Donation Amount</h5>
                                      <h6 className='d-flex gap-2'>
                                        <span className='text-success'>₦2,05,000</span>                                        
                                        
                                      </h6>
                                    </div>
                                  </div>
                                </div>
                              </div>
                              
                              
                          </div>
                    </div>
                  </div>
              </div>

              <Button className='btn loadmore-pink mx-auto d-block'>Load More</Button>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}

export default DonationTracking