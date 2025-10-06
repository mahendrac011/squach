"use client";
import React from 'react'
import Image from "next/image";
import Button from 'react-bootstrap/Button';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';

import Accordion from 'react-bootstrap/Accordion';


const Bookingpopup = ({ show, handleClose }: any) => {
  return (
    <Modal show={show} onHide={handleClose} centered className="modal-filter review-modal-sec pt-4 modal-filters-history">
    <Modal.Header>
      <Button variant="close-btn" onClick={handleClose}>
        <Image src={CloseModal} alt="" />
      </Button>
    </Modal.Header>
    <Modal.Body className="filter-modal-body sec-add-passenger-modal">
      <div className='modal-block-header border-bottom pb-2'>
        <h2 className='modal-title'>Review Booking</h2>
      </div>

    <div className='review-card-addess'>
        <div className='row'>
            <div className='col-4'>
                <div className='filed-wedge-box'>
                    <h3 className='ttl-wedge'>Today</h3>
                    <p>07 Jan 2025</p>
                </div>
            </div>
            <div className='col-4'>
                <div className='filed-wedge-box'>
                    <h3 className='ttl-wedge'>Dinner</h3>
                    <p>09:00 PM</p>
                </div>
            </div>
            <div className='col-4'>
                <div className='filed-wedge-box'>
                    <h3 className='ttl-wedge'>For 2</h3>
                    <p>Guests</p>
                </div>
            </div>
            <div className='col-6 col-md-4'>
                <div className='filed-wedge-box'>
                    <h3 className='ttl-wedge'>Table Preference</h3>
                    <p>Lawn Side Table</p>
                </div>
            </div>
            <div className='col-6 col-md-4'>
                <div className='filed-wedge-box'>
                    <h3 className='ttl-wedge'>Guru Kripa</h3>
                    <p>Vijay Nagar, Indore</p>
                </div>
            </div>
        </div>
    </div>

    <div className='accordion-bigger-mart dine-card-accordion'>
              <Accordion defaultActiveKey="0">
                <Accordion.Item eventKey="0">
                  <Accordion.Header>Ordered Food</Accordion.Header>
                  <Accordion.Body>
                    <div className='add-more-counter'>
                      <div className="bed-rooms d-flex justify-content-between align-items-center">
                        <div className="head-text d-flex align-items-center gap-1">
                          <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.478947" y="0.978947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895" /><circle cx="7.00036" cy="7.49938" r="3.31579" fill="#20A66A" /></svg>
                          <h5>Lemon water</h5>
                        </div>
                        <form className="d-flex align-items-center gap-3">
                          <div className="add-remove-btn-box position-relative d-flex align-items-center">
                            <button type="button" className="remove-btn-box" >
                              <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.9134 18.3337C15.4967 18.3337 19.2467 14.5837 19.2467 10.0003C19.2467 5.41699 15.4967 1.66699 10.9134 1.66699C6.33008 1.66699 2.58008 5.41699 2.58008 10.0003C2.58008 14.5837 6.33008 18.3337 10.9134 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.58008 10H14.2467" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                            <p className='m-0'>1</p>
                            <button type="button" className="add-btn-box" >
                              <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.3939 18.3337C14.9772 18.3337 18.7272 14.5837 18.7272 10.0003C18.7272 5.41699 14.9772 1.66699 10.3939 1.66699C5.81055 1.66699 2.06055 5.41699 2.06055 10.0003C2.06055 14.5837 5.81055 18.3337 10.3939 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.06055 10H13.7272" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M10.3945 13.3337V6.66699" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                          </div>
                          <div className='price-box'>
                            <span className='old-price'>₵1</span>
                            <span className='new-price'>₵60</span>
                          </div>
                        </form>
                      </div>
                      <div className="bed-rooms d-flex justify-content-between align-items-center">
                        <div className="head-text d-flex align-items-center gap-1">
                          <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.478947" y="0.978947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895" /><circle cx="7.00036" cy="7.49938" r="3.31579" fill="#20A66A" /></svg>
                          <h5>Lemon Ice Tea</h5>
                        </div>
                        <form className="d-flex align-items-center gap-3">
                          <div className="add-remove-btn-box position-relative d-flex align-items-center">
                            <button type="button" className="remove-btn-box" >
                              <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.9134 18.3337C15.4967 18.3337 19.2467 14.5837 19.2467 10.0003C19.2467 5.41699 15.4967 1.66699 10.9134 1.66699C6.33008 1.66699 2.58008 5.41699 2.58008 10.0003C2.58008 14.5837 6.33008 18.3337 10.9134 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.58008 10H14.2467" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                            <p className='m-0'>1</p>
                            <button type="button" className="add-btn-box" >
                              <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.3939 18.3337C14.9772 18.3337 18.7272 14.5837 18.7272 10.0003C18.7272 5.41699 14.9772 1.66699 10.3939 1.66699C5.81055 1.66699 2.06055 5.41699 2.06055 10.0003C2.06055 14.5837 5.81055 18.3337 10.3939 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.06055 10H13.7272" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M10.3945 13.3337V6.66699" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                          </div>
                          <div className='price-box'>
                            <span className='old-price'>₵2</span>
                            <span className='new-price'>₵10</span>
                          </div>
                        </form>
                      </div>
                      <div className="bed-rooms d-flex justify-content-between align-items-center">
                        <div className="head-text d-flex align-items-center gap-1">
                          <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.478947" y="0.978947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895" /><circle cx="7.00036" cy="7.49938" r="3.31579" fill="#20A66A" /></svg>
                          <h5>Butter Paneer (250 gms)</h5>
                        </div>
                        <form className="d-flex align-items-center gap-3">
                          <div className="add-remove-btn-box position-relative d-flex align-items-center">
                            <button type="button" className="remove-btn-box" >
                              <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.9134 18.3337C15.4967 18.3337 19.2467 14.5837 19.2467 10.0003C19.2467 5.41699 15.4967 1.66699 10.9134 1.66699C6.33008 1.66699 2.58008 5.41699 2.58008 10.0003C2.58008 14.5837 6.33008 18.3337 10.9134 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.58008 10H14.2467" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                            <p className='m-0'>1</p>
                            <button type="button" className="add-btn-box" >
                              <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.3939 18.3337C14.9772 18.3337 18.7272 14.5837 18.7272 10.0003C18.7272 5.41699 14.9772 1.66699 10.3939 1.66699C5.81055 1.66699 2.06055 5.41699 2.06055 10.0003C2.06055 14.5837 5.81055 18.3337 10.3939 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.06055 10H13.7272" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M10.3945 13.3337V6.66699" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                          </div>
                          <div className='price-box'>
                            <span className='old-price'>₵4</span>
                            <span className='new-price'>₵20</span>
                          </div>
                        </form>
                      </div>
                      <div className="bed-rooms d-flex justify-content-between align-items-center">
                        <div className="head-text d-flex align-items-center gap-1">
                          <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.478947" y="0.978947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895" /><circle cx="7.00036" cy="7.49938" r="3.31579" fill="#20A66A" /></svg>
                          <h5>Mix Fruit Juice</h5>
                        </div>
                        <form className="d-flex align-items-center gap-3">
                          <div className="add-remove-btn-box position-relative d-flex align-items-center">
                            <button type="button" className="remove-btn-box" >
                              <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.9134 18.3337C15.4967 18.3337 19.2467 14.5837 19.2467 10.0003C19.2467 5.41699 15.4967 1.66699 10.9134 1.66699C6.33008 1.66699 2.58008 5.41699 2.58008 10.0003C2.58008 14.5837 6.33008 18.3337 10.9134 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.58008 10H14.2467" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                            <p className='m-0'>1</p>
                            <button type="button" className="add-btn-box" >
                              <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.3939 18.3337C14.9772 18.3337 18.7272 14.5837 18.7272 10.0003C18.7272 5.41699 14.9772 1.66699 10.3939 1.66699C5.81055 1.66699 2.06055 5.41699 2.06055 10.0003C2.06055 14.5837 5.81055 18.3337 10.3939 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.06055 10H13.7272" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M10.3945 13.3337V6.66699" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                          </div>
                          <div className='price-box'>
                            <span className='old-price'>₵6</span>
                            <span className='new-price'>₵40</span>
                          </div>
                        </form>
                      </div>
                      <div className="bed-rooms d-flex justify-content-between align-items-center">
                        <div className="head-text d-flex align-items-center gap-1">
                          <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.478947" y="0.978947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895" /><circle cx="7.00036" cy="7.49938" r="3.31579" fill="#20A66A" /></svg>
                          <h5>Chicken Masala (full)</h5>
                        </div>
                        <form className="d-flex align-items-center gap-3">
                          <div className="add-remove-btn-box position-relative d-flex align-items-center">
                            <button type="button" className="remove-btn-box" >
                              <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.9134 18.3337C15.4967 18.3337 19.2467 14.5837 19.2467 10.0003C19.2467 5.41699 15.4967 1.66699 10.9134 1.66699C6.33008 1.66699 2.58008 5.41699 2.58008 10.0003C2.58008 14.5837 6.33008 18.3337 10.9134 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.58008 10H14.2467" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                            <p className='m-0'>1</p>
                            <button type="button" className="add-btn-box" >
                              <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.3939 18.3337C14.9772 18.3337 18.7272 14.5837 18.7272 10.0003C18.7272 5.41699 14.9772 1.66699 10.3939 1.66699C5.81055 1.66699 2.06055 5.41699 2.06055 10.0003C2.06055 14.5837 5.81055 18.3337 10.3939 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.06055 10H13.7272" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M10.3945 13.3337V6.66699" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                          </div>
                          <div className='price-box'>
                            <span className='old-price'>₵7</span>
                            <span className='new-price'>₵33</span>
                          </div>
                        </form>
                      </div>
                      <div className="bed-rooms d-flex justify-content-between align-items-center">
                        <div className="head-text">
                          <div className=' d-flex align-items-center gap-1'>
                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="0.478947" y="0.978947" width="13.0421" height="13.0421" rx="2.46842" stroke="#20A66A" strokeWidth="0.957895" /><circle cx="7.00036" cy="7.49938" r="3.31579" fill="#20A66A" /></svg>
                            <h5>Curd Rice</h5>
                          </div>
                          <div className='d-flex align-items-center gap-2'>
                            <p className='mb-0'>Customize </p>
                            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M11.3337 6.66667L8.00033 10L4.66699 6.66667" stroke="#838383" strokeLinecap="round" strokeLinejoin="round" /></svg></div>
                        </div>
                        <form className="d-flex align-items-center gap-3">
                          <div className="add-remove-btn-box position-relative d-flex align-items-center">
                            <button type="button" className="remove-btn-box" >
                              <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.9134 18.3337C15.4967 18.3337 19.2467 14.5837 19.2467 10.0003C19.2467 5.41699 15.4967 1.66699 10.9134 1.66699C6.33008 1.66699 2.58008 5.41699 2.58008 10.0003C2.58008 14.5837 6.33008 18.3337 10.9134 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.58008 10H14.2467" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                            <p className='m-0'>1</p>
                            <button type="button" className="add-btn-box" >
                              <svg width="21" height="20" viewBox="0 0 21 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M10.3939 18.3337C14.9772 18.3337 18.7272 14.5837 18.7272 10.0003C18.7272 5.41699 14.9772 1.66699 10.3939 1.66699C5.81055 1.66699 2.06055 5.41699 2.06055 10.0003C2.06055 14.5837 5.81055 18.3337 10.3939 18.3337Z" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M7.06055 10H13.7272" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /><path d="M10.3945 13.3337V6.66699" stroke="#652669" strokeLinecap="round" strokeLinejoin="round" /></svg>
                            </button>
                          </div>
                          <div className='price-box'>
                            <span className='old-price'>₵8</span>
                            <span className='new-price'>₵20</span>
                          </div>
                        </form>
                      </div>
                      <div className='add-more-button-box text-center mt-4'>
                        <div className="d-flex gap-12 align-items-center">
                          <Link className='btn-border flex-grow-1 btn d-flex align-items-center gap-2 justify-content-center' href="">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg">
                              <path d="M9.94355 2.70041L3.78605 9.21791C3.55355 9.46541 3.32855 9.95291 3.28355 10.2904L3.00605 12.7204C2.90855 13.5979 3.53855 14.1979 4.40855 14.0479L6.82355 13.6354C7.16105 13.5754 7.63355 13.3279 7.86605 13.0729L14.0235 6.55541C15.0885 5.43041 15.5685 4.14791 13.911 2.58041C12.261 1.02791 11.0085 1.57541 9.94355 2.70041Z" stroke="#652669" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M8.91797 3.78711C9.24047 5.85711 10.9205 7.43961 13.0055 7.64961" stroke="#652669" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                              <path d="M2.25 16.5H15.75" stroke="#652669" strokeWidth="1.125" strokeMiterlimit="10" strokeLinecap="round" strokeLinejoin="round" />
                            </svg>

                            Cooking requests
                          </Link>
                          <Link className='btn-border flex-grow-1 btn d-flex align-items-center gap-2 justify-content-center' href="">
                            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M13.5 9.5625H4.5C4.1925 9.5625 3.9375 9.3075 3.9375 9C3.9375 8.6925 4.1925 8.4375 4.5 8.4375H13.5C13.8075 8.4375 14.0625 8.6925 14.0625 9C14.0625 9.3075 13.8075 9.5625 13.5 9.5625Z" fill="#652669" /><path d="M9 14.0625C8.6925 14.0625 8.4375 13.8075 8.4375 13.5V4.5C8.4375 4.1925 8.6925 3.9375 9 3.9375C9.3075 3.9375 9.5625 4.1925 9.5625 4.5V13.5C9.5625 13.8075 9.3075 14.0625 9 14.0625Z" fill="#652669" /></svg>
                            Add more items
                          </Link>
                        </div>
                      </div>
                    </div>
                  </Accordion.Body>
                </Accordion.Item>
              </Accordion>
            </div>
     
    </Modal.Body>
    <Modal.Footer className="modal-footer-box justify-content-center">
        <button className='btn btn-primary'>Confirm & Pay</button>
    </Modal.Footer>
  </Modal>
  )
}

export default Bookingpopup
