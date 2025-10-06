"use client";
import React, { useState } from 'react'
import GetAppsDownload from '../GetAppsDownload'
import Link from 'next/link'
import { Dropdown } from 'react-bootstrap'
import DetailsIconsList from './DetailsIconsList';
import CommunityDetailsTabs from './CommunityDetailsTabs';
import DetailsIfnotJoinedYet from './DetailsIfnotJoinedYet';
import ReportAdModal from './ReportAdModal';
import ShareProfileModal from './ShareProfileModal';
import BlockUserCnfrrmationModal from './BlockUserCnfrrmationModal';


const Home = () => {
        
            const [showAddExperience, setShowAddExperience] = useState(false);
            const [showShare, setShowShare] = useState(false);
            const [showBlockUser, setShowBlockUser] = useState(false);
        
            const handleAddExperience = () => {
                setShowAddExperience(true);
            };
           
            const handleShare = () => {
                setShowShare(true);
            };

            const handleBlockUser = () => {
                setShowBlockUser(true);
            };
           
            const handleCloseAll = () => {
                setShowAddExperience(false);
                setShowShare(false);
                setShowBlockUser(false);
            };
    


    return (
        <div className='wrapper-main'>
            <div className='container min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='banner-bg-box banner-events'>
                        <div className='top-back-box px-40 pt-4 top-bg-img-box d-flex flex-md-nowrap flex-wrap align-items-center justify-content-between mb-4 gap-2'>
                            <div className='left-btn'>
                                <Link href="" className='btn btn-back-btn p-0 m-0 d-flex align-items-center gap-2 '>
                                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="10" fill="white"/><path d="M17.57 13.9302L11.5 20.0002L17.57 26.0702" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M28.5019 20H11.6719" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    <span className='d-block text-white'>Profile</span>
                                </Link>
                            </div>
                            <div className="right-btn">
                                <div className="right-box">
                                    <Dropdown className="cust-dropdown-box">
                                        <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="20" fill="white"/><path d="M22.625 20C22.625 20.5192 22.471 21.0267 22.1826 21.4584C21.8942 21.8901 21.4842 22.2265 21.0045 22.4252C20.5249 22.6239 19.9971 22.6758 19.4879 22.5746C18.9787 22.4733 18.511 22.2233 18.1438 21.8562C17.7767 21.489 17.5267 21.0213 17.4254 20.5121C17.3242 20.0029 17.3761 19.4751 17.5748 18.9955C17.7735 18.5158 18.11 18.1058 18.5416 17.8174C18.9733 17.529 19.4808 17.375 20 17.375C20.6962 17.375 21.3639 17.6516 21.8562 18.1438C22.3484 18.6361 22.625 19.3038 22.625 20ZM20 15.125C20.5192 15.125 21.0267 14.971 21.4584 14.6826C21.8901 14.3942 22.2265 13.9842 22.4252 13.5045C22.6239 13.0249 22.6758 12.4971 22.5746 11.9879C22.4733 11.4787 22.2233 11.011 21.8562 10.6438C21.489 10.2767 21.0213 10.0267 20.5121 9.92544C20.0029 9.82415 19.4751 9.87614 18.9955 10.0748C18.5158 10.2735 18.1058 10.61 17.8174 11.0416C17.529 11.4733 17.375 11.9808 17.375 12.5C17.375 13.1962 17.6516 13.8639 18.1438 14.3562C18.6361 14.8484 19.3038 15.125 20 15.125ZM20 24.875C19.4808 24.875 18.9733 25.029 18.5416 25.3174C18.11 25.6058 17.7735 26.0158 17.5748 26.4955C17.3761 26.9751 17.3242 27.5029 17.4254 28.0121C17.5267 28.5213 17.7767 28.989 18.1438 29.3562C18.511 29.7233 18.9787 29.9733 19.4879 30.0746C19.9971 30.1758 20.5249 30.1239 21.0045 29.9252C21.4842 29.7265 21.8942 29.3901 22.1826 28.9584C22.471 28.5267 22.625 28.0192 22.625 27.5C22.625 26.8038 22.3484 26.1361 21.8562 25.6438C21.3639 25.1516 20.6962 24.875 20 24.875Z" fill="black"/></svg>
                                        </Dropdown.Toggle>

                                        <Dropdown.Menu align="end">
                                            <Dropdown.Item href="#/action-1" className=' bg-transparent text-black d-flex align-items-center gap-2 p-2' onClick={handleShare}>
                                                <svg width="17" height="20" viewBox="0 0 17 20" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M6 10C6 10.663 5.73661 11.2989 5.26777 11.7678C4.79893 12.2366 4.16304 12.5 3.5 12.5C2.83696 12.5 2.20107 12.2366 1.73223 11.7678C1.26339 11.2989 1 10.663 1 10C1 9.33696 1.26339 8.70107 1.73223 8.23223C2.20107 7.76339 2.83696 7.5 3.5 7.5C4.16304 7.5 4.79893 7.76339 5.26777 8.23223C5.73661 8.70107 6 9.33696 6 10Z" stroke="#262626" stroke-width="1.5"/><path d="M11 4.5L6 8M11 15.5L6 12" stroke="#262626" stroke-width="1.5" stroke-linecap="round"/><path d="M16 16.5C16 17.163 15.7366 17.7989 15.2678 18.2678C14.7989 18.7366 14.163 19 13.5 19C12.837 19 12.2011 18.7366 11.7322 18.2678C11.2634 17.7989 11 17.163 11 16.5C11 15.837 11.2634 15.2011 11.7322 14.7322C12.2011 14.2634 12.837 14 13.5 14C14.163 14 14.7989 14.2634 15.2678 14.7322C15.7366 15.2011 16 15.837 16 16.5ZM16 3.5C16 4.16304 15.7366 4.79893 15.2678 5.26777C14.7989 5.73661 14.163 6 13.5 6C12.837 6 12.2011 5.73661 11.7322 5.26777C11.2634 4.79893 11 4.16304 11 3.5C11 2.83696 11.2634 2.20107 11.7322 1.73223C12.2011 1.26339 12.837 1 13.5 1C14.163 1 14.7989 1.26339 15.2678 1.73223C15.7366 2.20107 16 2.83696 16 3.5Z" stroke="#262626" stroke-width="1.5"/></svg>
                                                <span>Share Profile </span>
                                            </Dropdown.Item>
                                            <Dropdown.Item href="#/action-2" className=' bg-transparent text-black d-flex align-items-center gap-2 p-2'   onClick={handleAddExperience}>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 9.59961V13.6004" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.0011 19.5296H7.15217C4.37563 19.5296 3.2154 17.5452 4.55967 15.1207L7.05615 10.6239L9.40862 6.39903C10.8329 3.83053 13.1694 3.83053 14.5936 6.39903L16.9461 10.6319L19.4426 15.1287C20.7868 17.5532 19.6186 19.5376 16.8501 19.5376H12.0011V19.5296Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.9961 16.002H12.0033" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                <span>Report User</span>
                                            </Dropdown.Item>
                                            <Dropdown.Item href="#/action-3" className=' bg-transparent text-black d-flex align-items-center gap-2 p-2'  onClick={handleBlockUser}>
                                                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9 17C13.4183 17 17 13.4183 17 9C17 4.58172 13.4183 1 9 1C4.58172 1 1 4.58172 1 9C1 13.4183 4.58172 17 9 17Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M4.19922 13.8005L14.4392 3.56055" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                <span>Block User</span>
                                            </Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className='details-yet-sec position-relative'>
                        <DetailsIfnotJoinedYet />
                        <DetailsIconsList />
                    </div>
                    <div className='bg-gray'>
                        <div className='position-relative '>
                            <CommunityDetailsTabs />
                        </div>
                    </div>
                </div>
            </div>
            
            <ReportAdModal show={showAddExperience} handleClose={handleCloseAll} />
            <ShareProfileModal show={showShare} handleClose={handleCloseAll} />
            <BlockUserCnfrrmationModal show={showBlockUser} handleClose={handleCloseAll}/>
        </div>
    )
}

export default Home
