import Link from 'next/link'
import React, { useState } from 'react'
import { Button } from 'react-bootstrap'
import CreatingEnhancements from './CreatingEnhancements';

const Enhancements = () => {
    const [showCreatingEnhancements, setShowCreatingEnhancements] = useState(false);
  return (
      <div className='onboard-modal-sec box-card p-24 mt-4'>
          <div className="select-vendors-sec">
              <div className="heading-head mb-3">
                  <h6 className="mb-0">Enhancements</h6>
              </div>
              
              <div className='floor-plan-box border-vendors-box d-flex gap-2 mb-3 ' >
                  <div className='form-left-box p-16 box-card chat-card-box-sec'>
                      <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                          <div className='floor-box-left d-flex align-items-center gap-2'>
                              <div className="text-box">
                                  <h3>Food Court Access</h3>
                                  <div className="text d-flex align-items-center gap-1">
                                      <span>Skip the lines and enjoy a wide variety of delicious bites.</span>
                                  </div>
                              </div>
                          </div>
                          <div className='floor-box-right'>
                              <ul className='d-flex gap-2 align-items-center list-unstyled'>
                                  <li className='text-chat chat-price-box'>
                                      <span className='d-block color-purple font-h text-end'>₵20</span>
                                      <span>Per Person</span>
                                  </li>
                              </ul>
                          </div>
                      </div>
                  </div>
                  <div className='right-box-delete position-relative d-flex flex-column mt-0 pt-0'>
                      <Link href="" className='delete-box'>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.25 4.5H16.5V3.75C16.5 3.15326 16.2629 2.58097 15.841 2.15901C15.419 1.73705 14.8467 1.5 14.25 1.5H9.75C9.15326 1.5 8.58097 1.73705 8.15901 2.15901C7.73705 2.58097 7.5 3.15326 7.5 3.75V4.5H3.75C3.55109 4.5 3.36032 4.57902 3.21967 4.71967C3.07902 4.86032 3 5.05109 3 5.25C3 5.44891 3.07902 5.63968 3.21967 5.78033C3.36032 5.92098 3.55109 6 3.75 6H4.5V19.5C4.5 19.8978 4.65804 20.2794 4.93934 20.5607C5.22064 20.842 5.60218 21 6 21H18C18.3978 21 18.7794 20.842 19.0607 20.5607C19.342 20.2794 19.5 19.8978 19.5 19.5V6H20.25C20.4489 6 20.6397 5.92098 20.7803 5.78033C20.921 5.63968 21 5.44891 21 5.25C21 5.05109 20.921 4.86032 20.7803 4.71967C20.6397 4.57902 20.4489 4.5 20.25 4.5ZM9 3.75C9 3.55109 9.07902 3.36032 9.21967 3.21967C9.36032 3.07902 9.55109 3 9.75 3H14.25C14.4489 3 14.6397 3.07902 14.7803 3.21967C14.921 3.36032 15 3.55109 15 3.75V4.5H9V3.75ZM18 19.5H6V6H18V19.5ZM10.5 9.75V15.75C10.5 15.9489 10.421 16.1397 10.2803 16.2803C10.1397 16.421 9.94891 16.5 9.75 16.5C9.55109 16.5 9.36032 16.421 9.21967 16.2803C9.07902 16.1397 9 15.9489 9 15.75V9.75C9 9.55109 9.07902 9.36032 9.21967 9.21967C9.36032 9.07902 9.55109 9 9.75 9C9.94891 9 10.1397 9.07902 10.2803 9.21967C10.421 9.36032 10.5 9.55109 10.5 9.75ZM15 9.75V15.75C15 15.9489 14.921 16.1397 14.7803 16.2803C14.6397 16.421 14.4489 16.5 14.25 16.5C14.0511 16.5 13.8603 16.421 13.7197 16.2803C13.579 16.1397 13.5 15.9489 13.5 15.75V9.75C13.5 9.55109 13.579 9.36032 13.7197 9.21967C13.8603 9.07902 14.0511 9 14.25 9C14.4489 9 14.6397 9.07902 14.7803 9.21967C14.921 9.36032 15 9.55109 15 9.75Z" fill="#E03C22"/></svg>
                      </Link>
                  </div>
              </div>
              
              <div className='floor-plan-box border-vendors-box d-flex gap-2 mb-3 ' >
                  <div className='form-left-box p-16 box-card  chat-card-box-sec'>
                      <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                          <div className='floor-box-left d-flex align-items-center gap-2'>
                              <div className="text-box">
                                  <h3>Drinks Counter Access</h3>
                                  <div className="text d-flex align-items-center gap-1">
                                      <span>Get easy access to refreshing beverages throughout the event.</span>
                                  </div>
                              </div>
                          </div>
                          <div className='floor-box-right'>
                              <ul className='d-flex gap-2 align-items-center list-unstyled'>
                                  <li className='text-chat chat-price-box'>
                                      <span className='d-block color-purple font-h text-end'>₵20</span>
                                      <span>Per Person</span>
                                  </li>
                              </ul>
                          </div>
                      </div>
                  </div>
                  <div className='right-box-delete position-relative d-flex flex-column mt-0 pt-0'>
                      <Link href="" className='delete-box'>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.25 4.5H16.5V3.75C16.5 3.15326 16.2629 2.58097 15.841 2.15901C15.419 1.73705 14.8467 1.5 14.25 1.5H9.75C9.15326 1.5 8.58097 1.73705 8.15901 2.15901C7.73705 2.58097 7.5 3.15326 7.5 3.75V4.5H3.75C3.55109 4.5 3.36032 4.57902 3.21967 4.71967C3.07902 4.86032 3 5.05109 3 5.25C3 5.44891 3.07902 5.63968 3.21967 5.78033C3.36032 5.92098 3.55109 6 3.75 6H4.5V19.5C4.5 19.8978 4.65804 20.2794 4.93934 20.5607C5.22064 20.842 5.60218 21 6 21H18C18.3978 21 18.7794 20.842 19.0607 20.5607C19.342 20.2794 19.5 19.8978 19.5 19.5V6H20.25C20.4489 6 20.6397 5.92098 20.7803 5.78033C20.921 5.63968 21 5.44891 21 5.25C21 5.05109 20.921 4.86032 20.7803 4.71967C20.6397 4.57902 20.4489 4.5 20.25 4.5ZM9 3.75C9 3.55109 9.07902 3.36032 9.21967 3.21967C9.36032 3.07902 9.55109 3 9.75 3H14.25C14.4489 3 14.6397 3.07902 14.7803 3.21967C14.921 3.36032 15 3.55109 15 3.75V4.5H9V3.75ZM18 19.5H6V6H18V19.5ZM10.5 9.75V15.75C10.5 15.9489 10.421 16.1397 10.2803 16.2803C10.1397 16.421 9.94891 16.5 9.75 16.5C9.55109 16.5 9.36032 16.421 9.21967 16.2803C9.07902 16.1397 9 15.9489 9 15.75V9.75C9 9.55109 9.07902 9.36032 9.21967 9.21967C9.36032 9.07902 9.55109 9 9.75 9C9.94891 9 10.1397 9.07902 10.2803 9.21967C10.421 9.36032 10.5 9.55109 10.5 9.75ZM15 9.75V15.75C15 15.9489 14.921 16.1397 14.7803 16.2803C14.6397 16.421 14.4489 16.5 14.25 16.5C14.0511 16.5 13.8603 16.421 13.7197 16.2803C13.579 16.1397 13.5 15.9489 13.5 15.75V9.75C13.5 9.55109 13.579 9.36032 13.7197 9.21967C13.8603 9.07902 14.0511 9 14.25 9C14.4489 9 14.6397 9.07902 14.7803 9.21967C14.921 9.36032 15 9.55109 15 9.75Z" fill="#E03C22"/></svg>
                      </Link>
                  </div>
              </div>
              
              <div className='floor-plan-box border-vendors-box d-flex gap-2 mb-3 ' >
                  <div className='form-left-box p-16 box-card  chat-card-box-sec'>
                      <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                          <div className='floor-box-left d-flex align-items-center gap-2'>
                              <div className="text-box">
                                  <h3>Merchandise Bundle</h3>
                                  <div className="text d-flex align-items-center gap-1">
                                      <span>Skip the lines and enjoy a wide variety of delicious bites.</span>
                                  </div>
                              </div>
                          </div>
                          <div className='floor-box-right'>
                              <ul className='d-flex gap-2 align-items-center list-unstyled'>
                                  <li className='text-chat chat-price-box'>
                                      <span className='d-block color-purple font-h text-end'>₵49</span>
                                      <span>Per Person</span>
                                  </li>
                              </ul>
                          </div>
                      </div>
                  </div>
                  <div className='right-box-delete position-relative d-flex flex-column mt-0 pt-0'>
                      <Link href="" className='delete-box'>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.25 4.5H16.5V3.75C16.5 3.15326 16.2629 2.58097 15.841 2.15901C15.419 1.73705 14.8467 1.5 14.25 1.5H9.75C9.15326 1.5 8.58097 1.73705 8.15901 2.15901C7.73705 2.58097 7.5 3.15326 7.5 3.75V4.5H3.75C3.55109 4.5 3.36032 4.57902 3.21967 4.71967C3.07902 4.86032 3 5.05109 3 5.25C3 5.44891 3.07902 5.63968 3.21967 5.78033C3.36032 5.92098 3.55109 6 3.75 6H4.5V19.5C4.5 19.8978 4.65804 20.2794 4.93934 20.5607C5.22064 20.842 5.60218 21 6 21H18C18.3978 21 18.7794 20.842 19.0607 20.5607C19.342 20.2794 19.5 19.8978 19.5 19.5V6H20.25C20.4489 6 20.6397 5.92098 20.7803 5.78033C20.921 5.63968 21 5.44891 21 5.25C21 5.05109 20.921 4.86032 20.7803 4.71967C20.6397 4.57902 20.4489 4.5 20.25 4.5ZM9 3.75C9 3.55109 9.07902 3.36032 9.21967 3.21967C9.36032 3.07902 9.55109 3 9.75 3H14.25C14.4489 3 14.6397 3.07902 14.7803 3.21967C14.921 3.36032 15 3.55109 15 3.75V4.5H9V3.75ZM18 19.5H6V6H18V19.5ZM10.5 9.75V15.75C10.5 15.9489 10.421 16.1397 10.2803 16.2803C10.1397 16.421 9.94891 16.5 9.75 16.5C9.55109 16.5 9.36032 16.421 9.21967 16.2803C9.07902 16.1397 9 15.9489 9 15.75V9.75C9 9.55109 9.07902 9.36032 9.21967 9.21967C9.36032 9.07902 9.55109 9 9.75 9C9.94891 9 10.1397 9.07902 10.2803 9.21967C10.421 9.36032 10.5 9.55109 10.5 9.75ZM15 9.75V15.75C15 15.9489 14.921 16.1397 14.7803 16.2803C14.6397 16.421 14.4489 16.5 14.25 16.5C14.0511 16.5 13.8603 16.421 13.7197 16.2803C13.579 16.1397 13.5 15.9489 13.5 15.75V9.75C13.5 9.55109 13.579 9.36032 13.7197 9.21967C13.8603 9.07902 14.0511 9 14.25 9C14.4489 9 14.6397 9.07902 14.7803 9.21967C14.921 9.36032 15 9.55109 15 9.75Z" fill="#E03C22"/></svg>
                      </Link>
                  </div>
              </div>
              
              <div className='floor-plan-box border-vendors-box d-flex gap-2 mb-3 ' >
                  <div className='form-left-box p-16 box-card  chat-card-box-sec'>
                      <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                          <div className='floor-box-left d-flex align-items-center gap-2'>
                              <div className="text-box">
                                  <h3>Priority Parking</h3>
                                  <div className="text d-flex align-items-center gap-1">
                                      <span>hassle</span>
                                  </div>
                              </div>
                          </div>
                          <div className='floor-box-right'>
                              <ul className='d-flex gap-2 align-items-center list-unstyled'>
                                  <li className='text-chat chat-price-box'>
                                      <span className='d-block color-purple font-h text-end'>₵20</span>
                                      <span>Per Person</span>
                                  </li>
                              </ul>
                          </div>
                      </div>
                  </div>
                  <div className='right-box-delete position-relative d-flex flex-column mt-0 pt-0'>
                      <Link href="" className='delete-box'>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.25 4.5H16.5V3.75C16.5 3.15326 16.2629 2.58097 15.841 2.15901C15.419 1.73705 14.8467 1.5 14.25 1.5H9.75C9.15326 1.5 8.58097 1.73705 8.15901 2.15901C7.73705 2.58097 7.5 3.15326 7.5 3.75V4.5H3.75C3.55109 4.5 3.36032 4.57902 3.21967 4.71967C3.07902 4.86032 3 5.05109 3 5.25C3 5.44891 3.07902 5.63968 3.21967 5.78033C3.36032 5.92098 3.55109 6 3.75 6H4.5V19.5C4.5 19.8978 4.65804 20.2794 4.93934 20.5607C5.22064 20.842 5.60218 21 6 21H18C18.3978 21 18.7794 20.842 19.0607 20.5607C19.342 20.2794 19.5 19.8978 19.5 19.5V6H20.25C20.4489 6 20.6397 5.92098 20.7803 5.78033C20.921 5.63968 21 5.44891 21 5.25C21 5.05109 20.921 4.86032 20.7803 4.71967C20.6397 4.57902 20.4489 4.5 20.25 4.5ZM9 3.75C9 3.55109 9.07902 3.36032 9.21967 3.21967C9.36032 3.07902 9.55109 3 9.75 3H14.25C14.4489 3 14.6397 3.07902 14.7803 3.21967C14.921 3.36032 15 3.55109 15 3.75V4.5H9V3.75ZM18 19.5H6V6H18V19.5ZM10.5 9.75V15.75C10.5 15.9489 10.421 16.1397 10.2803 16.2803C10.1397 16.421 9.94891 16.5 9.75 16.5C9.55109 16.5 9.36032 16.421 9.21967 16.2803C9.07902 16.1397 9 15.9489 9 15.75V9.75C9 9.55109 9.07902 9.36032 9.21967 9.21967C9.36032 9.07902 9.55109 9 9.75 9C9.94891 9 10.1397 9.07902 10.2803 9.21967C10.421 9.36032 10.5 9.55109 10.5 9.75ZM15 9.75V15.75C15 15.9489 14.921 16.1397 14.7803 16.2803C14.6397 16.421 14.4489 16.5 14.25 16.5C14.0511 16.5 13.8603 16.421 13.7197 16.2803C13.579 16.1397 13.5 15.9489 13.5 15.75V9.75C13.5 9.55109 13.579 9.36032 13.7197 9.21967C13.8603 9.07902 14.0511 9 14.25 9C14.4489 9 14.6397 9.07902 14.7803 9.21967C14.921 9.36032 15 9.55109 15 9.75Z" fill="#E03C22"/></svg>
                      </Link>
                  </div>
              </div>
              
              <div className='floor-plan-box border-vendors-box d-flex gap-2 mb-3 ' >
                  <div className='form-left-box p-16 box-card  chat-card-box-sec'>
                      <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                          <div className='floor-box-left d-flex align-items-center gap-2'>
                              <div className="text-box">
                                  <h3>VIP Access to Recorded Sessions</h3>
                                  <div className="text d-flex align-items-center gap-1">
                                      <span>Re-watch the event at any time with extended content.</span>
                                  </div>
                              </div>
                          </div>
                          <div className='floor-box-right'>
                              <ul className='d-flex gap-2 align-items-center list-unstyled'>
                                  <li className='text-chat chat-price-box'>
                                      <span className='d-block color-purple font-h text-end'>₵20</span>
                                      <span>Per Person</span>
                                  </li>
                              </ul>
                          </div>
                      </div>
                  </div>
                  <div className='right-box-delete position-relative d-flex flex-column mt-0 pt-0'>
                      <Link href="" className='delete-box'>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.25 4.5H16.5V3.75C16.5 3.15326 16.2629 2.58097 15.841 2.15901C15.419 1.73705 14.8467 1.5 14.25 1.5H9.75C9.15326 1.5 8.58097 1.73705 8.15901 2.15901C7.73705 2.58097 7.5 3.15326 7.5 3.75V4.5H3.75C3.55109 4.5 3.36032 4.57902 3.21967 4.71967C3.07902 4.86032 3 5.05109 3 5.25C3 5.44891 3.07902 5.63968 3.21967 5.78033C3.36032 5.92098 3.55109 6 3.75 6H4.5V19.5C4.5 19.8978 4.65804 20.2794 4.93934 20.5607C5.22064 20.842 5.60218 21 6 21H18C18.3978 21 18.7794 20.842 19.0607 20.5607C19.342 20.2794 19.5 19.8978 19.5 19.5V6H20.25C20.4489 6 20.6397 5.92098 20.7803 5.78033C20.921 5.63968 21 5.44891 21 5.25C21 5.05109 20.921 4.86032 20.7803 4.71967C20.6397 4.57902 20.4489 4.5 20.25 4.5ZM9 3.75C9 3.55109 9.07902 3.36032 9.21967 3.21967C9.36032 3.07902 9.55109 3 9.75 3H14.25C14.4489 3 14.6397 3.07902 14.7803 3.21967C14.921 3.36032 15 3.55109 15 3.75V4.5H9V3.75ZM18 19.5H6V6H18V19.5ZM10.5 9.75V15.75C10.5 15.9489 10.421 16.1397 10.2803 16.2803C10.1397 16.421 9.94891 16.5 9.75 16.5C9.55109 16.5 9.36032 16.421 9.21967 16.2803C9.07902 16.1397 9 15.9489 9 15.75V9.75C9 9.55109 9.07902 9.36032 9.21967 9.21967C9.36032 9.07902 9.55109 9 9.75 9C9.94891 9 10.1397 9.07902 10.2803 9.21967C10.421 9.36032 10.5 9.55109 10.5 9.75ZM15 9.75V15.75C15 15.9489 14.921 16.1397 14.7803 16.2803C14.6397 16.421 14.4489 16.5 14.25 16.5C14.0511 16.5 13.8603 16.421 13.7197 16.2803C13.579 16.1397 13.5 15.9489 13.5 15.75V9.75C13.5 9.55109 13.579 9.36032 13.7197 9.21967C13.8603 9.07902 14.0511 9 14.25 9C14.4489 9 14.6397 9.07902 14.7803 9.21967C14.921 9.36032 15 9.55109 15 9.75Z" fill="#E03C22"/></svg>
                      </Link>
                  </div>
              </div>
              
              <div className='floor-plan-box border-vendors-box d-flex gap-2 mb-3 ' >
                  <div className='form-left-box p-16 box-card  chat-card-box-sec'>
                      <div className='top-head-box d-flex align-items-center gap-2 justify-content-between flex-md-nowrap flex-wrap border-0 p-0 m-0'>
                          <div className='floor-box-left d-flex align-items-center gap-2'>
                              <div className="text-box">
                                  <h3>Digital Merchandise Bundle</h3>
                                  <div className="text d-flex align-items-center gap-1">
                                      <span>Downloadable content like music tracks, wallpapers, and virtual posters.</span>
                                  </div>
                              </div>
                          </div>
                          <div className='floor-box-right'>
                              <ul className='d-flex gap-2 align-items-center list-unstyled'>
                                  <li className='text-chat chat-price-box'>
                                      <span className='d-block color-purple font-h text-end'>₵20</span>
                                      <span>Per Person</span>
                                  </li>
                              </ul>
                          </div>
                      </div>
                  </div>
                  <div className='right-box-delete position-relative d-flex flex-column mt-0 pt-0'>
                      <Link href="" className='delete-box'>
                          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M20.25 4.5H16.5V3.75C16.5 3.15326 16.2629 2.58097 15.841 2.15901C15.419 1.73705 14.8467 1.5 14.25 1.5H9.75C9.15326 1.5 8.58097 1.73705 8.15901 2.15901C7.73705 2.58097 7.5 3.15326 7.5 3.75V4.5H3.75C3.55109 4.5 3.36032 4.57902 3.21967 4.71967C3.07902 4.86032 3 5.05109 3 5.25C3 5.44891 3.07902 5.63968 3.21967 5.78033C3.36032 5.92098 3.55109 6 3.75 6H4.5V19.5C4.5 19.8978 4.65804 20.2794 4.93934 20.5607C5.22064 20.842 5.60218 21 6 21H18C18.3978 21 18.7794 20.842 19.0607 20.5607C19.342 20.2794 19.5 19.8978 19.5 19.5V6H20.25C20.4489 6 20.6397 5.92098 20.7803 5.78033C20.921 5.63968 21 5.44891 21 5.25C21 5.05109 20.921 4.86032 20.7803 4.71967C20.6397 4.57902 20.4489 4.5 20.25 4.5ZM9 3.75C9 3.55109 9.07902 3.36032 9.21967 3.21967C9.36032 3.07902 9.55109 3 9.75 3H14.25C14.4489 3 14.6397 3.07902 14.7803 3.21967C14.921 3.36032 15 3.55109 15 3.75V4.5H9V3.75ZM18 19.5H6V6H18V19.5ZM10.5 9.75V15.75C10.5 15.9489 10.421 16.1397 10.2803 16.2803C10.1397 16.421 9.94891 16.5 9.75 16.5C9.55109 16.5 9.36032 16.421 9.21967 16.2803C9.07902 16.1397 9 15.9489 9 15.75V9.75C9 9.55109 9.07902 9.36032 9.21967 9.21967C9.36032 9.07902 9.55109 9 9.75 9C9.94891 9 10.1397 9.07902 10.2803 9.21967C10.421 9.36032 10.5 9.55109 10.5 9.75ZM15 9.75V15.75C15 15.9489 14.921 16.1397 14.7803 16.2803C14.6397 16.421 14.4489 16.5 14.25 16.5C14.0511 16.5 13.8603 16.421 13.7197 16.2803C13.579 16.1397 13.5 15.9489 13.5 15.75V9.75C13.5 9.55109 13.579 9.36032 13.7197 9.21967C13.8603 9.07902 14.0511 9 14.25 9C14.4489 9 14.6397 9.07902 14.7803 9.21967C14.921 9.36032 15 9.55109 15 9.75Z" fill="#E03C22"/></svg>
                      </Link>
                  </div>
              </div>
  
              <Button  onClick={() => setShowCreatingEnhancements(true)} type="button" className="btn btn-primary d-flex align-items-center w-100 border-das-btn text-center justify-content-center gap-2 ">
                  <svg width="17" height="17" viewBox="0 0 17 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.5 1.55469C7.16498 1.55469 5.85994 1.95057 4.7499 2.69227C3.63987 3.43397 2.77471 4.48817 2.26382 5.72157C1.75292 6.95498 1.61925 8.31217 1.8797 9.62155C2.14015 10.9309 2.78303 12.1337 3.72703 13.0777C4.67104 14.0217 5.87377 14.6645 7.18314 14.925C8.49252 15.1854 9.84971 15.0518 11.0831 14.5409C12.3165 14.03 13.3707 13.1648 14.1124 12.0548C14.8541 10.9448 15.25 9.63971 15.25 8.30469C15.248 6.51509 14.5362 4.79935 13.2708 3.53391C12.0053 2.26847 10.2896 1.55667 8.5 1.55469ZM8.5 13.5547C7.46165 13.5547 6.44662 13.2468 5.58326 12.6699C4.7199 12.093 4.047 11.2731 3.64964 10.3138C3.25228 9.35446 3.14831 8.29886 3.35088 7.28046C3.55345 6.26206 4.05347 5.3266 4.78769 4.59238C5.52192 3.85815 6.45738 3.35814 7.47578 3.15556C8.49418 2.95299 9.54978 3.05696 10.5091 3.45432C11.4684 3.85168 12.2883 4.52459 12.8652 5.38794C13.4421 6.2513 13.75 7.26634 13.75 8.30469C13.7485 9.69662 13.1949 11.0311 12.2107 12.0154C11.2264 12.9996 9.89193 13.5532 8.5 13.5547ZM11.75 8.30469C11.75 8.5036 11.671 8.69437 11.5303 8.83502C11.3897 8.97567 11.1989 9.05469 11 9.05469H9.25V10.8047C9.25 11.0036 9.17098 11.1944 9.03033 11.335C8.88968 11.4757 8.69892 11.5547 8.5 11.5547C8.30109 11.5547 8.11032 11.4757 7.96967 11.335C7.82902 11.1944 7.75 11.0036 7.75 10.8047V9.05469H6C5.80109 9.05469 5.61033 8.97567 5.46967 8.83502C5.32902 8.69437 5.25 8.5036 5.25 8.30469C5.25 8.10578 5.32902 7.91501 5.46967 7.77436C5.61033 7.63371 5.80109 7.55469 6 7.55469H7.75V5.80469C7.75 5.60578 7.82902 5.41501 7.96967 5.27436C8.11032 5.13371 8.30109 5.05469 8.5 5.05469C8.69892 5.05469 8.88968 5.13371 9.03033 5.27436C9.17098 5.41501 9.25 5.60578 9.25 5.80469V7.55469H11C11.1989 7.55469 11.3897 7.63371 11.5303 7.77436C11.671 7.91501 11.75 8.10578 11.75 8.30469Z" fill="#838383"/></svg>
                  <span>Add New Variation</span>
              </Button>
  
          </div>
          <CreatingEnhancements show={showCreatingEnhancements} handleClose={() => setShowCreatingEnhancements(false)} />
      </div>
  )
}

export default Enhancements