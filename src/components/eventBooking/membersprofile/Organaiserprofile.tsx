"use client";
import Link from 'next/link'
import React, { useState } from 'react'
import { Button, Dropdown } from 'react-bootstrap'
import OrganaiserprofileLeft from './OrganaiserprofileLeft';
import StoryDetails from './StoryDetails';
import Communities from './Communities';
import RecommendedYou from './RecommendedYou';
import SendingMessageRequestModal from './SendingMessageRequestModal';

const Organaiserprofile = () => {
    
    const [showReplying, setShowReplying] = useState(false);
 
    const handleReplying = () => {
        setShowReplying(true);
    };
        const handleCloseAll = () => {
        setShowReplying(false);
    };

  return (
    <div className='organaiser-profile-sec pb-4'>
        <div className='top-back-box d-flex align-items-center justify-content-between mb-4'>
            <div className='left-btn'>
                <Link href="" className='btn btn-back-btn p-0 m-0'>
                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="10" fill="white"/><path d="M17.57 13.9302L11.5 20.0002L17.57 26.0702" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M28.5019 20H11.6719" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                </Link>
            </div>
            <div className='right-chat-drop-box'>
                <ul className='d-flex align-items-center gap-2 list-unstyled m-0 p-0'>
                    <li>
                        <Button type='button' className='icons bg-transparent p-0 m-0 border-0' onClick={handleReplying}>
                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="20" fill="white"/><path d="M29.2081 10.8301C29.0919 10.7298 28.9505 10.6631 28.7992 10.6371C28.6479 10.6112 28.4923 10.627 28.3494 10.683L9.34998 18.1183C9.08071 18.223 8.85275 18.4123 8.70041 18.6578C8.54806 18.9033 8.47959 19.1916 8.50529 19.4793C8.53098 19.7671 8.64947 20.0387 8.8429 20.2533C9.03633 20.4679 9.29423 20.6139 9.57779 20.6692L14.5006 21.6358V27.1248C14.4996 27.4238 14.5885 27.7162 14.7556 27.9641C14.9228 28.212 15.1606 28.404 15.4381 28.5151C15.7152 28.6283 16.02 28.6555 16.3127 28.5931C16.6055 28.5307 16.8727 28.3817 17.0797 28.1655L19.4534 25.7036L23.2194 28.9998C23.4911 29.2408 23.8415 29.3742 24.2047 29.3748C24.3638 29.3747 24.522 29.3497 24.6734 29.3008C24.9209 29.2222 25.1434 29.0803 25.3189 28.889C25.4944 28.6977 25.6168 28.4637 25.6737 28.2105L29.479 11.6561C29.5131 11.5068 29.5058 11.351 29.4581 11.2055C29.4104 11.06 29.324 10.9303 29.2081 10.8301ZM23.4762 14.2051L15.0772 20.2201L10.4272 19.308L23.4762 14.2051ZM16.0006 27.1248V22.6736L18.3247 24.7117L16.0006 27.1248ZM24.2065 27.8748L16.4553 21.078L27.6115 13.082L24.2065 27.8748Z" fill="#78297F"/></svg>
                        </Button>
                    </li>
                    <li>
                        <Dropdown className="cust-dropdown-box">
                            <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="20" fill="white"/><path d="M22.625 20C22.625 20.5192 22.471 21.0267 22.1826 21.4584C21.8942 21.8901 21.4842 22.2265 21.0045 22.4252C20.5249 22.6239 19.9971 22.6758 19.4879 22.5746C18.9787 22.4733 18.511 22.2233 18.1438 21.8562C17.7767 21.489 17.5267 21.0213 17.4254 20.5121C17.3242 20.0029 17.3761 19.4751 17.5748 18.9955C17.7735 18.5158 18.11 18.1058 18.5416 17.8174C18.9733 17.529 19.4808 17.375 20 17.375C20.6962 17.375 21.3639 17.6516 21.8562 18.1438C22.3484 18.6361 22.625 19.3038 22.625 20ZM20 15.125C20.5192 15.125 21.0267 14.971 21.4584 14.6826C21.8901 14.3942 22.2265 13.9842 22.4252 13.5045C22.6239 13.0249 22.6758 12.4971 22.5746 11.9879C22.4733 11.4787 22.2233 11.011 21.8562 10.6438C21.489 10.2767 21.0213 10.0267 20.5121 9.92544C20.0029 9.82415 19.4751 9.87614 18.9955 10.0748C18.5158 10.2735 18.1058 10.61 17.8174 11.0416C17.529 11.4733 17.375 11.9808 17.375 12.5C17.375 13.1962 17.6516 13.8639 18.1438 14.3562C18.6361 14.8484 19.3038 15.125 20 15.125ZM20 24.875C19.4808 24.875 18.9733 25.029 18.5416 25.3174C18.11 25.6058 17.7735 26.0158 17.5748 26.4955C17.3761 26.9751 17.3242 27.5029 17.4254 28.0121C17.5267 28.5213 17.7767 28.989 18.1438 29.3562C18.511 29.7233 18.9787 29.9733 19.4879 30.0746C19.9971 30.1758 20.5249 30.1239 21.0045 29.9252C21.4842 29.7265 21.8942 29.3901 22.1826 28.9584C22.471 28.5267 22.625 28.0192 22.625 27.5C22.625 26.8038 22.3484 26.1361 21.8562 25.6438C21.3639 25.1516 20.6962 24.875 20 24.875Z" fill="black"/></svg>
                            </Dropdown.Toggle>

                            <Dropdown.Menu align="end">
                                <Dropdown.Item href="#/action-1">Action</Dropdown.Item>
                                <Dropdown.Item href="#/action-2">Another action</Dropdown.Item>
                                <Dropdown.Item href="#/action-3">Something else</Dropdown.Item>
                            </Dropdown.Menu>
                        </Dropdown>
                    </li>
                </ul>
            </div>
        </div>
        <div className='bottom-organaiser-sec'>
            <div className='row'>
                <div className='col-xl-4 col-lg-5'>
                    <div className='box-card p-4 mb-3'>
                        <OrganaiserprofileLeft />
                    </div>
                    <div className='box-card p-4 mb-3'>
                        <Communities />
                    </div>
                    <div className='box-card p-4 mb-3'>
                        <RecommendedYou />
                    </div>
                </div>
                <div className='col-xl-8 col-lg-7'>
                    <div className='box-card p-4'>
                        <StoryDetails />
                    </div>
                </div>
            </div>
        </div>
        <SendingMessageRequestModal show={showReplying} handleClose={handleCloseAll} />
    </div>
  )
}

export default Organaiserprofile