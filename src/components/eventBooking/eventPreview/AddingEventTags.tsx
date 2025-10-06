"use client";
import React, { useEffect, useRef, useState } from 'react';
import Image from "next/image";
import Modal from 'react-bootstrap/Modal';

import { Form, Button, Dropdown } from 'react-bootstrap';
import '../../../app/flags.css'
import LanguageSwitcherCountryName from '@/app/LanguageSwitcherCountryName'
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';

const AddingEventTags = ({ show, handleClose }: any) => {
   
    return (
        <Modal show={show} onHide={handleClose} centered className="event-tag-modal common-modal-sec w-800 pt-4">
            <Modal.Header>
                <Button variant="close-btn" onClick={handleClose}>
                    <Image src={CloseModal} alt="" />
                </Button>
            </Modal.Header>
            <Modal.Body className="common-modal-body p-0  pb-3 border-bottom">
                <div className="modal-content-inner">
                    <h2>Event Tags</h2>
                    <p>Select whichever tags specified your event it will help users to reach your event much faster.</p>
                </div>
                    <div className='row pt-4'>
                        <div className='col-md-12'>
                                <div className="form-group mb-24">
                                    
                                    <div className='interests-box interests-box-border'>
                                        <ul className='d-flex align-items-center gap-3 flex-wrap list-unstyled p-0 m-0'>
                                            <li>
                                                <Link className='btn btb-white' href="">#SocialVibes</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#MeetAndMingle</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#SoundOn</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#GoodTimesTogether</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#GameOn</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white active-btb' href="">#LiveBeats</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white active-btb' href="">#LiveVibes</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#MusicMoodOn</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#CommunityFun</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#FriendsGamesBeats</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#GoodTimesTogether</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#SocialVibes</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#LiveBeats</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#LiveVibes</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white active-btb' href="">#MusicMoodOn</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#CommunityFun</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#FriendsGamesBeats</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white active-btb' href="">#MeetAndMingle</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#GameOn</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#SoundOn</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#GoodTimesTogether</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#LiveBeats</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#LiveVibes</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white active-btb' href="">#MusicMoodOn</Link>
                                            </li>
                                            <li>
                                                <Link className='btn btb-white' href="">#CommunityFun</Link>
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div> 
                    </div>
            </Modal.Body>
            <Modal.Footer className="modal-footer-box justify-content-end border-top px-0 pb-0">
                <button className='btn btn-primary'>Save Prefrences</button>
            </Modal.Footer>
        </Modal>
    );
};

export default AddingEventTags;
