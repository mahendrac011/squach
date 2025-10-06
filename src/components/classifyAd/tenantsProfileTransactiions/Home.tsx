"use client";
import React, { useState } from 'react'
import GetAppsDownload from '../GetAppsDownload'
import Link from 'next/link'
import { Dropdown } from 'react-bootstrap'
import DetailsIconsList from './DetailsIconsList';
import CommunityDetailsTabs from './CommunityDetailsTabs';
import DetailsIfnotJoinedYet from './DetailsIfnotJoinedYet';
import SendRentReminderModal from './SendRentReminderModal';
import InitiateSettlementProcessModal from './InitiateSettlementProcessModal';


const Home = () => {
        
            const [showReminder, setShowReminder] = useState(false);
            const [showInitiate, setShowInitiate] = useState(false);
        
            const handleReminder = () => {
                setShowReminder(true);
            };
            const handleInitiate = () => {
                setShowInitiate(true);
            };
           
            const handleCloseAll = () => {
                setShowReminder(false);
                setShowInitiate(false);
            };
    
    return (
        <div className='wrapper-main'>
            <div className='container min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='banner-bg-box banner-profile-bulding'>
                        <div className='top-back-box px-40 pt-4 top-bg-img-box d-flex flex-md-nowrap flex-wrap align-items-center justify-content-between mb-4 gap-2'>
                            <div className='left-btn'>
                                <Link href="" className='btn btn-back-btn p-0 m-0 d-flex align-items-center gap-2 '>
                                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="10" fill="white"/><path d="M17.57 13.9302L11.5 20.0002L17.57 26.0702" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M28.5019 20H11.6719" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                    <span className='d-block text-white'>Tenants Profile</span>
                                </Link>
                            </div>
                            <div className="right-btn">
                                <div className="right-box">
                                    <Dropdown className="cust-dropdown-box">
                                        <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="20" fill="white"/><path d="M22.625 20C22.625 20.5192 22.471 21.0267 22.1826 21.4584C21.8942 21.8901 21.4842 22.2265 21.0045 22.4252C20.5249 22.6239 19.9971 22.6758 19.4879 22.5746C18.9787 22.4733 18.511 22.2233 18.1438 21.8562C17.7767 21.489 17.5267 21.0213 17.4254 20.5121C17.3242 20.0029 17.3761 19.4751 17.5748 18.9955C17.7735 18.5158 18.11 18.1058 18.5416 17.8174C18.9733 17.529 19.4808 17.375 20 17.375C20.6962 17.375 21.3639 17.6516 21.8562 18.1438C22.3484 18.6361 22.625 19.3038 22.625 20ZM20 15.125C20.5192 15.125 21.0267 14.971 21.4584 14.6826C21.8901 14.3942 22.2265 13.9842 22.4252 13.5045C22.6239 13.0249 22.6758 12.4971 22.5746 11.9879C22.4733 11.4787 22.2233 11.011 21.8562 10.6438C21.489 10.2767 21.0213 10.0267 20.5121 9.92544C20.0029 9.82415 19.4751 9.87614 18.9955 10.0748C18.5158 10.2735 18.1058 10.61 17.8174 11.0416C17.529 11.4733 17.375 11.9808 17.375 12.5C17.375 13.1962 17.6516 13.8639 18.1438 14.3562C18.6361 14.8484 19.3038 15.125 20 15.125ZM20 24.875C19.4808 24.875 18.9733 25.029 18.5416 25.3174C18.11 25.6058 17.7735 26.0158 17.5748 26.4955C17.3761 26.9751 17.3242 27.5029 17.4254 28.0121C17.5267 28.5213 17.7767 28.989 18.1438 29.3562C18.511 29.7233 18.9787 29.9733 19.4879 30.0746C19.9971 30.1758 20.5249 30.1239 21.0045 29.9252C21.4842 29.7265 21.8942 29.3901 22.1826 28.9584C22.471 28.5267 22.625 28.0192 22.625 27.5C22.625 26.8038 22.3484 26.1361 21.8562 25.6438C21.3639 25.1516 20.6962 24.875 20 24.875Z" fill="black"/></svg>
                                        </Dropdown.Toggle>

                                        <Dropdown.Menu align="end" className='p-2'>
                                            <Dropdown.Item href="#/action-1" className='d-flex align-items-center gap-2 p-2 bg-transparent text-black text-decoration-none' >
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M19.0013 5H5.0013C3.71264 5 2.66797 6.04467 2.66797 7.33333V16.6667C2.66797 17.9553 3.71264 19 5.0013 19H19.0013C20.29 19 21.3346 17.9553 21.3346 16.6667V7.33333C21.3346 6.04467 20.29 5 19.0013 5Z" stroke="#262626" stroke-width="1.5"/><path d="M2.66797 8.5L10.9583 12.6452C11.2822 12.807 11.6393 12.8913 12.0013 12.8913C12.3634 12.8913 12.7204 12.807 13.0443 12.6452L21.3346 8.5" stroke="#262626" stroke-width="1.5"/></svg>
                                                <span>Message </span>
                                            </Dropdown.Item>
                                            <Dropdown.Item href="#/action-2" className='d-flex align-items-center gap-2 p-2 bg-transparent text-black text-decoration-none' onClick={handleInitiate}>
                                               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2 14V22M2 20.6667H16.6667C16.6667 19.9594 16.3857 19.2811 15.8856 18.781C15.3855 18.281 14.7072 18 14 18H10.6667M10.6667 18C10.6667 17.2928 10.3857 16.6145 9.88562 16.1144C9.38552 15.6143 8.70724 15.3333 8 15.3333H2M10.6667 18H7.33333M7.22667 2H20.7733C21.1018 2.00468 21.4152 2.13908 21.645 2.37387C21.8748 2.60867 22.0024 2.92481 22 3.25333V10.9689C22.0024 11.2974 21.8748 11.6136 21.645 11.8483C21.4152 12.0831 21.1018 12.2175 20.7733 12.2222H7.22667C6.89817 12.2175 6.58484 12.0831 6.35505 11.8483C6.12525 11.6136 5.99762 11.2974 6 10.9689V3.25333C5.99762 2.92481 6.12525 2.60867 6.35505 2.37387C6.58484 2.13908 6.89817 2.00468 7.22667 2Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M8.44531 4.88867H9.77865M18.2231 9.33312H19.5564M12.0009 7.11089C12.0009 7.64133 12.2116 8.15003 12.5867 8.52511C12.9617 8.90018 13.4704 9.11089 14.0009 9.11089C14.5313 9.11089 15.04 8.90018 15.4151 8.52511C15.7902 8.15003 16.0009 7.64133 16.0009 7.11089C16.0009 6.58046 15.7902 6.07175 15.4151 5.69668C15.04 5.32161 14.5313 5.11089 14.0009 5.11089C13.4704 5.11089 12.9617 5.32161 12.5867 5.69668C12.2116 6.07175 12.0009 6.58046 12.0009 7.11089Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                <span>Initiate settlement</span>
                                            </Dropdown.Item>
                                            <Dropdown.Item href="#/action-3" className='d-flex align-items-center gap-2 p-2 bg-transparent text-black text-decoration-none' onClick={handleReminder}>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12.0186 2.91016C8.70862 2.91016 6.01862 5.60016 6.01862 8.91016V11.8002C6.01862 12.4102 5.75862 13.3402 5.44862 13.8602L4.29862 15.7702C3.58862 16.9502 4.07862 18.2602 5.37862 18.7002C9.68862 20.1402 14.3386 20.1402 18.6486 18.7002C19.8586 18.3002 20.3886 16.8702 19.7286 15.7702L18.5786 13.8602C18.2786 13.3402 18.0186 12.4102 18.0186 11.8002V8.91016C18.0186 5.61016 15.3186 2.91016 12.0186 2.91016Z" stroke="#262626" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round"/><path d="M13.868 3.20141C13.558 3.11141 13.238 3.04141 12.908 3.00141C11.948 2.88141 11.028 2.95141 10.168 3.20141C10.458 2.46141 11.178 1.94141 12.018 1.94141C12.858 1.94141 13.578 2.46141 13.868 3.20141Z" stroke="#262626" stroke-width="1.5" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M15.0195 19.0605C15.0195 20.7105 13.6695 22.0605 12.0195 22.0605C11.1995 22.0605 10.4395 21.7205 9.89953 21.1805C9.35953 20.6405 9.01953 19.8805 9.01953 19.0605" stroke="#262626" stroke-width="1.5" stroke-miterlimit="10"/></svg>
                                                <span>Send Rent Reminder</span>
                                            </Dropdown.Item>
                                            <Dropdown.Item href="#/action-3" className='d-flex align-items-center gap-2 p-2 bg-transparent text-black text-decoration-none'>
                                               <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M9.23033 20.8824H6.26667C5.66551 20.8824 5.08897 20.6468 4.66389 20.2276C4.23881 19.8085 4 19.2399 4 18.6471V5.23529C4 4.64246 4.23881 4.0739 4.66389 3.6547C5.08897 3.2355 5.66551 3 6.26667 3H15.3333C15.9345 3 16.511 3.2355 16.9361 3.6547C17.3612 4.0739 17.6 4.64246 17.6 5.23529V14.1765M14.2 19.7647L16.4667 22L21 17.5294M8.53333 7.47059H13.0667M8.53333 11.9412H10.8" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                <span className='d-flex align-items-center'>Move  In Checklist <span className='text-green ms-1'> Verified </span></span>
                                            </Dropdown.Item>
                                            <Dropdown.Item href="#/action-3" className='d-flex align-items-center gap-2 p-2 bg-transparent text-black text-decoration-none'>
                                                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M12 9.59961V13.6004" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M12.0011 19.5296H7.15217C4.37563 19.5296 3.2154 17.5452 4.55967 15.1207L7.05615 10.6239L9.40862 6.39903C10.8329 3.83053 13.1694 3.83053 14.5936 6.39903L16.9461 10.6319L19.4426 15.1287C20.7868 17.5532 19.6186 19.5376 16.8501 19.5376H12.0011V19.5296Z" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M11.9961 16.002H12.0033" stroke="#262626" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                                <span>Report Tenant</span>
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

            <SendRentReminderModal show={showReminder} handleClose={handleCloseAll}/>
            <InitiateSettlementProcessModal show={showInitiate} handleClose={handleCloseAll}/>

            {/* <ReportAdModal show={showAddExperience} handleClose={handleCloseAll} />
            <ShareProfileModal show={showShare} handleClose={handleCloseAll} />
            <BlockUserCnfrrmationModal show={showBlockUser} handleClose={handleCloseAll}/> */}
        </div>
    )
}

export default Home
