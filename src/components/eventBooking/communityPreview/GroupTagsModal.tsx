"use client";
import React from 'react';
import Image from "next/image";
import { Modal, Button, Form } from 'react-bootstrap';
import CloseModal from "../../../../public/images/close-modal.png";
import Link from 'next/link';


const GroupTagsModal = ({ show, handleClose }: any) => {
  return (
    <>
    <Modal show={show} onHide={handleClose} centered className="send-request-massage modal-small-sec common-modal-sec w-800 pt-4">
      <Modal.Header className="border-0">
        <Button variant="link" className="btn btn-close-btn" onClick={handleClose}>
          <Image src={CloseModal} alt="Close" />
        </Button>
      </Modal.Header>

      <Modal.Body className="common-modal-body p-0">
        <div className="modal-content-inner">
            <h2>Group Tags</h2>
            <p>Add Rules for all the group members it will be public for all the users</p>
        
            <div className="form-group mb-24 mt-4">
                <div className='interests-box'>
                    <ul className='d-flex align-items-center gap-2 flex-wrap list-unstyled p-0 m-0'>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#SocialVibes</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#MeetAndMingle</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#SoundOn</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#GoodTimesTogether</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#GameOn</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border active-btn-border' href="">#LiveBeats</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border active-btn-border' href="">#LiveVibes</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#MusicMoodOn</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#CommunityFun</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#FriendsGamesBeats</Link>
                        </li>
                          <li>
                            <Link className='btn btb-white btn-border' href="">#SocialVibes</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#MeetAndMingle</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#SoundOn</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#GoodTimesTogether</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#GameOn</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border active-btn-border' href="">#LiveBeats</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border active-btn-border' href="">#LiveBeats</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border active-btn-border' href="">#LiveVibes</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#MusicMoodOn</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#CommunityFun</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#FriendsGamesBeats</Link>
                        </li>
                          <li>
                            <Link className='btn btb-white btn-border' href="">#SocialVibes</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#MeetAndMingle</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#SoundOn</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#GoodTimesTogether</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border' href="">#GameOn</Link>
                        </li>
                        <li>
                            <Link className='btn btb-white btn-border active-btn-border' href="">#LiveBeats</Link>
                        </li>
                    </ul>
                </div>
            </div>

        </div>
      </Modal.Body>
    <hr />
      <Modal.Footer className="footer-step-form modal-footer-box d-flex align-items-center gap-2 justify-content-md-end justify-content-center p-0 m-0">
        {/* <Button type='button' className="btn btn-grey m-0" onClick={handleClose}> Cancel </Button> */}
        <Button type='button' className='btn btn-primary'> Save Preference </Button>
      </Modal.Footer>
    </Modal>
    </>
  )
}

export default GroupTagsModal