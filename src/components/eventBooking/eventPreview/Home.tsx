"use client";
import Image from "next/image";
import React from 'react'
import GetAppsDownload from '../GetAppsDownload'
import Link from 'next/link'
import { Dropdown } from "react-bootstrap";
import UploadForm from '../../../../public/images/upload-form.png'
import EventPreviewNetwork from "./EventPreviewNetwork";
import EventPreview from "./EventPreview";
// import CommunityPreviewBox from "./CommunityPreviewBox";


const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className='container px-0 min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box card-box-item-suggest'>
                    <div className='banner-bg-box '>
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
                                            <Dropdown.Item href="#/action-3">Community Calendar</Dropdown.Item>
                                            <Dropdown.Item href="#/action-4">View Admin</Dropdown.Item>
                                            <Dropdown.Item href="#/action-5" className='red-color'>Report Community</Dropdown.Item>
                                            <Dropdown.Item href="#/action-6" className='red-color'>Leave Community</Dropdown.Item>
                                        </Dropdown.Menu>
                                    </Dropdown>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="events-preview-banner card-box-items new-cardbox-item px-40 card-box-upload-box">
                        <div className="text-items position-relative">
                            <div className="topItems-box d-flex align-items-center justify-content-end gap-2">
                                <ul className="listing-btn d-flex align-items-center gap-2">
                                    <li>
                                        <span className="purple-txet-btn bg-transparent border-0">
                                            <svg width="48" height="48" viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg"><rect x="4" y="4" width="40" height="40" rx="20" fill="#78297F"/><rect x="4" y="4" width="40" height="40" rx="20" stroke="white" stroke-width="8"/><path d="M30.25 18.375H28.0844L27.0195 16.7781C26.9625 16.6926 26.8852 16.6225 26.7946 16.574C26.704 16.5255 26.6028 16.5001 26.5 16.5H21.5C21.3972 16.5001 21.296 16.5255 21.2054 16.574C21.1148 16.6225 21.0375 16.6926 20.9805 16.7781L19.9148 18.375H17.75C17.2527 18.375 16.7758 18.5725 16.4242 18.9242C16.0725 19.2758 15.875 19.7527 15.875 20.25V29C15.875 29.4973 16.0725 29.9742 16.4242 30.3258C16.7758 30.6775 17.2527 30.875 17.75 30.875H30.25C30.7473 30.875 31.2242 30.6775 31.5758 30.3258C31.9275 29.9742 32.125 29.4973 32.125 29V20.25C32.125 19.7527 31.9275 19.2758 31.5758 18.9242C31.2242 18.5725 30.7473 18.375 30.25 18.375ZM30.875 29C30.875 29.1658 30.8092 29.3247 30.6919 29.4419C30.5747 29.5592 30.4158 29.625 30.25 29.625H17.75C17.5842 29.625 17.4253 29.5592 17.3081 29.4419C17.1908 29.3247 17.125 29.1658 17.125 29V20.25C17.125 20.0842 17.1908 19.9253 17.3081 19.8081C17.4253 19.6908 17.5842 19.625 17.75 19.625H20.25C20.3529 19.6251 20.4543 19.5997 20.545 19.5512C20.6358 19.5027 20.7132 19.4325 20.7703 19.3469L21.8344 17.75H26.1648L27.2297 19.3469C27.2868 19.4325 27.3642 19.5027 27.455 19.5512C27.5457 19.5997 27.6471 19.6251 27.75 19.625H30.25C30.4158 19.625 30.5747 19.6908 30.6919 19.8081C30.8092 19.9253 30.875 20.0842 30.875 20.25V29ZM24 20.875C23.3201 20.875 22.6555 21.0766 22.0902 21.4543C21.5249 21.832 21.0843 22.3689 20.8242 22.997C20.564 23.6251 20.4959 24.3163 20.6286 24.9831C20.7612 25.6499 21.0886 26.2624 21.5693 26.7432C22.0501 27.2239 22.6626 27.5513 23.3294 27.6839C23.9962 27.8166 24.6874 27.7485 25.3155 27.4883C25.9436 27.2282 26.4805 26.7876 26.8582 26.2223C27.2359 25.657 27.4375 24.9924 27.4375 24.3125C27.4365 23.4011 27.074 22.5274 26.4295 21.883C25.7851 21.2385 24.9114 20.876 24 20.875ZM24 26.5C23.5674 26.5 23.1444 26.3717 22.7847 26.1313C22.425 25.891 22.1446 25.5493 21.979 25.1496C21.8134 24.7499 21.7701 24.3101 21.8545 23.8857C21.9389 23.4614 22.1473 23.0716 22.4532 22.7657C22.7591 22.4598 23.1489 22.2514 23.5732 22.167C23.9976 22.0826 24.4374 22.1259 24.8371 22.2915C25.2368 22.4571 25.5785 22.7375 25.8188 23.0972C26.0592 23.4569 26.1875 23.8799 26.1875 24.3125C26.1875 24.8927 25.957 25.4491 25.5468 25.8593C25.1366 26.2695 24.5802 26.5 24 26.5Z" fill="white"/></svg>
                                        </span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="community-preview-sec px-40 pt-4">
                    <div className="social-network-sec">
                        <EventPreviewNetwork />
                    </div>
                </div>
                <div className="px-40 bg-gray pt-4">
                    <EventPreview />
                </div>
            </div>
        </div>
    )
}

export default Home
