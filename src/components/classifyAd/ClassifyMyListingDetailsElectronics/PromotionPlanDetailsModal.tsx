"use client";

import React, { useState } from 'react';
import { Modal, Button, Form, Dropdown, Accordion } from 'react-bootstrap';
import Image from 'next/image';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';
import ConfirmRemoveModal from './ConfirmRemoveModal';

const PromotionPlanDetailsModal = ({ show, handleClose }: any) => {
  const [showRemove, setShowRemove] = useState(false);

  const handleRemove = () => {
    handleClose(); 
    setTimeout(() => {
      setShowRemove(true);
    }, 300);
  };

  const handleCloseAll = () => {
    setShowRemove(false);
  };

    

  return (
    <>
    <Modal show={show}  onHide={handleClose} centered className="settle-payment-modal common-modal-sec w-500 pt-4">
      <Modal.Header className="border-0 ">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-0">
        <div className="modal-content-inner p-0">
          <div className='d-flex align-items-center gap-2 p-24 pb-0'>
            <h5 className='m-0'>Promote Your Ad</h5>
          </div>
          <hr className='light-grey-border'/>
          <div className='madal-offer-sec mb-0 p-24 pt-0'>
            <p>Choose a promotion to get more views and faster results.</p>
            <div className='modal-content-settle'>
                <div className='drop-accor'>
                    <Accordion defaultActiveKey="0">
                        <Accordion.Item eventKey="0">
                            <Accordion.Header className='d-flex align-items-center gap-2 accodion-btn-top-box'>
                                <span>Select Promotion Tag</span>
                                <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.74512 13.4805C9.38937 14.1247 10.4199 14.1665 11.1211 13.5996L11.2568 13.4785L16.6885 8.04688C16.7099 8.02543 16.7235 7.99467 16.7236 7.95898C16.7236 7.92637 16.7106 7.899 16.6924 7.87793C16.6525 7.84349 16.6179 7.83409 16.6006 7.83398C16.583 7.83398 16.567 7.83646 16.5537 7.8418C16.5409 7.84698 16.5264 7.85544 16.5117 7.87012L11.0791 13.3037C10.4839 13.899 9.51714 13.8989 8.92188 13.3037L3.48828 7.87012C3.46679 7.84875 3.43606 7.83597 3.40039 7.83594C3.36474 7.83594 3.33401 7.8488 3.3125 7.87012C3.29097 7.89164 3.27734 7.92313 3.27734 7.95898C3.27744 7.99467 3.29105 8.02543 3.3125 8.04688L8.74512 13.4805Z" fill="#5D5D5D" stroke="#5D5D5D"/></svg>
                            </Accordion.Header>
                            <Accordion.Body>
                                <div className='accordion-box d-flex gap-2 w-100'>
                                    <div className='icons-drop'>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M20.7901 15.5119C20.5928 20.2233 16.7124 23.9827 11.9525 23.9827C7.06642 23.9827 3.10547 19.8886 3.10547 15.1357C3.10547 14.5004 3.09409 13.2307 4.04665 11.0886C4.61672 9.80664 4.97428 9.00128 5.17606 8.26509C5.28693 7.86048 5.50256 7.21765 6.11724 8.26509C6.47969 8.88269 6.49371 9.77097 6.49371 9.77097C6.49371 9.77097 7.84223 8.73615 8.75253 6.7592C10.087 3.86104 9.02227 2.12862 8.65842 0.923911C8.53249 0.507158 8.45343 -0.24183 9.31724 0.0768522C10.1974 0.401652 12.5244 2.03055 13.7408 3.74744C15.4768 6.19779 16.0937 8.54744 16.0937 8.54744C16.0937 8.54744 16.6496 7.85756 16.8467 7.13568C17.0692 6.32052 17.0725 5.51318 17.7877 6.38283C18.4679 7.20984 19.4781 8.764 20.0467 10.2416C21.079 12.9248 20.7901 15.5119 20.7901 15.5119Z" fill="url(#paint0_linear_16625_90013)"/><path fill-rule="evenodd" clip-rule="evenodd" d="M11.9536 23.9835C8.57486 23.9835 5.83594 21.2445 5.83594 17.8658C5.83594 15.8271 6.65749 14.5894 8.36733 12.9109C9.4621 11.8362 10.4868 10.5162 10.9222 9.61733C11.008 9.44039 11.2031 8.51832 11.9554 9.59795C12.35 10.1642 12.9686 11.1711 13.3653 12.0305C14.0492 13.5122 14.2124 14.9482 14.2124 14.9482C14.2124 14.9482 14.8826 14.5532 15.3418 13.5364C15.4899 13.2087 15.7892 11.968 16.6259 13.2085C17.2398 14.1188 18.0832 15.7555 18.0712 17.8658C18.0712 21.2445 15.3322 23.9835 11.9536 23.9835Z" fill="#FC9502"/><path fill-rule="evenodd" clip-rule="evenodd" d="M12.0447 17.2998C12.9153 17.2998 12.9153 18.9119 14.0212 21.0645C14.7576 22.4978 13.6561 23.9822 12.0447 23.9822C10.4333 23.9822 9.59766 22.6759 9.59766 21.0645C9.59766 19.4532 11.1741 17.2998 12.0447 17.2998Z" fill="#FCE202"/><defs><linearGradient id="paint0_linear_16625_90013" x1="11.9658" y1="24.0004" x2="11.9658" y2="0.0181227" gradientUnits="userSpaceOnUse"><stop stop-color="#FF4C0D"/><stop offset="1" stop-color="#FC9502"/></linearGradient></defs></svg>
                                    </div>
                                    <div className='text-drop'>
                                        <p>Hot</p>
                                        <span>Highest priority – Appears at the top with an urgency label.</span>
                                    </div>
                                </div>
                                <div className='active-acc accordion-box d-flex gap-2 w-100'>
                                    <div className='icons-drop'>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><g clip-path="url(#clip0_16625_90026)"><path d="M11.8375 17.8602L5.83751 20.157C5.56095 20.2602 5.27032 20.0492 5.28438 19.7539L5.61251 13.3367C5.6172 13.2383 5.58438 13.1398 5.52345 13.0602L1.48282 8.06328C1.29532 7.83359 1.40782 7.49141 1.69376 7.41172L7.90001 5.74297C7.99845 5.71484 8.08282 5.65391 8.13438 5.56953L11.6406 0.188281C11.8 -0.0601563 12.1656 -0.0601563 12.325 0.188281L15.8313 5.57422C15.8875 5.65859 15.9719 5.71953 16.0656 5.74766L22.2719 7.41641C22.5578 7.49141 22.6703 7.83828 22.4828 8.06797L18.4469 13.0648C18.3859 13.1445 18.3531 13.243 18.3578 13.3414L18.6859 19.7586C18.7 20.0539 18.4094 20.2648 18.1328 20.1617L12.1328 17.8648C12.0344 17.8273 11.9313 17.8273 11.8375 17.8602Z" fill="url(#paint0_linear_16625_90026)"/><path d="M21.3817 2.42388L19.4598 0.502009C19.4036 0.445759 19.3286 0.422321 19.2536 0.431696C19.1786 0.441071 19.1083 0.487946 19.0708 0.553571L17.0879 4.45826C17.0317 4.5567 17.0504 4.67388 17.1301 4.75357C17.177 4.80045 17.2426 4.82388 17.3036 4.82388C17.3458 4.82388 17.3879 4.81451 17.4254 4.79107L21.3254 2.81295C21.3911 2.77545 21.4379 2.70982 21.4473 2.63013C21.4614 2.55513 21.4333 2.48013 21.3817 2.42388ZM6.99107 4.46295L5.00826 0.558259C4.97076 0.492634 4.90513 0.445759 4.82545 0.436384C4.75045 0.427009 4.67076 0.450446 4.6192 0.506696L2.69732 2.42857C2.64107 2.48482 2.61763 2.55982 2.62701 2.63482C2.63638 2.70982 2.68326 2.78013 2.74888 2.81763L6.65357 4.80045C6.69107 4.82388 6.73326 4.83326 6.77545 4.83326C6.84107 4.83326 6.90201 4.80982 6.94888 4.76295C7.02857 4.67857 7.04263 4.5567 6.99107 4.46295ZM13.5864 23.6817L12.227 19.5192C12.2176 19.477 12.1942 19.4395 12.1661 19.4114C12.1192 19.3645 12.0583 19.3411 11.9926 19.3411C11.8801 19.3411 11.7864 19.4161 11.7536 19.5239L10.3942 23.6864C10.3754 23.7614 10.3895 23.8411 10.4364 23.902C10.4833 23.9629 10.5536 24.0004 10.6333 24.0004H13.3473C13.4223 24.0004 13.4973 23.9629 13.5442 23.902C13.5958 23.8364 13.6098 23.7567 13.5864 23.6817Z" fill="url(#paint1_linear_16625_90026)"/></g><defs><linearGradient id="paint0_linear_16625_90026" x1="11.9821" y1="20.2031" x2="11.9821" y2="0.017207" gradientUnits="userSpaceOnUse"><stop stop-color="#AE3DBC"/><stop offset="1" stop-color="#C85DD8"/></linearGradient><linearGradient id="paint1_linear_16625_90026" x1="12.0373" y1="24.0178" x2="12.0373" y2="0.447499" gradientUnits="userSpaceOnUse"><stop stop-color="#AE3DBC"/><stop offset="1" stop-color="#C85DD8"/></linearGradient><clipPath id="clip0_16625_90026"><rect width="24" height="24" fill="white"/></clipPath></defs></svg>
                                    </div>
                                    <div className='text-drop'>
                                        <p>Featured</p>
                                        <span>High visibility – Highlighted above regular and hot ads.</span>
                                    </div>
                                </div>
                                <div className='accordion-box d-flex gap-2 w-100'>
                                    <div className='icons-drop'>
                                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M7.673 21.0195L11.712 13.9995L4 13.0955L15.25 2.98047H16.366L12.231 10.0185L20 10.9035L8.75 21.0185L7.673 21.0195Z" fill="url(#paint0_linear_16625_90037)"/><defs><linearGradient id="paint0_linear_16625_90037" x1="11.9995" y1="21.0328" x2="11.9995" y2="2.9941" gradientUnits="userSpaceOnUse"><stop stop-color="#9866EE"/><stop offset="1" stop-color="#CE99FF"/></linearGradient></defs></svg>
                                    </div>
                                    <div className='text-drop'>
                                        <p>Urgent</p>
                                        <span>Boosted – Displayed above regular ads with a “Hot” tag.</span>
                                    </div>
                                </div>
                            </Accordion.Body>
                        </Accordion.Item>
                        <Accordion.Item eventKey="1">
                           <Accordion.Header className='d-flex align-items-center gap-2 accodion-btn-top-box'>
                                <span>Select Duration</span>
                                <svg width="20" height="21" viewBox="0 0 20 21" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.74512 13.4805C9.38937 14.1247 10.4199 14.1665 11.1211 13.5996L11.2568 13.4785L16.6885 8.04688C16.7099 8.02543 16.7235 7.99467 16.7236 7.95898C16.7236 7.92637 16.7106 7.899 16.6924 7.87793C16.6525 7.84349 16.6179 7.83409 16.6006 7.83398C16.583 7.83398 16.567 7.83646 16.5537 7.8418C16.5409 7.84698 16.5264 7.85544 16.5117 7.87012L11.0791 13.3037C10.4839 13.899 9.51714 13.8989 8.92188 13.3037L3.48828 7.87012C3.46679 7.84875 3.43606 7.83597 3.40039 7.83594C3.36474 7.83594 3.33401 7.8488 3.3125 7.87012C3.29097 7.89164 3.27734 7.92313 3.27734 7.95898C3.27744 7.99467 3.29105 8.02543 3.3125 8.04688L8.74512 13.4805Z" fill="#5D5D5D" stroke="#5D5D5D"/></svg>
                            </Accordion.Header>
                            <Accordion.Body>
                                <div className='accordion-box d-flex gap-2 w-100'>
                                    <div className='text-drop'>
                                        <p>Days</p>
                                        <span>₦ 15 | ₦ 2.14 per day</span>
                                    </div>
                                </div>
                                <div className='active-acc accordion-box d-flex gap-2 w-100'>
                                    <div className='text-drop'>
                                        <p>15 Days</p>
                                        <span>₦ 30 | ₦ 2 per day</span>
                                    </div>
                                </div>
                                <div className='accordion-box d-flex gap-2 w-100'>
                                    <div className='text-drop'>
                                        <p>30 Days</p>
                                        <span>₦ 45 | ₦ 1.5 per day</span>
                                    </div>
                                </div>
                            </Accordion.Body>
                        </Accordion.Item>
                    </Accordion>
                </div>
            </div>
          </div>
        </div>
      </Modal.Body>
        <Modal.Footer className="footer-step-form modal-footer-box p-0 m-0">
            <div className='d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-24 pt-0 w-100'>
                <Button type='button' className="btn btn-grey m-0" onClick={handleClose}> Cancel</Button>
                <Button type='button' className='btn btn-primary'  onClick={handleRemove}> Confirm </Button>
            </div>
        </Modal.Footer>
    </Modal>
    <ConfirmRemoveModal show={showRemove} handleClose={handleCloseAll} />
    </>
  )
}

export default PromotionPlanDetailsModal