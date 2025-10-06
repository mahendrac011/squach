"use client";
import Link from "next/link";
import { useState } from "react";
import Image from "next/image";
import EventsRecommended01 from "../../../../public/images/events-recommended-01.png"
import { Accordion, Button, Dropdown, Form } from 'react-bootstrap';
import Modal from 'react-bootstrap/Modal';
import CloseModal from "../../../../public/images/close-modal.png";
import eventsModal from "../../../../public/images/events-profile-img.png";

import ThumbGallery from "./ThumbGallery";

const ReplyingCommentModal  = ({ show, handleClose }: any) => {
  return (
     
    <Modal show={show} onHide={handleClose} centered className="replying-comment-modal common-modal-sec pt-4">
        <Modal.Header className='border-0'>
            <Button variant="close-btn" onClick={handleClose}>
                <Image src={CloseModal} alt="" />
            </Button>
        </Modal.Header>
        <Modal.Body className="common-modal-body p-0">
          <div className='modal-replying-box'>
            <div className='left-gallery'>
                <div className='top-gallery'>
                  <div className='communities-list'>
                      <div className='communities-box d-flex align-items-center gap-2 justify-content-between mb-3'>
                          <div className='left-box d-flex align-items-center gap-2'>
                              <div className='img-box'>
                                  <Image src={EventsRecommended01} alt="" />
                              </div>
                              <div className='text-box'>
                                  <h6>Ann Korkowski</h6>
                                  <ul className="listing-items-icons d-flex align-items-center gap-1 list-unstyled p-0 m-0">
                                      <li>The Event Company </li>
                                      <li><svg width="3" height="3" viewBox="0 0 3 3" fill="none" xmlns="http://www.w3.org/2000/svg"><circle cx="1.5" cy="1.5" r="1.5" fill="#6D6D6D"/></svg></li>
                                      <li>40 mins ago</li>
                                  </ul>
                              </div>
                          </div>
                          <div className="right-box">
                              <Dropdown className="cust-dropdown-box">
                                  <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                          <svg width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.834 4.58333C12.834 3.575 12.009 2.75 11.0007 2.75C9.99232 2.75 9.16732 3.575 9.16732 4.58333C9.16732 5.59167 9.99232 6.41667 11.0007 6.41667C12.009 6.41667 12.834 5.59167 12.834 4.58333Z" fill="#262626"/><path d="M12.834 17.4163C12.834 16.408 12.009 15.583 11.0007 15.583C9.99232 15.583 9.16732 16.408 9.16732 17.4163C9.16732 18.4247 9.99232 19.2497 11.0007 19.2497C12.009 19.2497 12.834 18.4247 12.834 17.4163Z" fill="#262626"/><path d="M12.834 11.0003C12.834 9.99199 12.009 9.16699 11.0007 9.16699C9.99232 9.16699 9.16732 9.99199 9.16732 11.0003C9.16732 12.0087 9.99232 12.8337 11.0007 12.8337C12.009 12.8337 12.834 12.0087 12.834 11.0003Z" fill="#262626"/></svg>
                                  </Dropdown.Toggle>
  
                                  <Dropdown.Menu align="end">
                                      <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                      <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                      <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                                  </Dropdown.Menu>
                              </Dropdown>
                          </div>
                      </div>
                  </div>
                  <div className="bottom-gallery">
                    <ThumbGallery />
                  </div>
                </div>
            </div>
            <div className='right-details'>
              <div className="details-replying-box">
                <p>🎉 Party Schedule is Live! 🕺💃 Get ready to dance, vibe, and make memories — check out the full lineup and plan your night of fun! Let’s make it unforgettable! ✨🎶</p>
                <Link href="" className="link-purple-text">https://www.google.com/maps/resort</Link>

                <div className="replying-author">
                  <div className="replying-box d-flex gap-2">
                    <div className="img-box">
                      <Image src={eventsModal} alt=""></Image>
                    </div>
                    <div className="text-box">
                        <div className="text-details">
                          <h3>Ann Korkowski</h3>
                          <p>On March 8th 2024 we celebrated our startup, The Event Community’s 3rd Birthday, and it was more than just a pa...</p>
                          <ul className="d-flex align-items-center gap-2">
                            <li className="d-flex align-items-center gap-1">
                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.41203 14.3736C8.18537 14.4536 7.81203 14.4536 7.58537 14.3736C5.65203 13.7136 1.33203 10.9602 1.33203 6.29356C1.33203 4.23356 2.99203 2.56689 5.0387 2.56689C6.25203 2.56689 7.32537 3.15356 7.9987 4.06023C8.67203 3.15356 9.75203 2.56689 10.9587 2.56689C13.0054 2.56689 14.6654 4.23356 14.6654 6.29356C14.6654 10.9602 10.3454 13.7136 8.41203 14.3736Z" stroke="#3D3D3D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                <span>23.5k</span>
                            </li>
                            <li className="d-flex align-items-center gap-1">
                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.66537 13.1668H5.33203C2.66536 13.1668 1.33203 12.5002 1.33203 9.16683V5.8335C1.33203 3.16683 2.66536 1.8335 5.33203 1.8335H10.6654C13.332 1.8335 14.6654 3.16683 14.6654 5.8335V9.16683C14.6654 11.8335 13.332 13.1668 10.6654 13.1668H10.332C10.1254 13.1668 9.92537 13.2668 9.7987 13.4335L8.7987 14.7668C8.3587 15.3535 7.6387 15.3535 7.1987 14.7668L6.1987 13.4335C6.09203 13.2868 5.84537 13.1668 5.66537 13.1668Z" stroke="#3D3D3D" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.66797 5.8335H11.3346" stroke="#3D3D3D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.66797 9.1665H8.66797" stroke="#3D3D3D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                              <span>3.3k</span>
                            </li>
                          </ul>
                          <div className="reply-comment">
                            <h6><span>Close Replies</span><span className="line-shape"></span></h6>       
                            <div className="replying-box d-flex gap-2">
                              <div className="img-box">
                                <Image src={eventsModal} alt=""></Image>
                              </div>
                              <div className="text-box">
                                  <div className="text-details">
                                    <h3>Ann Korkowski</h3>
                                    <p>On March 8th 2024 we celebrated our startup, The Event Community’s 3rd Birthday, and it was more than just a pa...</p>
                                    <ul className="d-flex align-items-center gap-2 justify-content-between">
                                      <li className="d-flex align-items-center gap-1">
                                          <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.41203 14.3736C8.18537 14.4536 7.81203 14.4536 7.58537 14.3736C5.65203 13.7136 1.33203 10.9602 1.33203 6.29356C1.33203 4.23356 2.99203 2.56689 5.0387 2.56689C6.25203 2.56689 7.32537 3.15356 7.9987 4.06023C8.67203 3.15356 9.75203 2.56689 10.9587 2.56689C13.0054 2.56689 14.6654 4.23356 14.6654 6.29356C14.6654 10.9602 10.3454 13.7136 8.41203 14.3736Z" stroke="#3D3D3D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                          <span>23.5k</span>
                                      </li>
                                      <li className="d-flex align-items-center gap-1">
                                          <Link href="" className="replay d-flex align-items-center gap-1">
                                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.9068 11.4376C12.9068 11.6117 12.8376 11.7786 12.7146 11.9016C12.5915 12.0247 12.4246 12.0939 12.2505 12.0939C12.0765 12.0939 11.9095 12.0247 11.7865 11.9016C11.6634 11.7786 11.5943 11.6117 11.5943 11.4376C11.593 10.2197 11.1086 9.05198 10.2473 8.19077C9.38614 7.32956 8.21846 6.84516 7.00052 6.84385H3.33645L4.84145 8.34831C4.96474 8.47159 5.034 8.6388 5.034 8.81315C5.034 8.9875 4.96474 9.15471 4.84145 9.27799C4.71817 9.40128 4.55096 9.47054 4.37661 9.47054C4.20226 9.47054 4.03505 9.40128 3.91177 9.27799L1.28677 6.65299C1.22559 6.59203 1.17704 6.51958 1.14392 6.43981C1.1108 6.36004 1.09375 6.27452 1.09375 6.18815C1.09375 6.10178 1.1108 6.01626 1.14392 5.93649C1.17704 5.85672 1.22559 5.78427 1.28677 5.72331L3.91177 3.09831C3.97281 3.03726 4.04528 2.98884 4.12504 2.9558C4.2048 2.92277 4.29028 2.90576 4.37661 2.90576C4.46294 2.90576 4.54842 2.92277 4.62818 2.9558C4.70794 2.98884 4.78041 3.03726 4.84145 3.09831C4.9025 3.15935 4.95092 3.23182 4.98396 3.31158C5.017 3.39134 5.034 3.47682 5.034 3.56315C5.034 3.64948 5.017 3.73496 4.98396 3.81472C4.95092 3.89448 4.9025 3.96695 4.84145 4.02799L3.33645 5.53135H7.00052C8.56642 5.53309 10.0677 6.15591 11.1749 7.26317C12.2822 8.37043 12.905 9.8717 12.9068 11.4376Z" fill="black"/></svg>
                                            <span>Reply</span>
                                          </Link>
                                      </li>
                                    </ul>
                                  </div>
                              </div>
                            </div> 
                            <div className="replying-box d-flex gap-2">
                              <div className="img-box">
                                <Image src={eventsModal} alt=""></Image>
                              </div>
                              <div className="text-box">
                                  <div className="text-details">
                                    <h3>Ann Korkowski</h3>
                                    <p>On March 8th 2024 we celebrated our startup, The Event Community’s 3rd Birthday, and it was more than just a pa...</p>
                                    <ul className="d-flex align-items-center gap-2 justify-content-between">
                                      <li className="d-flex align-items-center gap-1">
                                          <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.41203 14.3736C8.18537 14.4536 7.81203 14.4536 7.58537 14.3736C5.65203 13.7136 1.33203 10.9602 1.33203 6.29356C1.33203 4.23356 2.99203 2.56689 5.0387 2.56689C6.25203 2.56689 7.32537 3.15356 7.9987 4.06023C8.67203 3.15356 9.75203 2.56689 10.9587 2.56689C13.0054 2.56689 14.6654 4.23356 14.6654 6.29356C14.6654 10.9602 10.3454 13.7136 8.41203 14.3736Z" stroke="#3D3D3D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                          <span>23.5k</span>
                                      </li>
                                      <li className="d-flex align-items-center gap-1">
                                          <Link href="" className="replay d-flex align-items-center gap-1">
                                            <svg width="14" height="15" viewBox="0 0 14 15" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.9068 11.4376C12.9068 11.6117 12.8376 11.7786 12.7146 11.9016C12.5915 12.0247 12.4246 12.0939 12.2505 12.0939C12.0765 12.0939 11.9095 12.0247 11.7865 11.9016C11.6634 11.7786 11.5943 11.6117 11.5943 11.4376C11.593 10.2197 11.1086 9.05198 10.2473 8.19077C9.38614 7.32956 8.21846 6.84516 7.00052 6.84385H3.33645L4.84145 8.34831C4.96474 8.47159 5.034 8.6388 5.034 8.81315C5.034 8.9875 4.96474 9.15471 4.84145 9.27799C4.71817 9.40128 4.55096 9.47054 4.37661 9.47054C4.20226 9.47054 4.03505 9.40128 3.91177 9.27799L1.28677 6.65299C1.22559 6.59203 1.17704 6.51958 1.14392 6.43981C1.1108 6.36004 1.09375 6.27452 1.09375 6.18815C1.09375 6.10178 1.1108 6.01626 1.14392 5.93649C1.17704 5.85672 1.22559 5.78427 1.28677 5.72331L3.91177 3.09831C3.97281 3.03726 4.04528 2.98884 4.12504 2.9558C4.2048 2.92277 4.29028 2.90576 4.37661 2.90576C4.46294 2.90576 4.54842 2.92277 4.62818 2.9558C4.70794 2.98884 4.78041 3.03726 4.84145 3.09831C4.9025 3.15935 4.95092 3.23182 4.98396 3.31158C5.017 3.39134 5.034 3.47682 5.034 3.56315C5.034 3.64948 5.017 3.73496 4.98396 3.81472C4.95092 3.89448 4.9025 3.96695 4.84145 4.02799L3.33645 5.53135H7.00052C8.56642 5.53309 10.0677 6.15591 11.1749 7.26317C12.2822 8.37043 12.905 9.8717 12.9068 11.4376Z" fill="black"/></svg>
                                            <span>Reply</span>
                                          </Link>
                                      </li>
                                    </ul>
                                  </div>
                              </div>
                            </div>
                          </div>
                        </div>
                    </div>
                  </div>
                  
                  <div className="replying-box d-flex gap-2">
                    <div className="img-box">
                      <Image src={eventsModal} alt=""></Image>
                    </div>
                    <div className="text-box">
                        <div className="text-details">
                          <h3>Ann Korkowski</h3>
                          <p>On March 8th 2024 we celebrated our startup, The Event Community’s 3rd Birthday, and it was more than just a pa...</p>
                          <ul className="d-flex align-items-center gap-2">
                            <li className="d-flex align-items-center gap-1">
                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M8.41203 14.3736C8.18537 14.4536 7.81203 14.4536 7.58537 14.3736C5.65203 13.7136 1.33203 10.9602 1.33203 6.29356C1.33203 4.23356 2.99203 2.56689 5.0387 2.56689C6.25203 2.56689 7.32537 3.15356 7.9987 4.06023C8.67203 3.15356 9.75203 2.56689 10.9587 2.56689C13.0054 2.56689 14.6654 4.23356 14.6654 6.29356C14.6654 10.9602 10.3454 13.7136 8.41203 14.3736Z" stroke="#3D3D3D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                <span>23.5k</span>
                            </li>
                            <li className="d-flex align-items-center gap-1">
                                <svg width="16" height="17" viewBox="0 0 16 17" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M5.66537 13.1668H5.33203C2.66536 13.1668 1.33203 12.5002 1.33203 9.16683V5.8335C1.33203 3.16683 2.66536 1.8335 5.33203 1.8335H10.6654C13.332 1.8335 14.6654 3.16683 14.6654 5.8335V9.16683C14.6654 11.8335 13.332 13.1668 10.6654 13.1668H10.332C10.1254 13.1668 9.92537 13.2668 9.7987 13.4335L8.7987 14.7668C8.3587 15.3535 7.6387 15.3535 7.1987 14.7668L6.1987 13.4335C6.09203 13.2868 5.84537 13.1668 5.66537 13.1668Z" stroke="#3D3D3D" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.66797 5.8335H11.3346" stroke="#3D3D3D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.66797 9.1665H8.66797" stroke="#3D3D3D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                              <span>3.3k</span>
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                </div>
                <Form>
                  <div className="d-flex align-items-center gap-2 button-box-submit">
                    <Form.Group className="mb-0 w-100" controlId="exampleForm.ControlInput1">
                      <Form.Label className="d-none">Email address</Form.Label>
                      <Form.Control type="txet" placeholder="Enter message here" className="w-100" />
                    </Form.Group>
                    <Button type="button" className="btn btn-submit border-0 bg-transparent p-0 m-0">
                      <svg width="40" height="41" viewBox="0 0 40 41" fill="none" xmlns="http://www.w3.org/2000/svg"><rect y="0.5" width="40" height="40" rx="20" fill="#652669"/><path d="M28.0781 13.9641C28.0781 13.9641 28.0781 13.9719 28.0781 13.9758L23.5312 28.9711C23.4624 29.2147 23.3207 29.4313 23.1252 29.5921C22.9297 29.7528 22.6897 29.8499 22.4374 29.8703C22.4015 29.8734 22.3656 29.875 22.3296 29.875C22.0932 29.8757 21.8615 29.8088 21.6619 29.6822C21.4623 29.5555 21.3031 29.3744 21.2031 29.1602L18.3593 23.3242C18.3309 23.2657 18.3214 23.1998 18.3321 23.1357C18.3429 23.0716 18.3735 23.0124 18.4195 22.9664L22.9445 18.4414C23.0567 18.3233 23.1184 18.1659 23.1163 18.0029C23.1142 17.84 23.0485 17.6842 22.9333 17.569C22.818 17.4537 22.6623 17.3881 22.4994 17.386C22.3364 17.3839 22.179 17.4456 22.0609 17.5578L17.5335 22.0828C17.4876 22.1288 17.4284 22.1594 17.3642 22.1701C17.3001 22.1809 17.2342 22.1714 17.1757 22.143L11.3343 19.3C11.1059 19.1904 10.9162 19.014 10.7903 18.7942C10.6644 18.5743 10.6082 18.3214 10.6293 18.0689C10.6504 17.8164 10.7478 17.5763 10.9084 17.3804C11.069 17.1845 11.2854 17.042 11.5288 16.9719L26.5242 12.425H26.5359C26.7494 12.365 26.975 12.3629 27.1896 12.4189C27.4042 12.4749 27.6 12.587 27.757 12.7436C27.9139 12.9003 28.0264 13.0959 28.0828 13.3104C28.1393 13.5248 28.1376 13.7504 28.0781 13.9641Z" fill="white"/></svg>
                    </Button>
                </div>
                </Form>
              </div>
            </div>
          </div>
        </Modal.Body>
    </Modal>
  )
}

export default ReplyingCommentModal