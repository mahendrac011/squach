"use client";
import React, { useState } from 'react'
import GetAppsDownload from '../GetAppsDownload'
import Link from 'next/link';
import SeatingSeatSelection from './SeatingSeatSelection';
// import SeatingPlanForAreaSelection from './SeatingPlanForAreaSelection';


const Home = () => {
    return (
        <div className='wrapper-main'>
            <div className='container min-vh-100'>
                <GetAppsDownload />
                <div className='wrapper-box height-box-fixed bg-gray'>
                    <div className='gradient-1'>
                        <div className="position-relative pt-4">
                            <div className='top-back-box d-flex flex-md-nowrap flex-wrap align-items-center justify-content-between mb-4 gap-2  px-40 '>
                                <div className='left-btn'>
                                    <Link href="" className='btn btn-back-btn p-0 m-0 d-flex align-items-center gap-2'>
                                        <svg width="40" height="40" viewBox="0 0 40 40" fill="none" xmlns="http://www.w3.org/2000/svg"><rect width="40" height="40" rx="10" fill="white"/><path d="M17.57 13.9302L11.5 20.0002L17.57 26.0702" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/><path d="M28.5019 20H11.6719" stroke="#78297F" stroke-width="2" stroke-miterlimit="10" stroke-linecap="round" stroke-linejoin="round"/></svg>
                                        <span>Create Floor</span>
                                    </Link>
                                </div>
                                <div className='right-btn'>
                                    <Link href="" className='btn btn-delete border-0'>
                                        <svg width="34" height="34" viewBox="0 0 34 34" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M0 17C0 10.4531 0 7.17971 1.4736 4.77501C2.29816 3.42946 3.42946 2.29816 4.77501 1.4736C7.17971 0 10.4531 0 17 0C23.5469 0 26.8203 0 29.225 1.4736C30.5705 2.29816 31.7018 3.42946 32.5264 4.77501C34 7.17971 34 10.4531 34 17C34 23.5469 34 26.8203 32.5264 29.225C31.7018 30.5705 30.5705 31.7018 29.225 32.5264C26.8203 34 23.5469 34 17 34C10.4531 34 7.17971 34 4.77501 32.5264C3.42946 31.7018 2.29816 30.5705 1.4736 29.225C0 26.8203 0 23.5469 0 17Z" fill="white"/><path d="M23.875 10.75H20.75V10.125C20.75 9.62772 20.5525 9.15081 20.2008 8.79917C19.8492 8.44754 19.3723 8.25 18.875 8.25H15.125C14.6277 8.25 14.1508 8.44754 13.7992 8.79917C13.4475 9.15081 13.25 9.62772 13.25 10.125V10.75H10.125C9.95924 10.75 9.80027 10.8158 9.68306 10.9331C9.56585 11.0503 9.5 11.2092 9.5 11.375C9.5 11.5408 9.56585 11.6997 9.68306 11.8169C9.80027 11.9342 9.95924 12 10.125 12H10.75V23.25C10.75 23.5815 10.8817 23.8995 11.1161 24.1339C11.3505 24.3683 11.6685 24.5 12 24.5H22C22.3315 24.5 22.6495 24.3683 22.8839 24.1339C23.1183 23.8995 23.25 23.5815 23.25 23.25V12H23.875C24.0408 12 24.1997 11.9342 24.3169 11.8169C24.4342 11.6997 24.5 11.5408 24.5 11.375C24.5 11.2092 24.4342 11.0503 24.3169 10.9331C24.1997 10.8158 24.0408 10.75 23.875 10.75ZM14.5 10.125C14.5 9.95924 14.5658 9.80027 14.6831 9.68306C14.8003 9.56585 14.9592 9.5 15.125 9.5H18.875C19.0408 9.5 19.1997 9.56585 19.3169 9.68306C19.4342 9.80027 19.5 9.95924 19.5 10.125V10.75H14.5V10.125ZM22 23.25H12V12H22V23.25ZM15.75 15.125V20.125C15.75 20.2908 15.6842 20.4497 15.5669 20.5669C15.4497 20.6842 15.2908 20.75 15.125 20.75C14.9592 20.75 14.8003 20.6842 14.6831 20.5669C14.5658 20.4497 14.5 20.2908 14.5 20.125V15.125C14.5 14.9592 14.5658 14.8003 14.6831 14.6831C14.8003 14.5658 14.9592 14.5 15.125 14.5C15.2908 14.5 15.4497 14.5658 15.5669 14.6831C15.6842 14.8003 15.75 14.9592 15.75 15.125ZM19.5 15.125V20.125C19.5 20.2908 19.4342 20.4497 19.3169 20.5669C19.1997 20.6842 19.0408 20.75 18.875 20.75C18.7092 20.75 18.5503 20.6842 18.4331 20.5669C18.3158 20.4497 18.25 20.2908 18.25 20.125V15.125C18.25 14.9592 18.3158 14.8003 18.4331 14.6831C18.5503 14.5658 18.7092 14.5 18.875 14.5C19.0408 14.5 19.1997 14.5658 19.3169 14.6831C19.4342 14.8003 19.5 14.9592 19.5 15.125Z" fill="#E03C22"/></svg>
                                    </Link>
                                </div>
                            </div>
                            <div className='px-40 bg-gray'>
                                <SeatingSeatSelection />
                            </div>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}

export default Home
