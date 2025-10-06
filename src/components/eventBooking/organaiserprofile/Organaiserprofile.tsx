"use client";
import Link from 'next/link'
import React, { useState } from 'react'
import { Button, Dropdown } from 'react-bootstrap'
import OrganaiserprofileLeft from './OrganaiserprofileLeft';
import StoryDetails from './StoryDetails';
import Communities from './Communities';
import RecommendedYou from './RecommendedYou';
import ReplyingCommentModal from './ReplyingCommentModal';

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
                        <Button type='button' className='icons border-0 p-0 m-0 bg-transparent' onClick={handleReplying}>
                            <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="20" fill="white"/><path d="M28.7559 25.5087C29.2741 24.4338 29.5284 23.2508 29.4976 22.058C29.4668 20.8651 29.1518 19.6968 28.5788 18.6501C28.0058 17.6034 27.1914 16.7085 26.2031 16.0398C25.2148 15.3711 24.0812 14.9479 22.8965 14.8053C22.5023 13.8887 21.9292 13.0601 21.2107 12.3678C20.4923 11.6755 19.6429 11.1335 18.7124 10.7736C17.7819 10.4137 16.7889 10.243 15.7916 10.2716C14.7943 10.3003 13.8127 10.5276 12.9044 10.9403C11.996 11.353 11.1791 11.9428 10.5016 12.6751C9.82398 13.4074 9.29934 14.2676 8.95834 15.2052C8.61735 16.1429 8.46687 17.1391 8.5157 18.1356C8.56453 19.1321 8.8117 20.1089 9.24273 21.0087L8.56117 23.3253C8.48496 23.5839 8.47987 23.8582 8.54642 24.1195C8.61297 24.3808 8.7487 24.6193 8.93934 24.8099C9.12998 25.0005 9.36848 25.1363 9.62974 25.2028C9.891 25.2694 10.1654 25.2643 10.424 25.1881L12.7405 24.5065C13.4844 24.8639 14.2819 25.0967 15.1012 25.1956C15.4992 26.1282 16.0822 26.9704 16.815 27.6713C17.5478 28.3723 18.4151 28.9173 19.3645 29.2735C20.3139 29.6297 21.3256 29.7897 22.3386 29.7438C23.3516 29.698 24.3447 29.4471 25.258 29.0065L27.5746 29.6881C27.8331 29.7642 28.1074 29.7693 28.3685 29.7027C28.6297 29.6362 28.8681 29.5006 29.0587 29.3101C29.2493 29.1196 29.385 28.8812 29.4517 28.6201C29.5183 28.359 29.5134 28.0848 29.4374 27.8262L28.7559 25.5087ZM12.8118 22.9531C12.7401 22.9532 12.6688 22.9633 12.5999 22.9831L9.99929 23.75L10.7652 21.1475C10.8197 20.9594 10.7985 20.7576 10.7062 20.585C10.0277 19.3161 9.8278 17.8457 10.1429 16.4418C10.458 15.0379 11.2671 13.794 12.4227 12.9368C13.5783 12.0796 15.0035 11.6662 16.4384 11.772C17.8733 11.8778 19.2225 12.4957 20.2399 13.5131C21.2573 14.5305 21.8752 15.8797 21.981 17.3146C22.0868 18.7495 21.6734 20.1747 20.8162 21.3303C19.959 22.4859 18.7151 23.295 17.3112 23.6101C15.9073 23.9252 14.4369 23.7253 13.168 23.0468C13.0589 22.9864 12.9365 22.9542 12.8118 22.9531ZM27.2296 25.6465L27.9993 28.25L25.3968 27.484C25.2088 27.4295 25.0069 27.4507 24.8343 27.5431C23.4532 28.2805 21.8387 28.4494 20.3349 28.0137C18.8311 27.578 17.5569 26.5721 16.784 25.2106C17.8109 25.1034 18.8046 24.7852 19.7027 24.2758C20.6008 23.7665 21.384 23.077 22.0031 22.2507C22.6222 21.4244 23.0638 20.4791 23.3003 19.4741C23.5368 18.469 23.5631 17.4259 23.3774 16.4103C24.2722 16.6212 25.1065 17.0348 25.816 17.6194C26.5255 18.2039 27.0912 18.9436 27.4694 19.7814C27.8476 20.6193 28.0283 21.5328 27.9975 22.4516C27.9666 23.3703 27.7251 24.2697 27.2915 25.0803C27.1981 25.2539 27.1769 25.4573 27.2324 25.6465H27.2296Z" fill="#78297F"/></svg>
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
        <ReplyingCommentModal show={showReplying} handleClose={handleCloseAll} />
    </div>
  )
}

export default Organaiserprofile