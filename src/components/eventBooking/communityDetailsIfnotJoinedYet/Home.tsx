"use client";
import React, { useState } from 'react'
import GetAppsDownload from '../GetAppsDownload'
import Link from 'next/link'
import { Dropdown } from 'react-bootstrap'
import DetailsIfnotJoinedYet from './DetailsIfnotJoinedYet';
import DetailsIconsList from './DetailsIconsList';
import WelcomeBox from './WelcomeBox';
import CommunityRules from './CommunityRules';
import CommunityYetRight from './CommunityYetRight';
import CommunityAdmins from './CommunityAdmins';
import TagsCommunity from './TagsCommunity';
import SuggestedCommunities from './SuggestedCommunities';
import ReportCommunityModal from './ReportCommunityModal';
import LeavingCommunityConfirmation from './LeavingCommunityConfirmation';
import CustomCalendar from './CustomCalendar';


const Home = () => {
    const [showReport, setShowReport] = useState(false);
    const [showLeaving, setShowLeaving] = useState(false);
    const [showCalendar, setShowCalendar] = useState(false);

    const handleReport = () => {
        setShowReport(true);
    };
     const handleLeaving = () => {
        setShowLeaving(true);
    };
     const handleCalendar = () => {
        setShowCalendar(true);
    };
    
    const handleCloseAll = () => {
        setShowReport(false);
        setShowLeaving(false);
        setShowCalendar(false)
    };


    
    

    return (
        <div className='wrapper-main'>
            <div className='container min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box'>
                    <div className='banner-bg-box'>
                        <div className='top-back-box px-40 pt-4 top-bg-img-box d-flex flex-md-nowrap flex-wrap align-items-center justify-content-between mb-4 gap-2'>
                            <div className='left-btn'>
                                <Link href="" className='btn btn-back-btn p-0 m-0 d-flex align-items-center gap-2'>
                                    <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="10" fill="white"/><path d="M17.57 13.9302L11.5 20.0002L17.57 26.0702" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M28.5019 20H11.6719" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                </Link>
                            </div>
                            <div className="right-btn">
                                <div className="right-box">
                                    <Dropdown className="cust-dropdown-box">
                                        <Dropdown.Toggle id="dropdown-autoclose-true" className=" bg-transparent border-0 p-0 m-0">
                                                <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="20" fill="white"/><path d="M22.625 20C22.625 20.5192 22.471 21.0267 22.1826 21.4584C21.8942 21.8901 21.4842 22.2265 21.0045 22.4252C20.5249 22.6239 19.9971 22.6758 19.4879 22.5746C18.9787 22.4733 18.511 22.2233 18.1438 21.8562C17.7767 21.489 17.5267 21.0213 17.4254 20.5121C17.3242 20.0029 17.3761 19.4751 17.5748 18.9955C17.7735 18.5158 18.11 18.1058 18.5416 17.8174C18.9733 17.529 19.4808 17.375 20 17.375C20.6962 17.375 21.3639 17.6516 21.8562 18.1438C22.3484 18.6361 22.625 19.3038 22.625 20ZM20 15.125C20.5192 15.125 21.0267 14.971 21.4584 14.6826C21.8901 14.3942 22.2265 13.9842 22.4252 13.5045C22.6239 13.0249 22.6758 12.4971 22.5746 11.9879C22.4733 11.4787 22.2233 11.011 21.8562 10.6438C21.489 10.2767 21.0213 10.0267 20.5121 9.92544C20.0029 9.82415 19.4751 9.87614 18.9955 10.0748C18.5158 10.2735 18.1058 10.61 17.8174 11.0416C17.529 11.4733 17.375 11.9808 17.375 12.5C17.375 13.1962 17.6516 13.8639 18.1438 14.3562C18.6361 14.8484 19.3038 15.125 20 15.125ZM20 24.875C19.4808 24.875 18.9733 25.029 18.5416 25.3174C18.11 25.6058 17.7735 26.0158 17.5748 26.4955C17.3761 26.9751 17.3242 27.5029 17.4254 28.0121C17.5267 28.5213 17.7767 28.989 18.1438 29.3562C18.511 29.7233 18.9787 29.9733 19.4879 30.0746C19.9971 30.1758 20.5249 30.1239 21.0045 29.9252C21.4842 29.7265 21.8942 29.3901 22.1826 28.9584C22.471 28.5267 22.625 28.0192 22.625 27.5C22.625 26.8038 22.3484 26.1361 21.8562 25.6438C21.3639 25.1516 20.6962 24.875 20 24.875Z" fill="black"/></svg>
                                        </Dropdown.Toggle>

                                        <Dropdown.Menu align="end">
                                            <Dropdown.Item href="#/action-1">Share</Dropdown.Item>
                                            <Dropdown.Item href="#/action-2">Add Bookmark</Dropdown.Item>
                                            <Dropdown.Item onClick={handleCalendar} >Community Calendar</Dropdown.Item>
                                            <Dropdown.Item href="#/action-4">View Admin</Dropdown.Item>
                                            <Dropdown.Item onClick={handleReport} className='red-color'>Report Community</Dropdown.Item>
                                            <Dropdown.Item  onClick={handleLeaving} className='red-color'>Leave Community</Dropdown.Item>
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
                    <div className='bg-gray pt-4  '>
                        <div className='position-relative px-40 '>
                            <div className='row'>
                                <div className="col-md-5">
                                    <WelcomeBox />
                                    <CommunityRules />
                                </div>
                                <div className='col-md-7'>
                                    <CommunityYetRight />
                                    <CommunityAdmins />
                                    <TagsCommunity />
                                </div>
                                <div className='col-md-12'>
                                    <SuggestedCommunities />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            
            <CustomCalendar show={showCalendar} handleClose={handleCloseAll} />
            <ReportCommunityModal show={showReport} handleClose={handleCloseAll} />
            <LeavingCommunityConfirmation show={showLeaving} handleClose={handleCloseAll}/>

        </div>
    )
}

export default Home
