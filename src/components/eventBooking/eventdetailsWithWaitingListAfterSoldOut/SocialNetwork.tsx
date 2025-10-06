"use client";
import Image from "next/image";
import React, { useState } from 'react'
import EventsNetwork01 from '../../../../public/images/events-network-01.png'
import EventsNetwork02 from '../../../../public/images/events-network-02.png'
import EventsNetwork03 from '../../../../public/images/events-network-03.png'
import EventsNetwork04 from '../../../../public/images/events-network-04.png'
import Link from "next/link";
import ConfirmationjoiningWaitingListModal from "./ConfirmationjoiningWaitingListModal";
import EventWaitingListUsersModal from "./EventWaitingListUsersModal";


const SocialNetwork = () => {
    const [showAddExperience, setShowAddExperience] = useState(false);
    const [showListUsers, setShowListUsers] = useState(false);

    const handleAddExperience = () => {
        setShowAddExperience(true);
    };

    const handleListUsers = () => {
        setShowListUsers(true);
    };
   
    const handleCloseAll = () => {
        setShowAddExperience(false);
        setShowListUsers(false);
    };
    
  return (
    <div className='social-network px-40'>
        <h2>Unity Social Network</h2>
        <p>3a Justice E.P. Sowah Ave, Accra, Ghana</p>
        <div className='social-network-list'>
            <div className='row'>
                <div className='col-lg-3 col-md-6 mb-4'>
                    <div className='d-flex align-items-center gap-2'>
                        <div className='icons'>
                            <Image src={EventsNetwork01} alt=""></Image>
                        </div>
                        <div className='text'>
                            <p>Monday, June 24, 2025 <span className="d-block">From <span className="text-purple"> 08:00PM  </span>to <span className="text-purple">02:00AM</span></span></p>
                        </div>
                    </div>
                </div>
                <div className='col-lg-3 col-md-6 mb-4'>
                    <div className='d-flex align-items-center gap-2'>
                        <div className='icons'>
                            <Image src={EventsNetwork02} alt=""></Image>
                        </div>
                        <div className='text'>
                            <p><span className="text-purple">Privet Event </span> <span className="d-block">For Community Members only </span></p>
                        </div>
                    </div>
                </div>
                <div className='col-lg-3 col-md-6 mb-4'>
                    <div className='d-flex align-items-center gap-2'>
                        <div className='icons'>
                            <Image src={EventsNetwork03} alt=""></Image>
                        </div>
                        <div className='text'>
                            <p><span className="text-purple">Physical Event </span> <span className="d-block">Meetup, Activity & Music </span></p>
                        </div>
                    </div>
                </div>
                <div className='col-lg-3 col-md-6 mb-4'>
                    <div className='d-flex align-items-center gap-2'>
                        <div className='icons'>
                            <Image src={EventsNetwork04} alt=""></Image>
                        </div>
                        <div className='text'>
                            <p><span className="text-purple">05 Seats Booked </span> <span className="d-block">(Silver Section) A1, A2, A3, B1, B2 </span></p>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="book-details-bottom d-flex align-items-end gap-2 justify-content-between flex-md-nowrap flex-wrap  width-btn-change">
            <div className="left-booking">
                <div className="d-flex align-items-center gap-2 justify-content-between">
                    <div className="left-text">
                        <h6>Are yo interested in this?</h6>
                        <p>2 friends <strong> plus </strong> 54 others <strong>are interested in this.</strong></p>
                    </div>
                    <div className="right-icons">
                        <Link href="" className="intrested-btn">
                            <svg width="30" height="31" viewBox="0 0 30 31" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.34961 23.4371L13.2246 26.4371C13.7246 26.9371 14.8496 27.1871 15.5996 27.1871H20.3496C21.8496 27.1871 23.4746 26.0621 23.8496 24.5621L26.8496 15.4371C27.4746 13.6871 26.3496 12.1871 24.4746 12.1871H19.4746C18.7246 12.1871 18.0996 11.5621 18.2246 10.6871L18.8496 6.68709C19.0996 5.56209 18.3496 4.31209 17.2246 3.93709C16.2246 3.56209 14.9746 4.06209 14.4746 4.81209L9.34961 12.4371" stroke="#3D3D3D" stroke-width="1.5" stroke-miterlimit="10"/><path d="M2.97461 23.4375V11.1875C2.97461 9.4375 3.72461 8.8125 5.47461 8.8125H6.72461C8.47461 8.8125 9.22461 9.4375 9.22461 11.1875V23.4375C9.22461 25.1875 8.47461 25.8125 6.72461 25.8125H5.47461C3.72461 25.8125 2.97461 25.1875 2.97461 23.4375Z" stroke="#3D3D3D" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                        </Link>
                    </div>
                </div>
            </div>
            <div className="right-booking">
                <ul className="d-flex align-items-center gap-2 list-unstyled p-0 m-0 ">
                      <li>
                        <Link href="" className="btn btn-grey text-purple" onClick={handleListUsers}>View Waiting List</Link>
                    </li>
                    <li>
                        <Link href="" className="btn btn-primary" onClick={handleAddExperience}>Join Waiting List</Link>
                    </li>
                </ul>
            </div>
        </div>
        
        <ConfirmationjoiningWaitingListModal show={showAddExperience} handleClose={handleCloseAll} />
        <EventWaitingListUsersModal show={showListUsers} handleClose={handleCloseAll}/>
    </div>
  )
}

export default SocialNetwork